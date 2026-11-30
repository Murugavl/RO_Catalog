export interface Product {
  id: string;
  name: string;
  imageUrl: string;
  categorySlug: string;
  categoryName: string;
  technologyType: string;
  capacity: string;
  warranty: string;
  purificationStages: string;
  energyConsumption: string;
  colorVariant: string;
  weight: string;
  createdAt: string;
  shortDescription?: string;
  detailedDescription?: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  modelCount: number;
  coverImageUrl?: string;
}

export interface ProductFormData {
  name: string;
  categorySlug: string;
  technologyType: string;
  capacity: string;
  warranty: string;
  purificationStages: string;
  energyConsumption: string;
  colorVariant: string;
  weight: string;
  image: File | null;
}
