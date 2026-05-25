"use client";

import { useState } from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import Categories, { CategoriaType } from "../components/categories";
import Logo from "../components/logo";
import Productos from "./productos";
import ModalPublicacion from "../components/ModalPublicacion";
import ModalPerfil from "../components/ModalPerfil";
import MisPublicaciones from "./MisPublicaciones";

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

export default function DashboardContent({
  productosDb,
  categoriasDb,
  currentUserId,
}: {
  productosDb: ProductType[];
  categoriasDb: CategoriaType[];
  currentUserId: number | null;
}) {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [modalPerfilAbierto, setModalPerfilAbierto] = useState(false);
  const [activeTab, setActiveTab] = useState<"inicio" | "categorias" | "favoritos" | "perfil" | "publicar">("inicio");
  const [filtro, setFiltro] = useState<string>("Todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoria, setSelectedCategoria] = useState<string | null>(null);

  const productosFiltrados = productosDb.filter((p) => {
    const matchesFiltro = filtro === "Todos" || p.type === filtro;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategoria = selectedCategoria ? p.category === selectedCategoria : true;
    return matchesFiltro && matchesSearch && matchesCategoria;
  });

  return (
    <>
      {/* ------------------------------------------------ CABECERA ------------------------------------------- */}
      <Header query={searchQuery} setQuery={setSearchQuery} onOpenPerfil={() => setModalPerfilAbierto(true)} />

      {/* ------------------------------------------------- LOGO ---------------------------------------------- */}
      <Logo />

      {/* ------------------------------------------------ CATEGORIAS ----------------------------------------- */}
      <Categories 
        categorias={categoriasDb}
        selectedCategoria={selectedCategoria}
        onSelectCategoria={setSelectedCategoria}
      />

      {/* ----------------------------------------------------- CONTENIDO ------------------------------------- */}
      <div className="flex-1 mt-[100px] lg:ml-6 lg:mr-10 px-4 pb-32 overflow-x-hidden">
        {activeTab === "inicio" && (
          <>
            {/* Banner de Ejemplo (Simulando el mockup) */}
            <div className="w-full h-32 md:h-48 rounded-[20px] bg-green-800 mb-6 overflow-hidden relative shadow-md hidden sm:block">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-80"
                style={{ backgroundImage: "url('/mural.png')" }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 to-transparent flex items-center p-8 md:p-12">
                <h1 className="text-white text-2xl md:text-4xl font-black max-w-[500px] leading-tight italic tracking-wide drop-shadow-lg">
                  PRODUCTOS HECHOS CON ESFUERZO, PARA TODOS <span className="text-lime-400 not-italic">💚</span>
                </h1>
              </div>
            </div>

            {/* Filtros */}
            <div className="flex gap-2 sm:gap-4 mb-6 overflow-x-auto pb-2 scrollbar-hide">
              {["Todos", "Producto", "Servicio", "Trueque", "Solicitud"].map((opcion) => (
                <button
                  key={opcion}
                  onClick={() => setFiltro(opcion)}
                  className={`px-4 py-2 sm:px-6 sm:py-2.5 rounded-full font-bold whitespace-nowrap transition-all duration-200 ${
                    filtro === opcion
                      ? "bg-green-800 text-white shadow-md"
                      : "bg-white text-green-900 border border-green-200 hover:bg-green-50"
                  }`}
                >
                  {opcion}
                </button>
              ))}
            </div>

            {/* Tarjetas de Productos */}
            <Productos initialProducts={productosFiltrados} />
          </>
        )}

        {activeTab === "perfil" && (
          <MisPublicaciones productosDb={productosDb} currentUserId={currentUserId} />
        )}
      </div>

      {/* ------------------------------------------------- FOOTER -------------------------------------------- */}
      <Footer 
        onPublicar={() => setModalAbierto(true)} 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* ------------------------------------------------- MODAL PUBLICACIÓN --------------------------------- */}
      <ModalPublicacion
        abierto={modalAbierto}
        onCerrar={() => setModalAbierto(false)}
      />

      {/* ------------------------------------------------- MODAL PERFIL --------------------------------- */}
      <ModalPerfil
        abierto={modalPerfilAbierto}
        onCerrar={() => setModalPerfilAbierto(false)}
      />
    </>
  );
}
