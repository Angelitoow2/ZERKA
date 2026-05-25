"use client";
import { IoHomeSharp } from "react-icons/io5";
import { FaHeart } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { PiPlusCircleFill } from "react-icons/pi";
import { MdGridView } from "react-icons/md";
import { useState } from "react";

type Tab = "inicio" | "categorias" | "favoritos" | "perfil" | "publicar";

/* Botón de navegación reutilizable */
const NavBtn = ({
  tab,
  icon,
  label,
  activeTab,
  setActiveTab,
  onClick,
}: {
  tab: Tab;
  icon: React.ReactNode;
  label: string;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  onClick?: () => void;
}) => {
  const isActive = activeTab === tab;
  return (
    <button
      onClick={() => {
        if (onClick) {
          onClick();
        } else {
          setActiveTab(tab);
        }
      }}
      className={`flex-1 flex flex-col items-center
        active:scale-95 transition-all gap-0.5 
        ${isActive ? "text-lime-600 font-semibold" : "text-gray-500 hover:text-lime-600"}`}
    >
      {/* Icono + label: columna en mobile, fila en lg */}
      <div className="flex flex-col lg:flex-row items-center lg:gap-2">
        {icon}
        <span className="text-[10px] lg:text-xl">{label}</span>
      </div>
      {/* Indicador verde — siempre debajo */}
      <span
        className={`h-1 w-full lg:w-48 rounded-full transition-all duration-300
          ${isActive ? "bg-lime-600" : "bg-transparent"}`}
      />
    </button>
  );
};

interface FooterProps {
  onPublicar?: () => void;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const Footer = ({ onPublicar, activeTab, setActiveTab }: FooterProps) => {

  return (
    <footer
      className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-lg
      lg:left-1/2 lg:-translate-x-1/2 lg:w-[90%] lg:bottom-3 lg:rounded-2xl lg:border"
    >
      {/* ---- Botón central flotante ---- */}
      <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-10">
        <button
          onClick={onPublicar}
          className="rounded-full shadow-xl active:scale-95 transition-all duration-200
            bg-green-900 hover:bg-lime-600"
        >
          <PiPlusCircleFill className="h-14 w-14 text-white" />
        </button>
      </div>

      {/* ---- Barra de iconos ---- */}
      <div className="flex items-center justify-around px-2 py-2">
        <NavBtn
          tab="inicio"
          icon={<IoHomeSharp className="h-6 w-6" />}
          label="Inicio"
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <NavBtn
          tab="categorias"
          icon={<MdGridView className="h-6 w-6" />}
          label="Categorías"
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* Espacio para el botón flotante central */}
        <div className="flex-1" />
        <NavBtn
          tab="favoritos"
          icon={<FaHeart className="h-6 w-6" />}
          label="Favoritos"
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <NavBtn
          tab="perfil"
          icon={<FaUser className="h-6 w-6" />}
          label="Perfil"
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </div>
    </footer>
  );
};

export default Footer;
