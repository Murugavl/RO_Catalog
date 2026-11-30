import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Product } from '../types';
import { CONTACT_INFO } from '../components/ContactButtons';
import { mockProducts } from '../data/mockProducts';
import { API_URL } from '../config';
import {
  loadCompareSelections,
  loadIncludedCategories,
  saveCompareSelections,
  saveIncludedCategories,
} from '../utils/compareSelection';

const specifications: { label: string; key: keyof Product }[] = [
  { label: 'Purification technology', key: 'technologyType' },
  { label: 'Storage capacity', key: 'capacity' },
  { label: 'Warranty', key: 'warranty' },
  { label: 'Purification stages', key: 'purificationStages' },
  { label: 'Energy consumption', key: 'energyConsumption' },
  { label: 'Weight', key: 'weight' },
];

export default function ModelDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [compareError, setCompareError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${API_URL}/api/models`);
        if (!response.ok) throw new Error('Unable to load model details');
        const data = await response.json();
        setProduct(data.models?.find((model: Product) => model.id === id) || mockProducts.find((model) => model.id === id) || null);
      } catch (error) {
        console.error('Error loading model:', error);
        setProduct(mockProducts.find((model) => model.id === id) || null);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleWhatsApp = () => {
    if (!product) return;
    const message = encodeURIComponent(`வணக்கம், ${product.name} water purifier பற்றி மேலும் தெரிந்துகொள்ள விரும்புகிறேன்.`);
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const handleAddToCompare = () => {
    if (!product) return;
    try {
      const categorySlug = product.categorySlug || 'uncategorized';
      const selections = {
        ...loadCompareSelections(),
        [categorySlug]: product.id,
      };
      const includedCategories = new Set(loadIncludedCategories() ?? Object.keys(selections));
      includedCategories.add(categorySlug);
      saveCompareSelections(selections);
      saveIncludedCategories(Array.from(includedCategories));
      navigate('/compare');
    } catch (error) {
      setCompareError(error instanceof Error ? error.message : 'Unable to add this model to compare.');
    }
  };

  if (loading) {
    return <div className="mx-auto flex min-h-[65vh] max-w-7xl items-center px-5 text-sm text-[#656057] lg:px-8">Loading model details…</div>;
  }

  if (!product) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-7xl flex-col items-center justify-center px-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#81786c]">Not found</p>
        <h1 className="mt-3 text-4xl text-[#292720]">We couldn’t find that model.</h1>
        <Link to="/models" className="mt-6 text-sm font-semibold text-[#b57b35] underline underline-offset-4">Back to the collection</Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-8 sm:py-12 lg:px-8">
      <Link to="/models" className="inline-flex items-center gap-2 text-sm font-medium text-[#656057] transition-colors hover:text-[#b57b35]">
        <span aria-hidden="true">←</span> All models
      </Link>

      <div className="mx-auto mt-5 grid max-w-5xl overflow-hidden rounded-3xl border border-[#e6ddcd] bg-white shadow-sm md:grid-cols-[0.85fr_1.15fr]">
        <div className="flex h-[250px] items-center justify-center bg-[#f0e8dc] p-2 sm:h-[300px] sm:p-3 md:h-auto md:min-h-[400px] md:p-4">
          {product.imageUrl ? (
            <img
              src={product.imageUrl.startsWith('http') ? product.imageUrl : `${API_URL}${product.imageUrl}`}
              alt={product.name}
              className="max-h-[280px] w-full object-contain md:max-h-[380px]"
            />
          ) : (
            <div className="text-sm text-[#81786c]">Image coming soon</div>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <div className="border-b border-[#e6ddcd] pb-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#a56d2c]">{product.technologyType || 'Water purifier'}</p>
            <h1 className="mt-2 text-3xl leading-tight text-[#292720] sm:text-4xl">{product.name}</h1>
            <p className="mt-2 text-sm leading-6 text-[#656057]">Features and specifications</p>
          </div>

          <dl className="grid grid-cols-2 gap-x-5">
            {specifications.map(({ label, key }) => (
              <div key={key} className="border-b border-[#f0e8dc] py-3">
                <dt className="text-[11px] text-[#81786c]">{label}</dt>
                <dd className="mt-1 text-sm font-semibold text-[#292720]">{product[key] || 'Ask us'}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-col gap-3">
            {compareError && <p role="alert" className="text-sm text-[#8e4937]">{compareError}</p>}
            <div className="flex flex-wrap gap-3">
              <button onClick={handleAddToCompare} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#b57b35] px-5 py-3 text-sm font-semibold text-[#8a5827] transition-colors hover:bg-[#f6f1e8]">
                Add to Compare <span aria-hidden="true">+</span>
              </button>
              <button onClick={handleWhatsApp} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#b57b35] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8a5827]">
              Ask about this model <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
