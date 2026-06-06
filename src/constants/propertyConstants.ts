export const PROPERTY_TYPES = [
  { value: 'house', label: 'Casa' },
  { value: 'apartment', label: 'Apartamento' },
  { value: 'condo', label: 'Condominio' },
  { value: 'land', label: 'Terreno' },
  { value: 'commercial', label: 'Comercial' },
] as const;

export const AMENITIES = [
  'Piscina',
  'Jardín',
  'Garaje',
  'Terraza',
  'Cocina equipada',
  'Aire acondicionado',
  'Calefacción',
  'Ascensor',
  'Seguridad 24/7',
  'Estacionamiento',
  'Gimnasio',
  'Sala de estar',
  'Comedor',
  'Lavandería',
  'Almacenamiento',
] as const;

export const CURRENCIES = [
  { value: 'USD', label: 'USD ($)' },
  { value: 'ARS', label: 'ARS ($)' },
  { value: 'EUR', label: 'EUR (€)' },
] as const;

export const INITIAL_PROPERTY_FORM = {
  title: '',
  description: '',
  price: 0,
  currency: 'USD',
  location: '',
  city: '',
  state: '',
  zipCode: '',
  bedrooms: 0,
  bathrooms: 0,
  squareFeet: 0,
  propertyType: 'house' as const,
  imageUrl: '',
  images: [] as string[],
  amenities: [] as string[],
};
