import { useState, useCallback } from 'react';
import { Property } from '../types/Property';
import { INITIAL_PROPERTY_FORM } from '../constants/propertyConstants';
import { validateProperty, ValidationErrors } from '../utils/validation';
import { saveProperty } from '../utils/propertyStorage';

type PropertyFormData = Omit<Property, 'id' | 'createdAt' | 'updatedAt' | 'featured' | 'rating' | 'reviews'>;

interface UsePropertyFormReturn {
  formData: PropertyFormData;
  errors: ValidationErrors;
  isSubmitting: boolean;
  successMessage: string | null;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  handleNumberChange: (field: string, value: number) => void;
  handleAmenitiesChange: (amenity: string) => void;
  handleImageUrlChange: (url: string) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  resetForm: () => void;
  clearSuccessMessage: () => void;
}

export const usePropertyForm = (): UsePropertyFormReturn => {
  const [formData, setFormData] = useState<PropertyFormData>(INITIAL_PROPERTY_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  }, [errors]);

  const handleNumberChange = useCallback((field: string, value: number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  }, [errors]);

  const handleAmenitiesChange = useCallback((amenity: string) => {
    setFormData(prev => {
      const amenities = prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity];
      return { ...prev, amenities };
    });
    if (errors.amenities) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.amenities;
        return newErrors;
      });
    }
  }, [errors]);

  const handleImageUrlChange = useCallback((url: string) => {
    setFormData(prev => ({ ...prev, imageUrl: url }));
    if (errors.imageUrl) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.imageUrl;
        return newErrors;
      });
    }
  }, [errors]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate
    const newErrors = validateProperty(formData);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      saveProperty(formData);
      setSuccessMessage('¡Propiedad creada exitosamente!');
      resetForm();
      
      // Clear success message after 5 seconds
      setTimeout(() => setSuccessMessage(null), 5000);
    } catch (error) {
      console.error('Error saving property:', error);
      setErrors({ submit: 'Error al guardar la propiedad. Intente nuevamente.' });
    } finally {
      setIsSubmitting(false);
    }
  }, [formData]);

  const resetForm = useCallback(() => {
    setFormData(INITIAL_PROPERTY_FORM);
    setErrors({});
  }, []);

  const clearSuccessMessage = useCallback(() => {
    setSuccessMessage(null);
  }, []);

  return {
    formData,
    errors,
    isSubmitting,
    successMessage,
    handleInputChange,
    handleNumberChange,
    handleAmenitiesChange,
    handleImageUrlChange,
    handleSubmit,
    resetForm,
    clearSuccessMessage,
  };
};
