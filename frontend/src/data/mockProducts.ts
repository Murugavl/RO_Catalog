import { Product } from '../types';

export const mockProducts: Product[] = [
    {
        id: 'mock-1',
        name: 'Ponsri Aqua Grand+',
        categorySlug: 'water-purifiers',
        categoryName: 'Water Purifiers',
        technologyType: 'RO + UV + UF + TDS Control',
        capacity: '12L',
        warranty: '1 Year Comprehensive',
        shortDescription: 'Advanced multi-stage purification system.',
        detailedDescription: 'Advanced multi-stage purification system ensuring 100% pure and safe drinking water for your family. Purification Capacity: 15 L/hr, Storage: 12 Liters.',
        imageUrl: 'https://images.unsplash.com/photo-1629854496460-a29241b77f98?auto=format&fit=crop&q=80&w=800',
        purificationStages: '7 Stages',
        energyConsumption: '60W',
        colorVariant: 'White/Blue',
        weight: '8 kg',
        createdAt: new Date().toISOString()
    },
    {
        id: 'mock-2',
        name: 'Ponsri Pearl Purifier',
        categorySlug: 'water-purifiers',
        categoryName: 'Water Purifiers',
        technologyType: 'RO + UV',
        capacity: '10L',
        warranty: '1 Year Warranty',
        shortDescription: 'Compact and elegant RO water purifier.',
        detailedDescription: 'Compact and elegant RO water purifier suitable for modern kitchens. Purification Capacity: 12 L/hr, Storage: 10 Liters.',
        imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800',
        purificationStages: '5 Stages',
        energyConsumption: '45W',
        colorVariant: 'White',
        weight: '6.5 kg',
        createdAt: new Date().toISOString()
    },
    {
        id: 'mock-3',
        name: 'Ponsri Copper Elite',
        categorySlug: 'water-purifiers',
        categoryName: 'Water Purifiers',
        technologyType: 'RO + UV + UF + Active Copper',
        capacity: '15L',
        warranty: '2 Years Comprehensive',
        shortDescription: 'Premium water purifier with active copper.',
        detailedDescription: 'Premium water purifier with active copper technology for enhanced health benefits. Purification Capacity: 20 L/hr, Storage: 15 Liters.',
        imageUrl: 'https://images.unsplash.com/photo-1582046808791-f9babaaacff6?auto=format&fit=crop&q=80&w=800',
        purificationStages: '8 Stages',
        energyConsumption: '60W',
        colorVariant: 'Black/Copper',
        weight: '9.5 kg',
        createdAt: new Date().toISOString()
    }
];
