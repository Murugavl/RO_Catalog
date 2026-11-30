export interface ProductSpecifications {
  technologyType: string;
  capacity: string;
  warranty: string;
  purificationStages: string;
  energyConsumption: string;
  weight: string;
}

export interface Product extends ProductSpecifications {
  id: string;
  name: string;
  imageUrl: string;
  categorySlug: string;
  categoryName: string;
  createdAt: string;
  shortDescription?: string;
  detailedDescription?: string;
}

export interface ProductCategory extends ProductSpecifications {
  id: string;
  name: string;
  slug: string;
  modelCount: number;
  coverImageUrl?: string;
}

export interface ProductFormData extends ProductSpecifications {
  name: string;
  categorySlug: string;
  image: File | null;
}
