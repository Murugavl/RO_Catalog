import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { mockProducts } from '../data/mockProducts';
import { API_URL } from '../config';
import {
  CompareSelectionMap,
  loadCompareSelections,
  loadIncludedCategories,
  saveCompareSelections,
  saveIncludedCategories,
} from '../utils/compareSelection';

const comparisonFields: { label: string; key: keyof Product }[] = [
  { label: 'Technology', key: 'technologyType' },
  { label: 'Capacity', key: 'capacity' },
  { label: 'Warranty', key: 'warranty' },
  { label: 'Purification stages', key: 'purificationStages' },
  { label: 'Energy consumption', key: 'energyConsumption' },
  { label: 'Weight', key: 'weight' },
];

interface ProductGroup {
  slug: string;
  name: string;
  models: Product[];
}

const groupProducts = (products: Product[]): ProductGroup[] => {
  const groups = new Map<string, ProductGroup>();
  products.forEach((product) => {
    const slug = product.categorySlug || 'uncategorized';
    const group = groups.get(slug);
    if (group) {
      group.models.push(product);
    } else {
      groups.set(slug, {
        slug,
        name: product.categoryName || 'Uncategorized',
        models: [product],
      });
    }
  });
  return Array.from(groups.values());
};

export default function Compare() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedByCategory, setSelectedByCategory] = useState<CompareSelectionMap>({});
  const [includedCategories, setIncludedCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [compareError, setCompareError] = useState('');

  useEffect(() => {
    let active = true;
    const loadProducts = async () => {
      let loadedProducts: Product[];
      let loadedFromApi = false;
      try {
        const response = await fetch(`${API_URL}/api/models`);
        if (!response.ok) throw new Error('Unable to load models.');
        const data = await response.json();
        loadedProducts = Array.isArray(data.models) ? data.models : [];
        loadedFromApi = true;
      } catch (error) {
        console.error('Error loading products:', error);
        loadedProducts = mockProducts;
      }

      if (!active) return;
      setProducts(loadedProducts);
      try {
        const savedSelections = loadCompareSelections();
        const savedIncludedCategories = loadIncludedCategories();
        const validSelections: CompareSelectionMap = {};
        Object.entries(savedSelections).forEach(([slug, productId]) => {
          if (loadedProducts.some((product) => product.id === productId && (product.categorySlug || 'uncategorized') === slug)) {
            validSelections[slug] = productId;
          }
        });
        const validCategorySlugs = new Set(loadedProducts.map((product) => product.categorySlug || 'uncategorized'));
        const validIncludedCategories = savedIncludedCategories === null
          ? Object.keys(validSelections)
          : savedIncludedCategories.filter((slug) => validCategorySlugs.has(slug));
        setSelectedByCategory(validSelections);
        setIncludedCategories(validIncludedCategories);
        if (loadedFromApi) {
          saveCompareSelections(validSelections);
          saveIncludedCategories(validIncludedCategories);
        }
      } catch (error) {
        setCompareError(error instanceof Error ? error.message : 'Unable to load saved comparison choices.');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
    return () => { active = false; };
  }, []);

  const categories = groupProducts(products);
  const categoryModels = categories.flatMap(({ slug, models }) => {
    const product = models.find((item) => item.id === selectedByCategory[slug]) || models[0];
    return product ? [{ slug, product }] : [];
  });
  const selectedProducts = categoryModels
    .filter(({ slug }) => includedCategories.includes(slug))
    .map(({ product }) => product);

  const handleSelectionToggle = (categorySlug: string, checked: boolean) => {
    const nextIncludedCategories = new Set(includedCategories);
    if (checked) {
      nextIncludedCategories.add(categorySlug);
    } else {
      nextIncludedCategories.delete(categorySlug);
    }
    const nextSelections = Array.from(nextIncludedCategories);
    setIncludedCategories(nextSelections);
    try {
      saveIncludedCategories(nextSelections);
      setCompareError('');
    } catch (error) {
      setCompareError(error instanceof Error ? error.message : 'Unable to save comparison choices.');
    }
  };

  const clearSelections = () => {
    setIncludedCategories([]);
    try {
      saveIncludedCategories([]);
      setCompareError('');
    } catch (error) {
      setCompareError(error instanceof Error ? error.message : 'Unable to clear comparison choices.');
    }
  };

  return (
    <section className="mx-auto min-h-[70vh] max-w-7xl px-5 py-12 sm:py-16 lg:px-8">
      <div className="mb-10 border-b border-[#e6ddcd] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a56d2c]">Choose your models</p>
        <h1 className="mt-3 text-5xl leading-tight text-[#292720] sm:text-6xl">Compare models.</h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-[#656057] sm:text-base">Choose one model from each category. One model card is shown per category; use its detail page to switch to a different model.</p>
      </div>

      {compareError && <p role="alert" className="mb-5 rounded-xl border border-[#e6c6bd] bg-[#fbf1ee] px-4 py-3 text-sm text-[#8e4937]">{compareError}</p>}

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => <div key={item} className="h-24 animate-pulse rounded-2xl bg-[#f0e8dc]" />)}
        </div>
      ) : categories.length === 0 ? (
        <div className="rounded-3xl border border-[#e6ddcd] bg-white px-6 py-16 text-center">
          <p className="text-lg text-[#292720]">There are no models available to compare yet.</p>
          <Link to="/models" className="mt-4 inline-block text-sm font-semibold text-[#b57b35] underline underline-offset-4">Browse models</Link>
        </div>
      ) : (
        <>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a56d2c]">One from each category</p>
              <h2 className="mt-2 text-3xl text-[#292720]">Select models to compare</h2>
              <p className="mt-2 text-sm leading-6 text-[#656057]">{selectedProducts.length} {selectedProducts.length === 1 ? 'model' : 'models'} selected</p>
            </div>
            {selectedProducts.length > 0 && (
              <button onClick={clearSelections} className="text-sm font-semibold text-[#656057] underline underline-offset-4 transition-colors hover:text-[#b57b35]">Clear selection</button>
            )}
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {categoryModels.map(({ slug, product }) => {
              const isSelected = includedCategories.includes(slug);
              return (
                <article key={slug} className="group overflow-hidden rounded-[1.75rem] border border-[#e6ddcd] bg-white">
                  <Link to={`/models/${product.id}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#b57b35]">
                    <div className="aspect-[4/3.5] overflow-hidden bg-[#f0e8dc]">
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl.startsWith('http') ? product.imageUrl : `${API_URL}${product.imageUrl}`}
                          alt={product.name}
                          className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.04] sm:p-4"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-[#81786c]">Image coming soon</div>
                      )}
                    </div>
                  </Link>
                  <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-5">
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a56d2c]">{product.categoryName}</p>
                      <Link to={`/models/${product.id}`} className="mt-1 block truncate text-lg font-medium text-[#292720] transition-colors hover:text-[#b57b35]">{product.name}</Link>
                    </div>
                    <label className="flex shrink-0 cursor-pointer items-center gap-2 text-xs font-semibold text-[#5f5a51]">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(event) => handleSelectionToggle(slug, event.target.checked)}
                        aria-label={`Select ${product.name} for comparison`}
                        className="h-5 w-5 accent-[#b57b35]"
                      />
                      Compare
                    </label>
                  </div>
                </article>
              );
            })}
          </div>
          {selectedProducts.length > 0 ? (
            <div className="mt-14">
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a56d2c]">Your selection</p>
                <h2 className="mt-2 text-3xl text-[#292720]">Model comparison</h2>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-[#e6ddcd] bg-white">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#e6ddcd]">
                      <th className="w-44 px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#81786c]">Specification</th>
                      {selectedProducts.map((product) => (
                        <th key={product.id} className="px-5 py-4 align-top">
                          <div className="flex items-center gap-3">
                            {product.imageUrl && (
                              <img
                                src={product.imageUrl.startsWith('http') ? product.imageUrl : `${API_URL}${product.imageUrl}`}
                                alt=""
                                className="h-12 w-12 rounded-lg bg-[#f0e8dc] object-contain p-1"
                              />
                            )}
                            <span>
                              <span className="block text-base font-medium text-[#292720]">{product.name}</span>
                              <span className="mt-1 block text-xs font-normal text-[#81786c]">{product.categoryName}</span>
                            </span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFields.map(({ label, key }) => (
                      <tr key={key} className="border-b border-[#f0e8dc] last:border-0">
                        <th scope="row" className="px-5 py-4 text-sm font-medium text-[#81786c]">{label}</th>
                        {selectedProducts.map((product) => (
                          <td key={product.id} className="px-5 py-4 text-sm text-[#292720]">{product[key] || '—'}</td>
                        ))}
                      </tr>
                    ))}
                    <tr>
                      <th scope="row" className="px-5 py-4 text-sm font-medium text-[#81786c]">Details</th>
                      {selectedProducts.map((product) => (
                        <td key={product.id} className="px-5 py-4">
                          <Link to={`/models/${product.id}`} className="text-sm font-semibold text-[#b57b35] underline underline-offset-4 hover:text-[#292720]">Explore model →</Link>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-[#d9cdb9] px-6 py-8 text-center">
              <p className="text-sm text-[#656057]">Select one or more models above to show their specifications here.</p>
            </div>
          )}
        </>
      )}
    </section>
  );
}
