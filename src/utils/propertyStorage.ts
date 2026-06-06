import { Property } from '../types/Property';

const STORAGE_KEY = 'admin_properties';

export const getStoredProperties = (): Property[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading properties from storage:', error);
    return [];
  }
};

export const saveProperty = (property: Omit<Property, 'id' | 'createdAt' | 'updatedAt' | 'featured' | 'rating' | 'reviews'>): Property => {
  try {
    const properties = getStoredProperties();

    const newProperty: Property = {
      ...property,
      id: generateId(),
      featured: false,
      rating: 0,
      reviews: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    properties.push(newProperty);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));

    return newProperty;
  } catch (error) {
    console.error('Error saving property:', error);
    throw error;
  }
};

export const getAllProperties = (): Property[] => {
  return getStoredProperties();
};

export const clearAllProperties = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing properties:', error);
  }
};

const generateId = (): string => {
  return `prop_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};
