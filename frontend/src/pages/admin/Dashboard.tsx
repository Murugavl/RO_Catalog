import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product, ProductCategory } from '../../types';
import ProductForm from '../../components/admin/ProductForm';
import { API_URL } from '../../config';

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState<'models' | 'categories'>('models');
  const [showForm, setShowForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [categoryName, setCategoryName] = useState('');
  const [categoryError, setCategoryError] = useState('');
  const [savingCategory, setSavingCategory] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ProductCategory | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>();
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('adminToken')) {
      navigate('/admin/login');
      return;
    }
    loadProducts();
    loadCategories();
  }, []);

  const getAuthHeaders = () => ({ Authorization: `Bearer ${localStorage.getItem('adminToken')}` });

  const loadProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/api/admin/models`, { headers: getAuthHeaders() });
      if (response.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
        return;
      }
      if (!response.ok) throw new Error('Unable to load models.');
      const data = await response.json();
      const models: Product[] = data.models || [];
      setProducts(models);
      setFilteredProducts(models.filter((product) => (
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
        || (product.categoryName || '').toLowerCase().includes(searchTerm.toLowerCase())
      )));
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await fetch(`${API_URL}/api/admin/categories`, { headers: getAuthHeaders() });
      if (response.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
        return;
      }
      if (response.status === 404) {
        throw new Error('The category API is unavailable. Restart the backend to load the latest category routes.');
      }
      if (!response.ok) throw new Error('Unable to load categories.');
      const data = await response.json();
      setCategories(data.categories || []);
      setCategoryError('');
    } catch (error) {
      console.error('Error loading categories:', error);
      setCategoryError(error instanceof Error ? error.message : 'Unable to load categories.');
    }
  };

  const handleCreateCategory = async (event: React.FormEvent) => {
    event.preventDefault();
    setCategoryError('');
    setSavingCategory(true);
    try {
      const editingCategoryId = editingCategory?.id;
      const isEditing = Boolean(editingCategoryId);
      const url = isEditing
        ? `${API_URL}/api/admin/categories/${editingCategoryId}`
        : `${API_URL}/api/admin/categories`;
    const response = await fetch(url, {
      method: isEditing ? 'PUT' : 'POST',
      headers: { ...getAuthHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: categoryName }),
    });
    if (response.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
        return;
      }
    const result: { error?: string } = response.headers.get('content-type')?.includes('application/json')
      ? await response.json()
        : {};
    if (response.status === 404) {
        throw new Error('The category API is unavailable. Restart the backend to load the latest category routes.');
      }
    if (!response.ok) throw new Error(result.error || `Unable to ${isEditing ? 'update' : 'create'} category.`);
      setCategoryName('');
      setShowCategoryForm(false);
      setEditingCategory(null);
      await loadCategories();
      if (isEditing) await loadProducts();
    } catch (error) {
      setCategoryError(error instanceof Error ? error.message : 'Unable to save category.');
    } finally {
      setSavingCategory(false);
    }
  };

  const openCategoryForm = (category?: ProductCategory) => {
    setEditingCategory(category || null);
    setCategoryName(category?.name || '');
    setCategoryError('');
    setShowCategoryForm(true);
  };

  const closeCategoryForm = () => {
    setEditingCategory(null);
    setCategoryName('');
    setShowCategoryForm(false);
  };

  const handleDeleteCategory = async (category: ProductCategory) => {
    if (category.modelCount > 0) {
      setCategoryError('Move all models to another category before deleting this category.');
      return;
    }
    if (!window.confirm(`Delete the "${category.name}" category? This cannot be undone.`)) return;

    setCategoryError('');
    try {
      const response = await fetch(`${API_URL}/api/admin/categories/${category.id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      if (response.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
        return;
      }
      const result: { error?: string } = response.headers.get('content-type')?.includes('application/json')
        ? await response.json()
        : {};
      if (!response.ok) throw new Error(result.error || 'Unable to delete category.');
      await loadCategories();
    } catch (error) {
      setCategoryError(error instanceof Error ? error.message : 'Unable to delete category.');
    }
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setFilteredProducts(products.filter((product) => (
      product.name.toLowerCase().includes(term.toLowerCase())
      || (product.categoryName || '').toLowerCase().includes(term.toLowerCase())
    )));
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  const openForm = (product?: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm('Delete this model? This cannot be undone.')) return;
    try {
      const response = await fetch(`${API_URL}/api/admin/models/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'Unable to delete model.');
      }
      await loadProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
      window.alert(error instanceof Error ? error.message : 'Unable to delete model.');
    }
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    loadProducts();
  };

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center bg-[#f6f1e8] text-sm text-[#656057]">Loading your models…</div>;
  }

  return (
    <div className="min-h-screen bg-[#f6f1e8] text-[#292720] md:flex">
      <aside className="flex flex-col gap-5 bg-[#302b23] px-5 py-4 text-white md:min-h-screen md:w-64 md:shrink-0 md:px-6 md:py-7">
        <div>
          <a href="/" className="flex items-center gap-3">
            <img src="/ponsri-logo.png" alt="" className="h-8 w-auto rounded bg-white p-1" />
            <span className="text-sm font-semibold">Ponsri <span className="block text-xs font-normal text-white/60">Admin studio</span></span>
          </a>
          <nav className="mt-5 md:mt-10">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">Workspace</p>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
              <button
                type="button"
                onClick={() => { setActiveSection('models'); setCategoryError(''); closeCategoryForm(); }}
                aria-current={activeSection === 'models' ? 'page' : undefined}
                className={`rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${activeSection === 'models' ? 'bg-white/15 text-white' : 'text-white/65 hover:bg-white/10 hover:text-white'}`}
              >
                Models <span className="float-right text-xs text-white/55">{products.length}</span>
              </button>
              <button
                type="button"
                onClick={() => { setActiveSection('categories'); setCategoryError(''); }}
                aria-current={activeSection === 'categories' ? 'page' : undefined}
                className={`rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${activeSection === 'categories' ? 'bg-white/15 text-white' : 'text-white/65 hover:bg-white/10 hover:text-white'}`}
              >
                Categories <span className="float-right text-xs text-white/55">{categories.length}</span>
              </button>
            </div>
          </nav>
        </div>
        <button onClick={handleLogout} className="self-end rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10 md:mt-auto md:w-full md:py-3 md:text-sm">Sign out</button>
      </aside>

      <main className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        <div className="flex flex-col gap-5 border-b border-[#e6ddcd] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a56d2c]">Your catalogue</p>
            <h1 className="mt-3 text-4xl text-[#292720] sm:text-5xl">{activeSection === 'models' ? 'Model collection' : 'Categories'}</h1>
            <p className="mt-2 text-sm text-[#81786c]">
              {activeSection === 'models'
                ? `${products.length} ${products.length === 1 ? 'model' : 'models'} in your catalogue`
                : `${categories.length} ${categories.length === 1 ? 'category' : 'categories'} in your catalogue`}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {activeSection === 'categories' ? (
              <button onClick={() => openCategoryForm()} className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-[#b57b35] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8a5827]">
                <span className="text-lg leading-none">+</span> Add a category
              </button>
            ) : (
              <button onClick={() => openForm()} className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-[#b57b35] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8a5827] sm:self-auto">
                <span className="text-lg leading-none">+</span> Add a model
              </button>
            )}
          </div>
        </div>

        {activeSection === 'categories' && showCategoryForm && (
          <form onSubmit={handleCreateCategory} className="my-6 flex flex-col gap-3 rounded-2xl border border-[#e6ddcd] bg-white p-5 sm:flex-row sm:items-end">
            <label className="flex-1">
              <span className="mb-2 block text-sm font-medium text-[#5f5a51]">{editingCategory ? 'Category name' : 'New category name'}</span>
              <input
                autoFocus
                required
                value={categoryName}
                onChange={(event) => setCategoryName(event.target.value)}
                placeholder="e.g. RO Water Purifiers"
                className="w-full rounded-xl border border-[#e6ddcd] px-4 py-3 text-sm text-[#292720] outline-none focus:border-[#c48a43] focus:ring-2 focus:ring-[#b57b35]/10"
              />
            </label>
            <button type="submit" disabled={savingCategory} className="rounded-full bg-[#b57b35] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8a5827] disabled:opacity-60">
              {savingCategory ? 'Saving…' : editingCategory ? 'Save changes' : 'Create category'}
            </button>
            <button type="button" onClick={closeCategoryForm} className="rounded-full border border-[#e6ddcd] px-5 py-3 text-sm font-semibold text-[#5f5a51] transition-colors hover:bg-[#f6f1e8]">
              Cancel
            </button>
          </form>
        )}
        {categoryError && <p role="alert" className="my-4 rounded-xl border border-[#e6c6bd] bg-[#fbf1ee] px-4 py-3 text-sm text-[#8e4937]">{categoryError}</p>}

        {activeSection === 'models' ? (
          <>
            <div className="py-6">
              <label className="block max-w-md">
                <span className="sr-only">Search models</span>
                <input
                  type="search"
                  placeholder="Search by model name or category"
                  value={searchTerm}
                  onChange={(event) => handleSearch(event.target.value)}
                  className="w-full rounded-full border border-[#e6ddcd] bg-white px-5 py-3 text-sm outline-none transition focus:border-[#c48a43] focus:ring-2 focus:ring-[#b57b35]/10"
                />
              </label>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#e6ddcd] bg-white">
              <div className="hidden grid-cols-[minmax(0,1fr)_150px] items-center border-b border-[#e6ddcd] bg-[#fcf8f0] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#81786c] sm:grid">
                <span>Model</span><span className="text-right">Actions</span>
              </div>
              {filteredProducts.length > 0 ? (
                <div className="divide-y divide-[#f0e8dc]">
                  {filteredProducts.map((product) => (
                    <article key={product.id} className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:px-6">
                      <div className="flex min-w-0 flex-1 items-center gap-4">
                        {product.imageUrl ? (
                          <img src={product.imageUrl.startsWith('http') ? product.imageUrl : `${API_URL}${product.imageUrl}`} alt="" className="h-16 w-16 shrink-0 rounded-xl bg-[#f0e8dc] object-contain p-2" />
                        ) : (
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#f0e8dc] text-[10px] text-[#81786c]">No image</div>
                        )}
                        <div className="min-w-0">
                          <h2 className="truncate text-lg text-[#292720]">{product.name}</h2>
                          <p className="mt-1 text-xs text-[#81786c]">{product.categoryName || 'Uncategorized'} · {product.technologyType || 'Water purifier'}{product.capacity ? ` · ${product.capacity}` : ''}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 sm:justify-end">
                        <button onClick={() => openForm(product)} className="rounded-full border border-[#e6ddcd] px-4 py-2 text-xs font-semibold text-[#5f5a51] transition-colors hover:bg-[#f6f1e8]">Edit</button>
                        <button onClick={() => handleDeleteProduct(product.id)} className="rounded-full border border-[#e6c6bd] px-4 py-2 text-xs font-semibold text-[#8e4937] transition-colors hover:bg-[#fbf1ee]">Delete</button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="px-6 py-16 text-center">
                  <p className="text-lg text-[#292720]">{searchTerm ? 'No matching models.' : 'Your collection is ready for its first model.'}</p>
                  {!searchTerm && <button onClick={() => openForm()} className="mt-4 text-sm font-semibold text-[#b57b35] underline underline-offset-4">Add a model</button>}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="divide-y divide-[#f0e8dc] overflow-hidden rounded-2xl border border-[#e6ddcd] bg-white">
            {categories.length ? categories.map((category) => {
              const isSystemCategory = category.slug === 'uncategorized';
              return (
                <article key={category.id} className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    {category.coverImageUrl ? (
                      <img src={category.coverImageUrl} alt="" className="h-14 w-14 shrink-0 rounded-xl bg-[#f0e8dc] object-contain p-2" />
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#f0e8dc] font-serif text-2xl text-[#b29162]">{category.name.slice(0, 1).toUpperCase()}</div>
                    )}
                    <div className="min-w-0">
                      <h2 className="truncate text-lg text-[#292720]">{category.name}</h2>
                      <p className="mt-1 text-xs text-[#81786c]">
                        {category.modelCount} {category.modelCount === 1 ? 'model' : 'models'}
                        {category.modelCount > 0 ? ' · Move models before deleting' : ' · Ready to delete'}
                        {isSystemCategory ? ' · System category' : ''}
                      </p>
                    </div>
                  </div>
                  {!isSystemCategory && (
                    <div className="flex gap-2 sm:justify-end">
                      <button onClick={() => openCategoryForm(category)} className="rounded-full border border-[#e6ddcd] px-4 py-2 text-xs font-semibold text-[#5f5a51] transition-colors hover:bg-[#f6f1e8]">Edit</button>
                      <button
                        onClick={() => handleDeleteCategory(category)}
                        disabled={category.modelCount > 0}
                        title={category.modelCount > 0 ? 'Move all models to another category first.' : undefined}
                        className="rounded-full border border-[#e6c6bd] px-4 py-2 text-xs font-semibold text-[#8e4937] transition-colors hover:bg-[#fbf1ee] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </article>
              );
            }) : (
              <div className="px-6 py-16 text-center">
                <p className="text-lg text-[#292720]">No categories yet.</p>
                <button onClick={() => openCategoryForm()} className="mt-4 text-sm font-semibold text-[#b57b35] underline underline-offset-4">Create your first category</button>
              </div>
            )}
          </div>
        )}
      </main>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#29251f]/55 p-4 backdrop-blur-sm">
          <section role="dialog" aria-modal="true" aria-labelledby="product-form-title" className="my-auto max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[#fcf8f0] shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#e6ddcd] bg-[#fcf8f0]/95 px-6 py-5 backdrop-blur sm:px-8">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#81786c]">Catalogue details</p>
                <h2 id="product-form-title" className="mt-1 text-2xl text-[#292720]">{editingProduct ? 'Edit model' : 'Add a model'}</h2>
              </div>
              <button onClick={() => setShowForm(false)} aria-label="Close form" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6ddcd] text-lg text-[#5f5a51] transition-colors hover:bg-white">×</button>
            </div>
            <div className="p-6 sm:p-8">
              <ProductForm initialData={editingProduct} categories={categories} onSuccess={handleFormSuccess} onCancel={() => setShowForm(false)} />
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
