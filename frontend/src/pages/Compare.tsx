import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { mockProducts } from '../data/mockProducts';
import { API_URL } from '../config';

const comparisonFields: { label: string; key: keyof Product }[] = [
  { label: 'Technology', key: 'technologyType' },
  { label: 'Capacity', key: 'capacity' },
  { label: 'Warranty', key: 'warranty' },
  { label: 'Purification stages', key: 'purificationStages' },
  { label: 'Energy consumption', key: 'energyConsumption' },
  { label: 'Colour', key: 'colorVariant' },
  { label: 'Weight', key: 'weight' },
];

export default function Compare() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/api/models`);
        if (!response.ok) throw new Error('Unable to load models');
        const data = await response.json();
        setProducts(data.models?.length ? data.models : mockProducts);
      } catch (error) {
        console.error('Error loading products:', error);
        setProducts(mockProducts);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const toggleProduct = (product: Product) => {
    setSelectedProducts((current) => current.some((item) => item.id === product.id)
      ? current.filter((item) => item.id !== product.id)
      : current.length < 3 ? [...current, product] : current);
  };

  return (
    <section className="mx-auto min-h-[70vh] max-w-7xl px-5 py-12 sm:py-16 lg:px-8">
      <div className="mb-10 border-b border-[#e6ddcd] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a56d2c]">Side by side</p>
        <h1 className="mt-3 text-5xl leading-tight text-[#292720] sm:text-6xl">Compare models.</h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-[#656057] sm:text-base">Choose up to three purifiers to compare their features and specifications.</p>
      </div>

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((item) => <div key={item} className="aspect-square animate-pulse rounded-3xl bg-[#f0e8dc]" />)}
        </div>
      ) : (
        <>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl text-[#292720]">Choose your models</h2>
            <span className="text-xs font-medium text-[#81786c]">{selectedProducts.length} of 3 selected</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => {
              const selected = selectedProducts.some((item) => item.id === product.id);
              const disabled = !selected && selectedProducts.length >= 3;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => toggleProduct(product)}
                  disabled={disabled}
                  aria-pressed={selected}
                  className={`group rounded-2xl border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${selected ? 'border-[#b57b35] bg-[#f0e8dc]' : 'border-[#e6ddcd] bg-white hover:border-[#dfc99e]'}`}
                >
                  <div className="relative flex aspect-[1.2/1] items-center justify-center overflow-hidden rounded-xl bg-[#f0e8dc]">
                    {product.imageUrl ? (
                      <img src={product.imageUrl.startsWith('http') ? product.imageUrl : `${API_URL}${product.imageUrl}`} alt={product.name} className="h-full w-full object-contain p-4 transition-transform group-hover:scale-105" />
                    ) : (
                      <span className="text-xs text-[#81786c]">Image coming soon</span>
                    )}
                    <span className={`absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full border text-xs ${selected ? 'border-[#b57b35] bg-[#b57b35] text-white' : 'border-[#d9cdb9] bg-white text-transparent'}`}>✓</span>
                  </div>
                  <p className="mt-3 text-xs font-medium uppercase tracking-[0.12em] text-[#81786c]">{product.technologyType || 'Water purifier'}</p>
                  <p className="mt-1 text-lg text-[#292720]">{product.name}</p>
                </button>
              );
            })}
          </div>

          {selectedProducts.length > 0 && (
            <div className="mt-12">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a56d2c]">Your shortlist</p>
                  <h2 className="mt-2 text-3xl text-[#292720]">A closer comparison</h2>
                </div>
                <button onClick={() => setSelectedProducts([])} className="text-sm font-semibold text-[#656057] underline underline-offset-4 transition-colors hover:text-[#b57b35]">Clear selection</button>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-[#e6ddcd] bg-white">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#e6ddcd]">
                      <th className="w-44 px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#81786c]">Specification</th>
                      {selectedProducts.map((product) => (
                        <th key={product.id} className="px-5 py-4 align-top">
                          <div className="flex items-center gap-3">
                            {product.imageUrl && <img src={product.imageUrl.startsWith('http') ? product.imageUrl : `${API_URL}${product.imageUrl}`} alt="" className="h-12 w-12 rounded-lg bg-[#f0e8dc] object-contain p-1" />}
                            <span className="text-base font-medium text-[#292720]">{product.name}</span>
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
          )}
        </>
      )}
    </section>
  );
}
