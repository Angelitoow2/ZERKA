import { TbGridDots } from "react-icons/tb";
import { IoFastFoodOutline } from "react-icons/io5";
import { IoShirtOutline } from "react-icons/io5";
import { IoHomeOutline } from "react-icons/io5";
import { PiHairDryerLight } from "react-icons/pi";
import { VscTools } from "react-icons/vsc";
import { HiMiniDevicePhoneMobile } from "react-icons/hi2";
import { PiDotsThreeCircleLight } from "react-icons/pi";

export interface CategoriaType {
  id: number;
  nombre: string;
}

interface CategoriesProps {
  categorias: CategoriaType[];
  selectedCategoria: string | null;
  onSelectCategoria: (nombre: string | null) => void;
}

const Categories = ({ categorias, selectedCategoria, onSelectCategoria }: CategoriesProps) => {
  
  // Mapeo simple de nombres de categoría a iconos
  const getIcon = (nombre: string) => {
    const iconClass = "text-lime-700 text-2xl lg:text-xl xl:text-2xl 2xl:text-3xl hover:cursor-pointer ml-5 group-hover:text-white transition-colors";
    
    if (nombre.toLowerCase().includes("alimento") || nombre.toLowerCase().includes("comida") || nombre.toLowerCase().includes("bebida")) {
      return <IoFastFoodOutline className={iconClass} />;
    }
    if (nombre.toLowerCase().includes("ropa") || nombre.toLowerCase().includes("accesorio") || nombre.toLowerCase().includes("vestir")) {
      return <IoShirtOutline className={iconClass} />;
    }
    if (nombre.toLowerCase().includes("hogar") || nombre.toLowerCase().includes("decoraci")) {
      return <IoHomeOutline className={iconClass} />;
    }
    if (nombre.toLowerCase().includes("belleza") || nombre.toLowerCase().includes("cuidado") || nombre.toLowerCase().includes("salud")) {
      return <PiHairDryerLight className={iconClass} />;
    }
    if (nombre.toLowerCase().includes("herramienta") || nombre.toLowerCase().includes("construcci") || nombre.toLowerCase().includes("ferreter")) {
      return <VscTools className={iconClass} />;
    }
    if (nombre.toLowerCase().includes("electr") || nombre.toLowerCase().includes("celular") || nombre.toLowerCase().includes("tecnolog")) {
      return <HiMiniDevicePhoneMobile className={iconClass} />;
    }
    
    // Icono por defecto
    return <PiDotsThreeCircleLight className={iconClass} />;
  };

  return (
    <div className="h-full z-10 hidden lg:flex flex-col lg:flex-none left-0 ml-20 mt-30 rounded-lg shadow-md md:left-0 bg-white">
      <div 
        className="flex flex-row rounded-[5px] bg-lime-700 hover:cursor-pointer transition-colors pl-5 pr-15 py-3"
        onClick={() => onSelectCategoria(null)}
      >
        <TbGridDots className="text-white text-2xl lg:text-xl xl:text-2xl 2xl:text-3xl hover:cursor-pointer" />
        <h1 className="text-white font-bold ml-4 xl:ml-5 text-base lg:text-sm xl:text-base 2xl:text-xl">
          Explora categorías
        </h1>
      </div>
      
      <div className="flex flex-col mt-4 gap-2 xl:gap-2 text-sm lg:text-sm xl:text-base 2xl:text-lg overflow-y-auto max-h-[60vh] scrollbar-hide pb-4">
        {/* Opción para limpiar filtro */}
        {selectedCategoria && (
          <div 
            className="bg-red-50 w-full h-[5vh] min-h-[5vh] max-h-[5vh] rounded-lg flex items-center hover:bg-red-100 cursor-pointer mb-2 transition-colors group"
            onClick={() => onSelectCategoria(null)}
          >
            <h2 className="ml-5 text-red-700 font-semibold text-base group-hover:text-red-800">
              ✖ Quitar filtro: {selectedCategoria}
            </h2>
          </div>
        )}

        {categorias.map((cat) => (
          <div 
            key={cat.id}
            onClick={() => onSelectCategoria(cat.nombre)}
            className={`w-full h-[5vh] min-h-[5vh] max-h-[5vh] rounded-lg flex items-center cursor-pointer transition-colors group
              ${selectedCategoria === cat.nombre ? "bg-lime-700 text-white" : "bg-white hover:bg-lime-700"}`}
          >
            {/* Si está seleccionado, forzamos icono blanco */}
            <div className={selectedCategoria === cat.nombre ? "[&>svg]:text-white" : ""}>
              {getIcon(cat.nombre)}
            </div>
            <h2 className={`ml-5 text-base transition-colors
              ${selectedCategoria === cat.nombre ? "text-white font-bold" : "text-black group-hover:text-white"}`}>
              {cat.nombre}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
