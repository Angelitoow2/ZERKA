"use client";
import { useState, useEffect } from "react";
import { FaStar, FaMapMarkerAlt, FaRegHeart, FaHeart } from "react-icons/fa";
import { MdOutlineLocalOffer } from "react-icons/md";

// Interfaz para definir la estructura de los productos que llegan de la BD
interface ProductType {
  id: number;
  title: string;
  price: number;
  rating: string;
  reviews: number;
  telephone: string;
  location: string;
  category: string;
  imageUrl: string;
  isEco: boolean;
}

const ITEMS_PER_PAGE = 32;

export default function Productos({ initialProducts }: { initialProducts: ProductType[] }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState<number[]>([]);

  // Reset to page 1 when the filter changes the initialProducts
  useEffect(() => {
    setCurrentPage(1);
  }, [initialProducts]);

  // Lógica de paginación basada en los productos recibidos
  const totalPages = Math.ceil(initialProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProducts = initialProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const toggleFavorite = (id: number) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  return (
    <div className="w-full flex flex-col gap-6 pb-10">
      {/* Encabezado de sección */}
      <div className="flex justify-between items-end mb-2">
        <h2 className="text-2xl md:text-3xl font-bold text-green-900 flex items-center gap-2">
          Productos destacados <span className="text-lime-600">🍃</span>
        </h2>
        <button className="text-green-700 font-semibold hover:text-green-900 flex items-center gap-1 transition-colors text-sm md:text-base">
          Ver todos <span className="text-lg">&rarr;</span>
        </button>
      </div>

      {/* Grid de Productos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {currentProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer flex flex-col"
          >
            {/* Imagen del producto */}
            <div className="relative h-48 w-full overflow-hidden bg-gray-100">
              {/* Usamos img normal para el prototipo rápido con picsum */}
              <img
                src={product.imageUrl}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Etiqueta Eco/Destacado */}
              {product.isEco && (
                <div className="absolute top-3 right-3 bg-green-700 text-white p-1.5 rounded-full shadow-md z-10">
                  <MdOutlineLocalOffer className="h-4 w-4" />
                </div>
              )}
            </div>

            {/* Información del producto */}
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="font-semibold text-gray-800 text-[16px] leading-tight mb-2 line-clamp-2 min-h-[40px]">
                {product.title}
              </h3>

              <div className="flex items-center gap-1 text-[13px] text-gray-600 mb-3">
                <FaStar className="text-green-600" />
                <span className="font-medium text-gray-800">{product.rating}</span>
                <span className="text-gray-400">({product.reviews})</span>
              </div>

              <div className="mt-auto flex items-end justify-between">
                <div>
                  <p className="font-bold text-[18px] text-gray-900">${product.price} COP</p>
                  <p className="font-semibold text-[12px] text-gray-800 flex items-center mt-1"> 📞 {product.telephone}</p>

                  <p className="text-[12px] text-gray-500 flex items-center gap-1 mt-1">
                    <FaMapMarkerAlt className="text-gray-400 shrink-0" />
                    <span className="truncate max-w-[120px]">{product.location}</span>
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(product.id);
                  }}
                  className="p-2.5 rounded-full hover:bg-red-50 transition-colors bg-gray-50 border border-gray-100"
                  aria-label={favorites.includes(product.id) ? "Quitar de favoritos" : "Agregar a favoritos"}
                >
                  {favorites.includes(product.id) ? (
                    <FaHeart className="text-green-700 text-lg" />
                  ) : (
                    <FaRegHeart className="text-gray-400 text-lg hover:text-green-700 transition-colors" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-8 gap-2">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-[10px] font-medium text-green-900 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-green-200 bg-white/50"
          >
            Anterior
          </button>

          <div className="flex gap-1.5">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-[10px] font-bold transition-all ${currentPage === page
                  ? "bg-green-800 text-white shadow-md scale-105"
                  : "text-gray-600 hover:bg-white bg-white/50 hover:shadow-sm border border-transparent hover:border-green-200"
                  }`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-[10px] font-medium text-green-900 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-green-200 bg-white/50"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
