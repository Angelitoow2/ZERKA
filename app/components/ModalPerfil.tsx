"use client";

import { useState, useEffect, useRef } from "react";
import { IoCloseOutline } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { obtenerPerfil, actualizarPerfil, cerrarSesion } from "../actions/perfil";
import { useRouter } from "next/navigation";

interface ModalPerfilProps {
  abierto: boolean;
  onCerrar: () => void;
}

export default function ModalPerfil({ abierto, onCerrar }: ModalPerfilProps) {
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);

  // Formulario
  const [nombres, setNombres] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [telefonos, setTelefonos] = useState<{ id?: number; numero: string }[]>([]);
  const [correo, setCorreo] = useState("");

  // UI
  const [cargando, setCargando] = useState(false);
  const [cargandoDatos, setCargandoDatos] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exito, setExito] = useState(false);
  const [visible, setVisible] = useState(false);

  /* ── Animación de entrada ── */
  useEffect(() => {
    if (abierto) {
      requestAnimationFrame(() => setVisible(true));
      cargarDatosPerfil();
    } else {
      setVisible(false);
    }
  }, [abierto]);

  async function cargarDatosPerfil() {
    setCargandoDatos(true);
    setError(null);
    const datos = await obtenerPerfil();
    if (datos) {
      setNombres(datos.nombres);
      setApellidos(datos.apellidos);
      setCorreo(datos.correo);
      setTelefonos(datos.telefonos.length > 0 ? datos.telefonos : [{ numero: "" }]);
    } else {
      setError("No se pudo cargar la información del perfil.");
    }
    setCargandoDatos(false);
  }

  function handleCerrar() {
    setVisible(false);
    setTimeout(() => {
      setError(null);
      setExito(false);
      onCerrar();
    }, 300); // esperar animación
  }

  /* ── Guardar Cambios ── */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setExito(false);
    setCargando(true);

    const res = await actualizarPerfil({ nombres, apellidos, telefonos });

    setCargando(false);

    if (res.error) {
      setError(res.error);
      panelRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setExito(true);
      router.refresh(); // Refresca los datos del servidor para que otras partes de la app (ej: dashboard) se actualicen
      setTimeout(() => setExito(false), 3000); // Ocultar mensaje después de 3s
    }
  }

  /* ── Cerrar Sesión ── */
  async function handleLogout() {
    setCargando(true);
    await cerrarSesion();
    handleCerrar();
    router.push("/"); // Redirige al login
  }

  if (!abierto) return null;

  /* ────────────────── estilos ────────────────── */
  const inputClass =
    "w-full border border-gray-300 rounded-xl px-4 py-3 text-sm bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent transition-all duration-200 placeholder:text-gray-400 disabled:bg-gray-100 disabled:text-gray-500";
  const labelClass = "block text-sm font-semibold text-green-900 mb-1.5";

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300
        ${visible ? "bg-black/50 backdrop-blur-sm" : "bg-transparent backdrop-blur-0 pointer-events-none"}`}
      onClick={handleCerrar}
    >
      {/* ────── Panel central ────── */}
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-sm max-h-[90vh] overflow-y-auto
          bg-gradient-to-b from-white via-white to-green-50/30
          rounded-3xl shadow-2xl border border-green-100
          transition-all duration-300 ease-out flex flex-col
          ${visible
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-8"
          }`}
        style={{ scrollbarWidth: "thin", scrollbarColor: "#86efac transparent" }}
      >
        {/* ── Header del modal ── */}
        <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-green-100 px-6 py-4 rounded-t-3xl flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FaUserCircle className="text-3xl text-green-700" />
            <div>
              <h2 className="text-lg font-bold text-green-900 leading-tight">Mi Perfil</h2>
              <p className="text-[10px] text-gray-500 font-medium">Gestión de cuenta</p>
            </div>
          </div>
          <button
            onClick={handleCerrar}
            className="p-2 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all duration-200 active:scale-90"
            aria-label="Cerrar"
          >
            <IoCloseOutline className="text-2xl" />
          </button>
        </div>

        {/* ── Contenido / Formulario ── */}
        <div className="px-6 py-5 flex-1 flex flex-col">
          {cargandoDatos ? (
            <div className="flex flex-col items-center justify-center py-10 space-y-3">
              <svg className="animate-spin h-8 w-8 text-green-700" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span className="text-sm font-semibold text-green-800">Cargando tus datos...</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 flex-1">
              {/* Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm animate-[shake_0.3s_ease-in-out]">
                  ⚠️ {error}
                </div>
              )}

              {/* Éxito */}
              {exito && (
                <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm text-center font-semibold">
                  ✅ ¡Datos guardados exitosamente!
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                {/* ── Nombres ── */}
                <div>
                  <label className={labelClass}>Nombres *</label>
                  <input
                    value={nombres}
                    onChange={(e) => setNombres(e.target.value)}
                    required
                    maxLength={30}
                    className={inputClass}
                  />
                </div>

                {/* ── Apellidos ── */}
                <div>
                  <label className={labelClass}>Apellidos *</label>
                  <input
                    value={apellidos}
                    onChange={(e) => setApellidos(e.target.value)}
                    required
                    maxLength={40}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* ── Teléfonos ── */}
              <div>
                <label className={labelClass}>Teléfonos</label>
                <div className="space-y-2">
                  {telefonos.map((tel, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="tel"
                        value={tel.numero}
                        onChange={(e) => {
                          const newTelefonos = [...telefonos];
                          newTelefonos[index].numero = e.target.value;
                          setTelefonos(newTelefonos);
                        }}
                        placeholder="Número de teléfono"
                        maxLength={20}
                        className={inputClass}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const newTelefonos = telefonos.filter((_, i) => i !== index);
                          setTelefonos(newTelefonos);
                        }}
                        className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors"
                        title="Eliminar teléfono"
                      >
                        <IoCloseOutline className="text-xl" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => setTelefonos([...telefonos, { numero: "" }])}
                    className="text-sm font-semibold text-green-700 hover:text-green-800 flex items-center gap-1 transition-colors"
                  >
                    <span>+ Agregar otro teléfono</span>
                  </button>
                </div>
              </div>

              {/* ── Correo (Solo lectura) ── */}
              <div>
                <label className={labelClass}>Correo electrónico</label>
                <input
                  type="email"
                  value={correo}
                  disabled
                  className={inputClass}
                />
                <p className="text-[10px] text-gray-400 mt-1">El correo no puede modificarse por seguridad.</p>
              </div>

              {/* ── Botón guardar ── */}
              <button
                type="submit"
                disabled={cargando}
                className={`w-full mt-4 py-3 rounded-2xl font-bold text-white text-sm tracking-wide
                  transition-all duration-300 active:scale-[0.98]
                  ${cargando
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-700 hover:bg-green-600 shadow-md shadow-green-900/20"
                  }`}
              >
                {cargando ? "Guardando..." : "Guardar Cambios"}
              </button>

              {/* Divisor */}
              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-green-50/50 px-2 text-gray-400">Sesión</span>
                </div>
              </div>

              {/* ── Botón Cerrar sesión ── */}
              <button
                type="button"
                onClick={handleLogout}
                disabled={cargando}
                className="w-full py-3 rounded-2xl font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 text-sm tracking-wide flex justify-center items-center gap-2 transition-all duration-200 active:scale-[0.98]"
              >
                <FiLogOut className="text-lg" />
                Cerrar Sesión
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
