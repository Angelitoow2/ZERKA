import { TbGridDots } from "react-icons/tb";
import { IoFastFoodOutline } from "react-icons/io5";
import { IoShirtOutline } from "react-icons/io5";
import { IoHomeOutline } from "react-icons/io5";
import { PiHairDryerLight } from "react-icons/pi";
import { VscTools } from "react-icons/vsc";
import { HiMiniDevicePhoneMobile } from "react-icons/hi2";
import { PiDotsThreeCircleLight } from "react-icons/pi";

const Categories = () => {
  return (
    <div className="h-full z-10 hidden lg:flex flex-col lg:flex-none left-0 ml-20 mt-30 rounded-lg shadow-md md:left-0 bg-white">
      <div className="flex flex-row rounded-[5px] bg-lime-700 hover:cursor-pointer transition-colors pl-5 pr-15 py-3">
        <TbGridDots className="text-white text-2xl lg:text-xl xl:text-2xl 2xl:text-3xl hover:cursor-pointer" />
        <h1 className="text-white font-bold ml-4 xl:ml-5 text-base lg:text-sm xl:text-base 2xl:text-xl">
          Explora categorías
        </h1>
      </div>
      <div className="flex flex-col mt-4 gap-2 xl:gap-2 text-sm lg:text-sm xl:text-base 2xl:text-lg">
        <div className="bg-white w-full h-[5vh] min-h-[5vh] max-h-[5vh] rounded-lg flex items-center hover:hover:bg-lime-700">
          <IoFastFoodOutline className="text-lime-700 text-2xl lg:text-xl xl:text-2xl 2xl:text-3xl hover:cursor-pointer ml-5" />
          <h2 className="ml-5 text-black text-base hover:cursor-pointer hover:text-white">
            Alimentos y Bebidas
          </h2>
        </div>
        <div className="bg-white w-full h-[5vh] min-h-[5vh] max-h-[5vh] rounded-lg flex items-center hover:hover:bg-lime-700">
          <IoShirtOutline className="text-lime-700 text-2xl lg:text-xl xl:text-2xl 2xl:text-3xl hover:cursor-pointer ml-5" />
          <h2 className="ml-5 text-black text-base hover:cursor-pointer hover:text-white">
            Ropa y Accesorios
          </h2>
        </div>
        <div className="bg-white w-full h-[5vh] min-h-[5vh] max-h-[5vh] rounded-lg flex items-center hover:hover:bg-lime-700">
          <IoHomeOutline className="text-lime-700 text-2xl lg:text-xl xl:text-2xl 2xl:text-3xl hover:cursor-pointer ml-5" />
          <h2 className="ml-5 text-black text-base hover:cursor-pointer hover:text-white">
            Hogar y Decoración
          </h2>
        </div>
        <div className="bg-white w-full h-[5vh] min-h-[5vh] max-h-[5vh] rounded-lg flex items-center hover:hover:bg-lime-700">
          <PiHairDryerLight className="text-lime-700 text-2xl lg:text-xl xl:text-2xl 2xl:text-3xl hover:cursor-pointer ml-5" />
          <h2 className="ml-5 text-black text-base hover:cursor-pointer hover:text-white">
            Belleza y Cuidado
          </h2>
        </div>
        <div className="bg-white w-full h-[5vh] min-h-[5vh] max-h-[5vh] rounded-lg flex items-center hover:hover:bg-lime-700">
          <VscTools className="text-lime-700 text-2xl lg:text-xl xl:text-2xl 2xl:text-3xl hover:cursor-pointer ml-5" />
          <h2 className="ml-5 text-black text-base hover:cursor-pointer hover:text-white">
            Herramientas
          </h2>
        </div>
        <div className="bg-white w-full h-[5vh] min-h-[5vh] max-h-[5vh] rounded-lg flex items-center hover:hover:bg-lime-700">
          <HiMiniDevicePhoneMobile className="text-lime-700 text-2xl lg:text-xl xl:text-2xl 2xl:text-3xl hover:cursor-pointer ml-5" />
          <h2 className="ml-5 text-black text-base hover:cursor-pointer hover:text-white">
            Electrónicos
          </h2>
        </div>
        <div className="bg-white w-full h-[5vh] min-h-[5vh] max-h-[5vh] rounded-lg flex items-center hover:hover:bg-lime-700 mb-2">
          <PiDotsThreeCircleLight className="text-lime-700 text-2xl lg:text-xl xl:text-2xl 2xl:text-3xl hover:cursor-pointer ml-5" />
          <h2 className="ml-5 text-black text-base hover:cursor-pointer hover:text-white">
            Más categorías
          </h2>
        </div>
      </div>
    </div>
  );
};

export default Categories;
