import React, { useState } from 'react';
import { PropertyForm } from '../components/PropertyForm';
import { getStoredProperties } from '../utils/propertyStorage';
import { Property } from '../types/Property';

export const AdminPage: React.FC = () => {
  const [showForm, setShowForm] = useState(true);
  const [properties, setProperties] = useState<Property[]>(() => getStoredProperties());

  const refreshProperties = () => {
    setProperties(getStoredProperties());
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gray-800 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold">Panel de Administración</h1>
          <p className="text-gray-300 mt-2">Gestiona las propiedades del inmueble</p>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-0">
            <button
              onClick={() => setShowForm(true)}
              className={`px-6 py-4 font-semibold border-b-2 transition ${
                showForm
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              Crear Propiedad
            </button>
            <button
              onClick={() => {
                setShowForm(false);
                refreshProperties();
              }}
              className={`px-6 py-4 font-semibold border-b-2 transition ${
                !showForm
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              Propiedades ({properties.length})
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {showForm ? (
          <div>
            <PropertyForm />
            <div className="mt-6 text-center">
              <button
                onClick={() => {
                  setShowForm(false);
                  refreshProperties();
                }}
                className="text-blue-600 hover:text-blue-800 font-semibold underline"
              >
                Ver propiedades guardadas →
              </button>
            </div>
          </div>
        ) : (
          <PropertiesList properties={properties} onRefresh={refreshProperties} />
        )}
      </main>
    </div>
  );
};

interface PropertiesListProps {
  properties: Property[];
  onRefresh: () => void;
}

const PropertiesList: React.FC<PropertiesListProps> = ({ properties, onRefresh }) => {
  if (properties.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <h3 className="mt-4 text-lg font-medium text-gray-900">No hay propiedades</h3>
        <p className="mt-2 text-gray-600">Comienza creando tu primera propiedad</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Propiedades Guardadas ({properties.length})</h2>
        <button
          onClick={onRefresh}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition font-semibold"
        >
          Actualizar
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map(property => (
          <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            {/* Imagen */}
            <div className="h-48 overflow-hidden bg-gray-200">
              <img
                src={property.imageUrl}
                alt={property.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x200?text=Sin+imagen';
                }}
              />
            </div>

            {/* Contenido */}
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-gray-800 flex-1">{property.title}</h3>
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                  {property.propertyType}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{property.description}</p>

              {/* Precio */}
              <div className="mb-3 pb-3 border-b border-gray-200">
                <p className="text-2xl font-bold text-blue-600">
                  {property.currency} {property.price.toLocaleString()}
                </p>
              </div>

              {/* Características */}
              <div className="grid grid-cols-3 gap-2 mb-3 text-center">
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-gray-600 text-xs">Habitaciones</p>
                  <p className="font-semibold text-gray-800">{property.bedrooms}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-gray-600 text-xs">Baños</p>
                  <p className="font-semibold text-gray-800">{property.bathrooms}</p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-gray-600 text-xs">Área (sqft)</p>
                  <p className="font-semibold text-gray-800">{property.squareFeet}</p>
                </div>
              </div>

              {/* Ubicación */}
              <p className="text-sm text-gray-600 mb-2">
                <span className="font-semibold">📍</span> {property.city}, {property.state}
              </p>

              {/* Amenidades */}
              {property.amenities.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs font-semibold text-gray-700 mb-1">Amenidades:</p>
                  <div className="flex flex-wrap gap-1">
                    {property.amenities.slice(0, 3).map(amenity => (
                      <span key={amenity} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {amenity}
                      </span>
                    ))}
                    {property.amenities.length > 3 && (
                      <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        +{property.amenities.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Fecha */}
              <p className="text-xs text-gray-500">
                Creado: {new Date(property.createdAt).toLocaleDateString('es-AR')}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
