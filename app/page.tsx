"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { bebas } from "./ui/fonts";
import { BsEyeFill } from "react-icons/bs";
import { BsEyeSlashFill } from "react-icons/bs";
import { loginUser, registerUser } from "./actions/auth";

const Login = () => {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [ciudad, setCiudad] = useState("");
  const [barrio, setBarrio] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (formData: FormData) => {
    setMessage({ text: "", type: "" });
    setLoading(true);
    
    if (activeTab === "login") {
      const res = await loginUser(formData);
      if (res.error) {
        setMessage({ text: res.error, type: "error" });
        setLoading(false);
      } else {
        router.push("/dashboard");
      }
    } else {
      const res = await registerUser(formData);
      if (res.error) {
        setMessage({ text: res.error, type: "error" });
        setLoading(false);
      } else {
        router.push("/dashboard");
      }
    }
  };

  return (
    /* ----------------------------------------IMAGEN DE FONDO--------------------------------------------------*/
    <div
      className="flex flex-col items-center justify-center
      w-screen min-h-screen bg-cover bg-center bg-no-repeat
      px-4 py-8 gap-6"
      style={{ backgroundImage: "url('/fondoLogin.png')" }}
    >
      {/* ---------------------------------MURAL DE COMERCIO NFORMAL---------------------------------------------*/}
      <div
        className="hidden lg:block absolute left-[3.5vw]
        h-[50vh] w-[28vw] max-w-[600px]
        mask-x-from-93% mask-y-from-93%
        bg-cover bg-center opacity-80"
        style={{ backgroundImage: "url('/mural.png')" }}
      ></div>

      {/* ---------------------------------------------FORMULARIO--------------------------------------------*/}
      <form
        action={handleSubmit}
        className={`relative bg-white/90 px-4 sm:px-8 py-6 sm:py-10 
        shadow-xl w-full max-w-md flex flex-col ${activeTab === "register" ? "gap-2" : "gap-5"} items-center
        border-2 border-green-900 rounded-[30px]`}
      >
        {/* Tabs con píldora deslizante */}
        <div className="relative flex flex-row border-2 border-green-900 bg-lime-500 rounded-full w-full overflow-hidden">
          {/* Píldora animada */}
          <div
            className={`absolute inset-y-0 w-1/2 bg-green-900 rounded-full
              transition-transform duration-300 ease-in-out 
              ${activeTab === "register" ? "translate-x-full" : "translate-x-0"}`}
          />
          <button
            type="button"
            onClick={() => {
              setActiveTab("login");
              setMessage({ text: "", type: "" });
            }}
            className={`relative z-10 flex-1 font-bold py-3 px-2 rounded-full text-sm sm:text-base
              transition-colors duration-300 cursor-pointer hover:text-white
              ${activeTab === "login" ? "text-white" : "text-green-900"}`}
          >
            Iniciar Sesión
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("register");
              setPassword("");
              setEmail("");
              setShowPassword(false);
              setMessage({ text: "", type: "" });
            }}
            className={`relative z-10 flex-1 font-bold py-3 px-2 rounded-full text-sm sm:text-base
              transition-colors duration-300 cursor-pointer hover:text-white
              ${activeTab === "register" ? "text-white" : "text-green-900"}`}
          >
            Registrarse
          </button>
        </div>

        {/* --------------------------------------TITULO-----------------------------------------------------*/}
        <h1
          className={`${bebas.className}  text-2xl lg:text-3xl font-bold text-center text-green-700 mt-6 mb-2`}
        >
          {activeTab === "login"
            ? "¡BIENVENIDO A ZERKA!"
            : "¡CREA TU CUENTA EN ZERKA!"}
        </h1>

        {message.text && (
          <div
            className={`w-full p-3 rounded-lg text-sm text-center mb-2 font-semibold ${message.type === "success" ? "bg-green-100 text-green-800 border border-green-300" : "bg-red-100 text-red-800 border border-red-300"}`}
          >
            {message.text}
          </div>
        )}

        {/* -----------------------------------------INPUTS--------------------------------------------------*/}

        {/*------------------------NOMBRES-------------------- */}
        {activeTab === "register" && (
          <label
            htmlFor="nombres"
            className="w-full font-semibold text-green-900"
          >
            Nombres:
          </label>
        )}

        {activeTab === "register" && (
          <input
            id="nombres"
            name="nombres"
            type="text"
            required={activeTab === "register"}
            placeholder="Ingresa tus nombres"
            className="w-full p-2 sm:p-3 border rounded-[10px] text-sm sm:text-base"
          />
        )}

        {/*------------------------APELLIDOS-------------------- */}
        {activeTab === "register" && (
          <label
            htmlFor="apellidos"
            className="w-full font-semibold text-green-900"
          >
            Apellidos:
          </label>
        )}

        {activeTab === "register" && (
          <input
            id="apellidos"
            name="apellidos"
            type="text"
            required={activeTab === "register"}
            placeholder="Ingresa tus apellidos"
            className="w-full p-2 sm:p-3 border rounded-[10px] text-sm sm:text-base"
          />
        )}

        {/*------------------------TELEFONO-------------------- */}
        {activeTab === "register" && (
          <label
            htmlFor="telefono"
            className="w-full font-semibold text-green-900"
          >
            Teléfono:
          </label>
        )}

        {activeTab === "register" && (
          <input
            id="telefono"
            name="telefono"
            type="tel"
            required={activeTab === "register"}
            placeholder="Ingresa tu teléfono"
            className="w-full p-2 sm:p-3 border rounded-[10px] text-sm sm:text-base"
          />
        )}

        {/*------------------------FECHA-------------------- */}
        {activeTab === "register" && (
          <label
            htmlFor="fecha"
            className="w-full font-semibold text-green-900"
          >
            Fecha de nacimiento:
          </label>
        )}

        {activeTab === "register" && (
          <input
            id="fecha"
            name="fecha"
            type="text"
            required={activeTab === "register"}
            placeholder="Selecciona tu fecha de nacimiento"
            onFocus={(e) => (e.currentTarget.type = "date")}
            onBlur={(e) => {
              if (!e.currentTarget.value) e.currentTarget.type = "text";
            }}
            className="w-full p-2 sm:p-3 border border-black rounded-[10px] text-sm sm:text-base"
          />
        )}

        {/*------------------------CIUDAD-------------------- */}
        {activeTab === "register" && (
          <label
            htmlFor="ciudad"
            className="w-full font-semibold text-green-900"
          >
            Ciudad:
          </label>
        )}

        {activeTab === "register" && (
          <select
            id="ciudad"
            name="ciudad"
            value={ciudad}
            required={activeTab === "register"}
            onChange={(e) => setCiudad(e.target.value)}
            className={`w-full p-2 sm:p-3 border border-black rounded-[10px] text-sm sm:text-base ${
              ciudad === "" ? "text-gray-400" : "text-black"
            }`}
          >
            <option value="" disabled>
              Seleccione su ciudad
            </option>
            <option value="Florencia" className="text-black">
              Florencia
            </option>
          </select>
        )}

        {/*------------------------BARRIO-------------------- */}
        {activeTab === "register" && (
          <label
            htmlFor="barrio"
            className="w-full font-semibold text-green-900"
          >
            Barrio:
          </label>
        )}

        {activeTab === "register" && (
          <select
            id="barrio"
            name="barrio"
            value={barrio}
            required={activeTab === "register"}
            onChange={(e) => setBarrio(e.target.value)}
            className={`w-full p-2 sm:p-3 border border-black rounded-[10px] text-sm sm:text-base ${
              barrio === "" ? "text-gray-400" : "text-black"
            }`}
          >
            <option value="" disabled>
              Seleccione su barrio
            </option>
            <option value="La Gloria" className="text-black">
              La Gloria
            </option>
          </select>
        )}

        {/*------------------------CORREO-------------------- */}
        <label htmlFor="correo" className="w-full font-semibold text-green-900">
          Correo electrónico:
        </label>

        <input
          id="correo"
          name="correo"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Ingresa tu correo electrónico"
          className="w-full p-2 sm:p-3 border rounded-[10px] text-sm sm:text-base"
        />

        {/*------------------------CONTRASEÑA-------------------- */}
        <label
          htmlFor="contraseña"
          className="w-full font-semibold text-green-900"
        >
          Contraseña:
        </label>
        <div className="relative w-full">
          <input
            id="contraseña"
            name="contrasena"
            type={showPassword ? "text" : "password"}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingresa tu contraseña"
            className="w-full p-2 sm:p-3 pr-10 border rounded-[10px] text-sm sm:text-base"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-700 hover:text-green-900 transition-colors"
          >
            {showPassword ? (
              <BsEyeSlashFill size={18} />
            ) : (
              <BsEyeFill size={18} />
            )}
          </button>
        </div>

        {/*------------------------BOTON-------------------- */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-green-900 text-white font-bold py-2 sm:py-3 rounded-full text-sm sm:text-base 
            ${activeTab === "login" ? "mt-1" : "mt-5"} ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
        >
          {loading
            ? "Procesando..."
            : activeTab === "login"
              ? "Iniciar Sesión"
              : "Registrarse"}
        </button>
      </form>

      {/* ------------------------------------------------------FOOTER--------------------------------------------------------------*/}
      <div className="sm:absolute sm:bottom-5 sm:right-5 md:fixed  bg-gray-800/90 text-white text-center p-3 sm:p-4 rounded-lg text-sm">
        <p>
          Hecho con esfuerzo,
          <br />
          Hecho local💚
        </p>
      </div>
    </div>
  );
};

export default Login;
