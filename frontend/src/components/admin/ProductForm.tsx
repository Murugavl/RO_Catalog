import { useState } from 'react';
import { ProductFormData, Product, ProductCategory } from '../../types';
import { API_URL } from '../../config';

interface ProductFormProps {
  initialData?: Product;
  defaultCategory?: ProductCategory;
  categories: ProductCategory[];
  onSuccess: () => void;
  onCancel: () => void;
}

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}

const InputField = ({ label, value, onChange, placeholder, required = false }: InputFieldProps) => (
  <label className="block">
    <span className="mb-2 block text-sm font-medium text-[#5f5a51]">{label}{required && <span className="ml-1 text-[#a35f48]">*</span>}</span>
    <input
      type="text"
      required={required}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="w-full rounded-xl border border-[#e6ddcd] bg-white px-4 py-3 text-sm text-[#292720] outline-none transition focus:border-[#c48a43] focus:ring-2 focus:ring-[#b57b35]/10"
    />
  </label>
);

export default function ProductForm({ initialData, defaultCategory, categories, onSuccess, onCancel }: ProductFormProps) {
  const [formData, setFormData] = useState<ProductFormData>({
    name: initialData?.name || defaultCategory?.name || '',
    categorySlug: initialData?.categorySlug || defaultCategory?.slug || '',
    technologyType: initialData?.technologyType ?? defaultCategory?.technologyType ?? '',
    capacity: initialData?.capacity ?? defaultCategory?.capacity ?? '',
    warranty: initialData?.warranty ?? defaultCategory?.warranty ?? '',
    purificationStages: initialData?.purificationStages ?? defaultCategory?.purificationStages ?? '',
    energyConsumption: initialData?.energyConsumption ?? defaultCategory?.energyConsumption ?? '',
    weight: initialData?.weight ?? defaultCategory?.weight ?? '',
    image: null,
  });
  const [preview, setPreview] = useState<string | null>(initialData?.imageUrl || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setFormData((current) => ({ ...current, image: file }));
    setPreview(URL.createObjectURL(file));
  };

  const handleInputChange = (field: keyof Omit<ProductFormData, 'image'>, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      const isEditing = Boolean(initialData);
      if (!isEditing && !formData.image) throw new Error('Please select a product image.');
      if (!isEditing && !defaultCategory) throw new Error('Choose a category before adding a model.');

      const body = new FormData();
      body.append('name', formData.name);
      body.append('categorySlug', formData.categorySlug);
      body.append('technologyType', formData.technologyType);
      body.append('capacity', formData.capacity);
      body.append('warranty', formData.warranty);
      body.append('purificationStages', formData.purificationStages);
      body.append('energyConsumption', formData.energyConsumption);
      body.append('weight', formData.weight);
      if (formData.image) body.append('image', formData.image);

      const response = await fetch(
        isEditing ? `${API_URL}/api/admin/models/${initialData?.id}` : `${API_URL}/api/admin/models`,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` },
          body,
        },
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to save the model.');

      setSuccessMsg(`Model ${isEditing ? 'updated' : 'added'} successfully.`);
      window.setTimeout(onSuccess, 700);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to save the model.');
    } finally {
      setLoading(false);
    }
  };

  const field = (name: keyof Omit<ProductFormData, 'image' | 'technologyType'>) => (value: string) =>
    handleInputChange(name, value);
  const previewUrl = preview && (preview.startsWith('http') || preview.startsWith('blob:')
    ? preview
    : `${API_URL}${preview}`);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <p role="alert" className="rounded-xl border border-[#e6c6bd] bg-[#fbf1ee] px-4 py-3 text-sm text-[#8e4937]">{error}</p>}
      {successMsg && <p role="status" className="rounded-xl border border-[#d7c7ae] bg-[#f3ebde] px-4 py-3 text-sm text-[#b57b35]">{successMsg}</p>}

      <div className="grid gap-5 sm:grid-cols-2">
        <InputField label="Model name" value={formData.name} onChange={field('name')} placeholder="e.g. AquaPure Pro" required />
        {initialData ? (
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-[#5f5a51]">Category<span className="ml-1 text-[#a35f48]">*</span></span>
            <select
              required
              value={formData.categorySlug}
              onChange={(event) => handleInputChange('categorySlug', event.target.value)}
              className="w-full rounded-xl border border-[#e6ddcd] bg-white px-4 py-3 text-sm text-[#292720] outline-none transition focus:border-[#c48a43] focus:ring-2 focus:ring-[#b57b35]/10"
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.slug}>{category.name}</option>
              ))}
            </select>
          </label>
        ) : (
          <div>
            <span className="mb-2 block text-sm font-medium text-[#5f5a51]">Category</span>
            <p className="rounded-xl border border-[#e6ddcd] bg-[#f6f1e8] px-4 py-3 text-sm text-[#292720]">{defaultCategory?.name || 'Choose a category first'}</p>
          </div>
        )}
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#5f5a51]">Technology type</span>
          <select
            required={!initialData}
            value={formData.technologyType}
            onChange={(event) => handleInputChange('technologyType', event.target.value)}
            className="w-full rounded-xl border border-[#e6ddcd] bg-white px-4 py-3 text-sm text-[#292720] outline-none transition focus:border-[#c48a43] focus:ring-2 focus:ring-[#b57b35]/10"
          >
            <option value="">Select technology</option>
            <option value="RO">RO</option>
            <option value="RO+UV">RO + UV</option>
            <option value="RO+UV+UF+TDS">RO + UV + UF + TDS</option>
            <option value="UV">UV</option>
            <option value="UF">UF</option>
          </select>
        </label>
        <InputField label="Capacity" value={formData.capacity} onChange={field('capacity')} placeholder="e.g. 7L" required={!initialData} />
        <InputField label="Warranty" value={formData.warranty} onChange={field('warranty')} placeholder="e.g. 1 year" required={!initialData} />
        <InputField label="Purification stages" value={formData.purificationStages} onChange={field('purificationStages')} placeholder="e.g. 7 stages" required={!initialData} />
        <InputField label="Energy consumption" value={formData.energyConsumption} onChange={field('energyConsumption')} placeholder="e.g. 60W" required={!initialData} />
        <InputField label="Weight" value={formData.weight} onChange={field('weight')} placeholder="e.g. 8.5 kg" required={!initialData} />
      </div>

      <div className="relative flex min-h-44 flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#d9cdb9] bg-[#f6f1e8] p-5 text-center">
        <input
          type="file"
          accept=".png,.jpg,.jpeg,.webp"
          onChange={handleImageChange}
          aria-label="Upload product image"
          className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
        />
        {preview ? (
          <div className="pointer-events-none">
            <img src={previewUrl || undefined} alt="Selected model preview" className="mb-3 h-28 object-contain" />
            <p className="text-sm font-medium text-[#b57b35]">Choose another image</p>
          </div>
        ) : (
          <>
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#f0e8dc] text-xl text-[#b57b35]">+</span>
            <p className="text-sm font-semibold text-[#292720]">Add a model image</p>
            <p className="mt-1 text-xs text-[#81786c]">PNG, JPG or WEBP</p>
          </>
        )}
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-[#e6ddcd] pt-5 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} className="rounded-full border border-[#e6ddcd] px-6 py-3 text-sm font-semibold text-[#5f5a51] transition-colors hover:bg-[#f6f1e8]">Cancel</button>
        <button type="submit" disabled={loading} className="rounded-full bg-[#b57b35] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8a5827] disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? 'Saving…' : initialData ? 'Save changes' : 'Add model'}
        </button>
      </div>
    </form>
  );
}
