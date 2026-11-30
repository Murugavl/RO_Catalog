import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Product, ProductCategory } from '../types';
import { mockProducts } from '../data/mockProducts';
import { API_URL } from '../config';

const imageUrl = (url?: string) => (
  url && (url.startsWith('http') ? url : `${API_URL}${url}`)
);

export default function CategoryDetail() {
  const { slug = '' } = useParams();
  const [category, setCategory] = useState<ProductCategory | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadCategory = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(`${API_URL}/api/categories/${encodeURIComponent(slug)}`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Unable to load this category.');
        setCategory(data.category);
        setProducts(data.models || []);
      } catch (loadError) {
        if (slug === 'water-purifiers') {
          setCategory({
            id: 'water-purifiers',
            name: 'Water Purifiers',
            slug,
            modelCount: mockProducts.length,
            coverImageUrl: mockProducts[0].imageUrl,
            technologyType: mockProducts[0].technologyType,
            capacity: mockProducts[0].capacity,
            warranty: mockProducts[0].warranty,
            purificationStages: mockProducts[0].purificationStages,
            energyConsumption: mockProducts[0].energyConsumption,
            weight: mockProducts[0].weight,
          });
          setProducts(mockProducts);
        } else {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load this category.');
        }
      } finally {
        setLoading(false);
      }
    };

    loadCategory();
  }, [slug]);

  return (
    <section className="mx-auto min-h-[70vh] max-w-7xl px-5 py-12 sm:py-16 lg:px-8">
      <Link to="/models" className="inline-flex items-center gap-2 text-sm font-medium text-[#656057] transition-colors hover:text-[#b57b35]">
        <span aria-hidden="true">←</span> All categories
      </Link>

      {loading ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => <div key={item} className="aspect-[4/4.5] animate-pulse rounded-3xl bg-[#f0e8dc]" />)}
        </div>
      ) : error ? (
        <div className="mt-10 rounded-3xl border border-[#e6ddcd] bg-white px-6 py-16 text-center">
          <p role="alert" className="text-sm text-[#8e4937]">{error}</p>
        </div>
      ) : (
        <>
          <div className="mb-10 mt-8 flex flex-col gap-5 border-b border-[#e6ddcd] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a56d2c]">Model category</p>
              <h1 className="mt-3 text-5xl leading-tight text-[#292720] sm:text-6xl">{category?.name}</h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-[#656057] sm:text-base">Browse models in this collection and select one to view its specifications.</p>
            </div>
            <p className="text-sm text-[#81786c]">{products.length} {products.length === 1 ? 'model' : 'models'}</p>
          </div>

          {products.length ? (
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <Link
                  key={product.id}
                  to={`/models/${product.id}`}
                  className="group rounded-[1.75rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b57b35] focus-visible:ring-offset-4"
                >
                  <div className="aspect-[4/4.3] overflow-hidden rounded-[1.75rem] bg-[#f0e8dc]">
                    {imageUrl(product.imageUrl) ? (
                      <img
                        src={imageUrl(product.imageUrl)}
                        alt={product.name}
                        className="h-full w-full object-contain p-8 transition-transform duration-500 group-hover:scale-[1.04] sm:p-10"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-[#81786c]">Image coming soon</div>
                    )}
                  </div>
                  <div className="px-1 pt-4 text-center">
                    <h2 className="text-xl text-[#292720] transition-colors group-hover:text-[#b57b35]">{product.name}</h2>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-[#e6ddcd] bg-white px-6 py-16 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#81786c]">Coming soon</p>
              <h2 className="mt-3 text-3xl text-[#292720]">No models in this category yet.</h2>
            </div>
          )}
        </>
      )}
    </section>
  );
}
