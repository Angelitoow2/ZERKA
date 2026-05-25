"use client";

import { useState } from "react";
import { FaTrash, FaStar, FaMapMarkerAlt } from "react-icons/fa";
import { MdOutlineLocalOffer } from "react-icons/md";
import { eliminarPublicacion } from "../actions/publicaciones";
import { useRouter } from "next/navigation";

// Reuse the ProductType interface locally or import it.
interface ProductType {
  id: number;
  usuarioId: number;
  title: string;
  type: string;
  price: number;
  rating: string;
  reviews: number;
  telephone: string;
  location: string;
  category: string;
  imageUrl: string;
  isEco: boolean;
}

export default function MisPublicaciones({
  productosDb,
  currentUserId,
}: {
  productosDb: ProductType[];
  currentUserId: number | null;
}) {
  const router = useRouter();
  const [eliminandoId, setEliminandoId] = useState<number | null>(null);

  // Filtrar las publicaciones del usuario actual
  const misPublicaciones = productosDb.filter(
    (p) => p.usuarioId === currentUserId
  );

  const handleDelete = async (id: number) => {
    const confirmar = window.confirm("¿Estás seguro de que deseas eliminar esta publicación?");
    if (!confirmar) return;

    setEliminandoId(id);
    const res = await eliminarPublicacion(id);
    setEliminandoId(null);

    if (res.error) {
      alert(res.error);
    } else {
      router.refresh();
    }
  };

  if (!currentUserId) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-500 font-semibold">
        No estás autorizado para ver esta sección.
      </div>
    );
  }

  return (
    <div className="w-full pb-32">
      <h2 className="text-2xl font-bold text-green-900 mb-6">Mis Publicaciones</h2>

      {misPublicaciones.length === 0 ? (
        <div className="text-center bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-lg">Aún no tienes publicaciones activas.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3 md:gap-5">
          {misPublicaciones.map((producto) => (
            <div
              key={producto.id}
              className="bg-white rounded-[20px] overflow-hidden flex flex-col relative
              hover:shadow-lg transition-all duration-300 border border-transparent hover:border-lime-200
              group h-[260px] md:h-[300px]"
            >
              {/* Overlay de eliminación (cargando) */}
              {eliminandoId === producto.id && (
                <div className="absolute inset-0 bg-white/70 backdrop-blur-sm z-20 flex items-center justify-center">
                  <span className="text-red-600 font-bold animate-pulse">Eliminando...</span>
                </div>
              )}

              {/* Botón flotante para Eliminar */}
              <button
                onClick={() => handleDelete(producto.id)}
                disabled={eliminandoId === producto.id}
                className="absolute top-2 right-2 z-10 bg-white text-red-500 p-2 rounded-full shadow-md 
                hover:bg-red-500 hover:text-white transition-colors
                opacity-80 hover:opacity-100"
                title="Eliminar publicación"
              >
                <FaTrash className="text-sm md:text-base" />
              </button>

              <div className="relative h-1/2 w-full overflow-hidden bg-gray-100">
                {producto.isEco && (
                  <div className="absolute top-2 left-2 z-10 bg-lime-500 text-white text-[10px] md:text-xs font-bold px-2 py-1 rounded-full shadow-md">
                    ♻️ Eco
                  </div>
                )}
                {/* Etiqueta de tipo */}
                <div className="absolute bottom-2 left-2 z-10 bg-black/60 backdrop-blur-sm text-white text-[10px] md:text-xs font-semibold px-2 py-1 rounded-md">
                  {producto.type}
                </div>

                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url('${producto.imageUrl}')` }}
                />
              </div>

              <div className="p-3 md:p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-gray-800 text-xs md:text-sm line-clamp-2 leading-tight mb-1 group-hover:text-lime-700 transition-colors">
                    {producto.title}
                  </h3>
                  
                  <div className="flex items-center gap-1 mb-2">
                    <MdOutlineLocalOffer className="text-lime-600 text-xs md:text-sm" />
                    <p className="font-black text-lime-600 text-sm md:text-base">
                      {producto.price > 0 ? `$${producto.price.toLocaleString()}` : "Negociable"}
                    </p>
                  </div>
                </div>

                <div className="space-y-1 md:space-y-1.5 mt-auto border-t border-gray-100 pt-2">
                  <div className="flex items-center gap-1 text-[10px] md:text-xs text-gray-500">
                    <FaMapMarkerAlt className="text-gray-400 shrink-0" />
                    <span className="truncate">{producto.location}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 bg-gray-50 px-1.5 py-0.5 rounded-md">
                      <FaStar className="text-yellow-400 text-[10px] md:text-xs" />
                      <span className="font-bold text-gray-700 text-[10px] md:text-xs">{producto.rating}</span>
                      <span className="text-gray-400 text-[9px] md:text-[10px]">({producto.reviews})</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
