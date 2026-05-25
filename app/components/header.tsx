"use client";
import { useState, useRef } from "react";
import { IoSearchOutline, IoCloseOutline } from "react-icons/io5";
import { IoMdNotificationsOutline } from "react-icons/io";
import { FaStar } from "react-icons/fa";

const Header = ({ 
  query = "", 
  setQuery = (q: string) => {},
  onOpenPerfil
}: { 
  query?: string; 
  setQuery?: (q: string) => void;
  onOpenPerfil?: () => void;
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    console.log("Buscando:", query); // Aquí irá la lógica de búsqueda real
  };

  const handleClear = () => {
    setQuery("");
    inputRef.current?.focus(); // devuelve el foco al input al limpiar
  };

  return (
    <header
      className="fixed top-0 left-0 w-full z-50
      px-4 py-3 flex justify-center items-center"
    >
      <form
        onSubmit={handleSearch}
        className="flex items-center w-full max-w-xl bg-white rounded-2xl
        border border-slate-400 px-4 py-2 focus-within:ring-2 focus-within:ring-lime-400 transition-all"
      >
        <input
          ref={inputRef}
          type="text" /* text en vez de search — elimina la X nativa del browser */
          name="buscar"
          autoComplete="off"
          id="buscar"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar productos, servicios, trueques..."
          className="flex-1 bg-transparent text-black placeholder-gray-500 outline-none text-sm sm:text-base"
        />

        {/* X personalizada — solo aparece cuando hay texto */}
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="ml-1 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
            aria-label="Limpiar búsqueda"
          >
            <IoCloseOutline className="h-5 w-5" />
          </button>
        )}

        {/* Lupa — botón de búsqueda */}
        <button
          type="submit"
          className="ml-2 text-gray-500 hover:text-green-700 transition-colors cursor-pointer"
          aria-label="Buscar"
        >
          <IoSearchOutline className="h-5 w-5" />
        </button>
      </form>
      {/* Icono de notificaciones a la derecha */}
      <button
        className="ml-3 text-gray-500 hover:text-lime-600 transition-colors cursor-pointer"
        aria-label="Notificaciones"
      >
        <IoMdNotificationsOutline className="h-6 w-6" />
        {/* Opcional: indicador de notificaciones no leídas */}
        {/*
        <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-4 h-4 flex items-center justify-center">
          3
        </span>
        */}
      </button>
      {/* Estrellas para reputación (ejemplo) */}
      <button
        className="ml-3 text-yellow-400 hover:text-yellow-700 transition-colors cursor-pointer"
        aria-label="Reputación"
      >
        <FaStar className="h-6 w-6" />
      </button>

      {/* Botón de perfil */}
      <button
        onClick={onOpenPerfil}
        className="flex items-end text-gray-500 hover:text-lime-600 transition-colors cursor-pointer"
        aria-label="Perfil"
      >
        {/*
        <img
          src="/avatar.png"
          alt="Perfil"
          className="h-8 w-8 rounded-full object-cover"
        />
        */}
        <div className="h-8 w-8 rounded-full bg-green-800 flex items-center justify-center">
          <span className="text-lime-200 font-medium text-sm">A</span>
        </div>
      </button>
    </header>
  );
};

export default Header;
