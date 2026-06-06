export interface ValidationErrors {
  [key: string]: string;
}

export const validateProperty = (formData: any): ValidationErrors => {
  const errors: ValidationErrors = {};

  // Validaciones de texto
  if (!formData.title?.trim()) {
    errors.title = 'El título es requerido';
  } else if (formData.title.trim().length < 5) {
    errors.title = 'El título debe tener al menos 5 caracteres';
  }

  if (!formData.description?.trim()) {
    errors.description = 'La descripción es requerida';
  } else if (formData.description.trim().length < 10) {
    errors.description = 'La descripción debe tener al menos 10 caracteres';
  }

  // Validaciones de ubicación
  if (!formData.location?.trim()) {
    errors.location = 'La ubicación es requerida';
  }

  if (!formData.city?.trim()) {
    errors.city = 'La ciudad es requerida';
  }

  if (!formData.state?.trim()) {
    errors.state = 'La provincia/estado es requerido';
  }

  if (!formData.zipCode?.trim()) {
    errors.zipCode = 'El código postal es requerido';
  }

  // Validaciones de precio
  if (formData.price <= 0) {
    errors.price = 'El precio debe ser mayor a 0';
  }

  // Validaciones de características
  if (formData.bedrooms < 0) {
    errors.bedrooms = 'El número de habitaciones no puede ser negativo';
  }

  if (formData.bathrooms < 0) {
    errors.bathrooms = 'El número de baños no puede ser negativo';
  }

  if (formData.squareFeet <= 0) {
    errors.squareFeet = 'El área debe ser mayor a 0';
  }

  // Validaciones de imagen
  if (!formData.imageUrl?.trim()) {
    errors.imageUrl = 'La URL de imagen principal es requerida';
  } else if (!isValidUrl(formData.imageUrl)) {
    errors.imageUrl = 'La URL no es válida';
  }

  // Validación de al menos una amenidad
  if (!formData.amenities || formData.amenities.length === 0) {
    errors.amenities = 'Debe seleccionar al menos una amenidad';
  }

  return errors;
};

export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const hasErrors = (errors: ValidationErrors): boolean => {
  return Object.keys(errors).length > 0;
};
