import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCategory } from '../types';
import { mockProducts } from '../data/mockProducts';
import { API_URL } from '../config';

const fallbackCategories: ProductCategory[] = [{
  id: 'water-purifiers',
  name: 'Water Purifiers',
  slug: 'water-purifiers',
  modelCount: mockProducts.length,
  coverImageUrl: mockProducts[0].imageUrl,
  technologyType: mockProducts[0].technologyType,
  capacity: mockProducts[0].capacity,
  warranty: mockProducts[0].warranty,
  purificationStages: mockProducts[0].purificationStages,
  energyConsumption: mockProducts[0].energyConsumption,
  weight: mockProducts[0].weight,
}];

const imageUrl = (url?: string) => (
  url && (url.startsWith('http') ? url : `${API_URL}${url}`)
);

export default function Models() {
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await fetch(`${API_URL}/api/categories`);
        if (!response.ok) throw new Error('Unable to load categories');
        const data = await response.json();
        const availableCategories: ProductCategory[] = Array.isArray(data.categories)
          ? data.categories.filter((category: ProductCategory) => category.modelCount > 0)
          : [];
        setCategories(data.categories?.length ? availableCategories : fallbackCategories);
      } catch (error) {
        console.error('Error loading categories:', error);
        setCategories(fallbackCategories);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  return (
    <section className="mx-auto min-h-[70vh] max-w-7xl px-5 py-12 sm:py-16 lg:px-8">
      <div className="mb-10 flex flex-col gap-5 border-b border-[#e6ddcd] pb-8 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a56d2c]">Explore by category</p>
          <h1 className="mt-3 text-5xl leading-tight text-[#292720] sm:text-6xl">Find your fit.</h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-[#656057] sm:text-base">Choose a collection to explore its water purifier models.</p>
        </div>
        {!loading && categories.length > 0 && (
          <p className="text-sm text-[#81786c]">{categories.length} {categories.length === 1 ? 'category' : 'categories'}</p>
        )}
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => <div key={item} className="aspect-[4/4.5] animate-pulse rounded-3xl bg-[#f0e8dc]" />)}
        </div>
      ) : categories.length === 0 ? (
        <div className="rounded-3xl border border-[#e6ddcd] bg-white px-6 py-16 text-center">
          <p className="text-lg text-[#292720]">No models are available yet.</p>
        </div>
      ) : (
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/categories/${category.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[1.75rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b57b35] focus-visible:ring-offset-4"
            >
              <div className={`relative aspect-[4/3.5] overflow-hidden rounded-[1.75rem] ${index % 2 ? 'bg-[#f0e8dc]' : 'bg-[#f6f1e8]'}`}>
                {imageUrl(category.coverImageUrl) ? (
                  <img
                    src={imageUrl(category.coverImageUrl)}
                    alt=""
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="font-serif text-5xl text-[#d9cdb9]">{category.name.slice(0, 1).toUpperCase()}</span>
                  </div>
                )}
                <span className="absolute bottom-4 right-4 rounded-full bg-[#fcf8f0]/90 px-4 py-2 text-xs font-semibold text-[#51412d]">
                  {category.modelCount} {category.modelCount === 1 ? 'model' : 'models'} <span aria-hidden="true">↗</span>
                </span>
              </div>
              <div className="flex items-center justify-between px-1 pt-4">
                <h2 className="text-xl text-[#292720] transition-colors group-hover:text-[#b57b35]">{category.name}</h2>
                <span className="text-lg text-[#b57b35]" aria-hidden="true">↗</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
