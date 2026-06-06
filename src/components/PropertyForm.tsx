import React from 'react';
import { FormField } from './FormField';
import { FormSelect } from './FormSelect';
import { usePropertyForm } from '../hooks/usePropertyForm';
import { PROPERTY_TYPES, AMENITIES, CURRENCIES } from '../constants/propertyConstants';

export const PropertyForm: React.FC = () => {
  const {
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
  } = usePropertyForm();

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Crear Nueva Propiedad</h1>

      {successMessage && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md flex justify-between items-center">
          <div className="flex items-center">
            <svg className="text-green-600 h-5 w-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <p className="text-green-800 font-medium">{successMessage}</p>
          </div>
          <button
            onClick={clearSuccessMessage}
            className="text-green-600 hover:text-green-800 font-bold text-xl"
          >
            ×
          </button>
        </div>
      )}

      {errors.submit && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-800 font-medium">{errors.submit}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información Básica */}
        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-4 pb-2 border-b-2 border-blue-500">
            Información Básica
          </h2>
          <FormField
            label="Título"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleInputChange}
            error={errors.title}
            placeholder="Ej: Casa moderna en la playa"
            required
          />
          <FormField
            label="Descripción"
            name="description"
            type="textarea"
            value={formData.description}
            onChange={handleInputChange}
            error={errors.description}
            placeholder="Describe la propiedad en detalle"
            required
          />
        </section>

        {/* Precio */}
        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-4 pb-2 border-b-2 border-blue-500">
            Precio
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Precio <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={(e) => handleNumberChange('price', Number(e.target.value))}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition ${
                  errors.price
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                placeholder="0"
              />
              {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
            </div>
            <FormSelect
              label="Moneda"
              name="currency"
              options={CURRENCIES}
              value={formData.currency}
              onChange={handleInputChange}
              required
            />
          </div>
        </section>

        {/* Ubicación */}
        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-4 pb-2 border-b-2 border-blue-500">
            Ubicación
          </h2>
          <FormField
            label="Dirección"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleInputChange}
            error={errors.location}
            placeholder="Ej: Calle Principal 123"
            required
          />
          <div className="grid grid-cols-3 gap-4">
            <FormField
              label="Ciudad"
              name="city"
              type="text"
              value={formData.city}
              onChange={handleInputChange}
              error={errors.city}
              placeholder="Ej: Buenos Aires"
              required
            />
            <FormField
              label="Provincia/Estado"
              name="state"
              type="text"
              value={formData.state}
              onChange={handleInputChange}
              error={errors.state}
              placeholder="Ej: Buenos Aires"
              required
            />
            <FormField
              label="Código Postal"
              name="zipCode"
              type="text"
              value={formData.zipCode}
              onChange={handleInputChange}
              error={errors.zipCode}
              placeholder="Ej: 1425"
              required
            />
          </div>
        </section>

        {/* Características */}
        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-4 pb-2 border-b-2 border-blue-500">
            Características
          </h2>
          <FormSelect
            label="Tipo de Propiedad"
            name="propertyType"
            options={PROPERTY_TYPES}
            value={formData.propertyType}
            onChange={handleInputChange}
            required
          />
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Habitaciones
              </label>
              <input
                type="number"
                value={formData.bedrooms}
                onChange={(e) => handleNumberChange('bedrooms', Number(e.target.value))}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition ${
                  errors.bedrooms
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                min="0"
              />
              {errors.bedrooms && <p className="text-red-500 text-sm mt-1">{errors.bedrooms}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Baños
              </label>
              <input
                type="number"
                value={formData.bathrooms}
                onChange={(e) => handleNumberChange('bathrooms', Number(e.target.value))}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition ${
                  errors.bathrooms
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                min="0"
              />
              {errors.bathrooms && <p className="text-red-500 text-sm mt-1">{errors.bathrooms}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Área (sq ft) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={formData.squareFeet}
                onChange={(e) => handleNumberChange('squareFeet', Number(e.target.value))}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 transition ${
                  errors.squareFeet
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
                placeholder="0"
              />
              {errors.squareFeet && <p className="text-red-500 text-sm mt-1">{errors.squareFeet}</p>}
            </div>
          </div>
        </section>

        {/* Imágenes */}
        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-4 pb-2 border-b-2 border-blue-500">
            Imágenes
          </h2>
          <FormField
            label="URL de Imagen Principal"
            name="imageUrl"
            type="url"
            value={formData.imageUrl}
            onChange={(e) => handleImageUrlChange(e.target.value)}
            error={errors.imageUrl}
            placeholder="https://ejemplo.com/imagen.jpg"
            required
          />
          {formData.imageUrl && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Vista previa:</p>
              <img
                src={formData.imageUrl}
                alt="Preview"
                className="h-48 w-full object-cover rounded-md"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x200?text=Imagen+no+disponible';
                }}
              />
            </div>
          )}
        </section>

        {/* Amenidades */}
        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-4 pb-2 border-b-2 border-blue-500">
            Amenidades
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {AMENITIES.map(amenity => (
              <label key={amenity} className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.amenities.includes(amenity)}
                  onChange={() => handleAmenitiesChange(amenity)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700">{amenity}</span>
              </label>
            ))}
          </div>
          {errors.amenities && <p className="text-red-500 text-sm mt-2">{errors.amenities}</p>}
        </section>

        {/* Botones */}
        <div className="flex gap-4 pt-6 border-t-2 border-gray-200">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-md transition ${
              isSubmitting
                ? 'opacity-50 cursor-not-allowed'
                : 'hover:bg-blue-700 active:bg-blue-800'
            }`}
          >
            {isSubmitting ? 'Guardando...' : 'Crear Propiedad'}
          </button>
          <button
            type="button"
            onClick={resetForm}
            disabled={isSubmitting}
            className="flex-1 px-6 py-3 bg-gray-300 text-gray-700 font-semibold rounded-md hover:bg-gray-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Limpiar Formulario
          </button>
        </div>
      </form>
    </div>
  );
};
