"use client";

import { useState, useEffect, useRef } from "react";
import { IoCloseOutline } from "react-icons/io5";
import {
  MdOutlineShoppingBag,
  MdOutlineMiscellaneousServices,
  MdOutlineSwapHoriz,
} from "react-icons/md";
import { FiCamera } from "react-icons/fi";
import { obtenerCatalogos } from "../actions/catalogos";
import { crearPublicacion } from "../actions/publicar";
import { useRouter } from "next/navigation";

/* ────────────────────────── tipos ────────────────────────── */
type TipoPublicacion = "Producto" | "Servicio" | "Trueque";

interface Catalogo {
  id: number;
  nombre: string;
}
interface CiudadCatalogo {
  id: number;
  nombre: string;
  barrios: Catalogo[];
}
interface VisibilidadCatalogo {
  id: number;
  tipo: string;
}
interface ModalidadCatalogo {
  id: number;
  tipo: string;
}

interface ModalPublicacionProps {
  abierto: boolean;
  onCerrar: () => void;
}

/* ────────────────────────── componente ────────────────────────── */
export default function ModalPublicacion({ abierto, onCerrar }: ModalPublicacionProps) {
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);

  // Catálogos
  const [categorias, setCategorias] = useState<Catalogo[]>([]);
  const [ciudades, setCiudades] = useState<CiudadCatalogo[]>([]);
  const [visibilidades, setVisibilidades] = useState<VisibilidadCatalogo[]>([]);
  const [modalidades, setModalidades] = useState<ModalidadCatalogo[]>([]);

  // Formulario
  const [tipo, setTipo] = useState<TipoPublicacion>("Producto");
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoriaId, setCategoriaId] = useState<number>(0);
  const [ciudadId, setCiudadId] = useState<number>(0);
  const [barrioId, setBarrioId] = useState<number>(0);
  const [visibilidadId, setVisibilidadId] = useState<number>(0);
  const [imagenUrl, setImagenUrl] = useState("");
  // Producto
  const [precioProducto, setPrecioProducto] = useState("");
  // Servicio
  const [precioServicio, setPrecioServicio] = useState("");
  const [experiencia, setExperiencia] = useState("");
  const [modalidadId, setModalidadId] = useState<number>(0);
  // Trueque
  const [objetoDeseado, setObjetoDeseado] = useState("");

  // UI
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exito, setExito] = useState(false);
  const [visible, setVisible] = useState(false);

  /* ── Animación de entrada ── */
  useEffect(() => {
    if (abierto) {
      // Pequeño delay para que el CSS transition se active
      requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
    }
  }, [abierto]);

  /* ── Cargar catálogos al abrir ── */
  useEffect(() => {
    if (abierto && categorias.length === 0) {
      obtenerCatalogos().then((data) => {
        setCategorias(data.categorias);
        setCiudades(data.ciudades);
        setVisibilidades(data.visibilidades);
        setModalidades(data.modalidadesServicio);
        // Pre-seleccionar primera visibilidad si existe
        if (data.visibilidades.length > 0) {
          setVisibilidadId(data.visibilidades[0].id);
        }
      });
    }
  }, [abierto, categorias.length]);

  /* ── Barrios filtrados por ciudad ── */
  const barriosFiltrados =
    ciudades.find((c) => c.id === ciudadId)?.barrios ?? [];

  /* ── Reset al cerrar ── */
  function resetForm() {
    setTipo("Producto");
    setTitulo("");
    setDescripcion("");
    setCategoriaId(0);
    setCiudadId(0);
    setBarrioId(0);
    setVisibilidadId(visibilidades[0]?.id ?? 0);
    setImagenUrl("");
    setPrecioProducto("");
    setPrecioServicio("");
    setExperiencia("");
    setModalidadId(0);
    setObjetoDeseado("");
    setError(null);
    setExito(false);
  }

  function handleCerrar() {
    setVisible(false);
    setTimeout(() => {
      resetForm();
      onCerrar();
    }, 300); // esperar animación de salida
  }

  /* ── Submit ── */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setCargando(true);

    const res = await crearPublicacion({
      tipo,
      titulo,
      descripcion,
      categoriaId,
      barrioId,
      visibilidadContactoId: visibilidadId,
      precioProducto: tipo === "Producto" ? parseFloat(precioProducto) : undefined,
      precioServicio: tipo === "Servicio" ? parseInt(precioServicio, 10) : undefined,
      experienciaServicio: tipo === "Servicio" ? experiencia : undefined,
      modalidadServicioId: tipo === "Servicio" ? modalidadId : undefined,
      objetoDeseado: tipo === "Trueque" ? objetoDeseado : undefined,
      imagenUrl: imagenUrl || undefined,
    });

    setCargando(false);

    if (res.error) {
      setError(res.error);
      // Scroll al tope del panel para mostrar el error
      panelRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setExito(true);
      setTimeout(() => {
        handleCerrar();
        router.refresh(); // refrescar los datos del dashboard
      }, 1500);
    }
  }

  if (!abierto) return null;

  /* ────────────────── estilos ────────────────── */
  const inputClass =
    "w-full border border-gray-300 rounded-xl px-4 py-3 text-sm bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent transition-all duration-200 placeholder:text-gray-400";
  const labelClass = "block text-sm font-semibold text-green-900 mb-1.5";
  const selectClass = `${inputClass} appearance-none cursor-pointer`;

  const tipoOpciones: { value: TipoPublicacion; label: string; icon: React.ReactNode; desc: string }[] = [
    {
      value: "Producto",
      label: "Producto",
      icon: <MdOutlineShoppingBag className="text-2xl" />,
      desc: "Vender algo",
    },
    {
      value: "Servicio",
      label: "Servicio",
      icon: <MdOutlineMiscellaneousServices className="text-2xl" />,
      desc: "Ofrecer un servicio",
    },
    {
      value: "Trueque",
      label: "Trueque",
      icon: <MdOutlineSwapHoriz className="text-2xl" />,
      desc: "Intercambiar",
    },
  ];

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
        className={`relative w-full max-w-lg max-h-[90vh] overflow-y-auto
          bg-gradient-to-b from-white via-white to-green-50/30
          rounded-3xl shadow-2xl border border-green-100
          transition-all duration-300 ease-out
          ${visible
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-8"
          }`}
        style={{ scrollbarWidth: "thin", scrollbarColor: "#86efac transparent" }}
      >
        {/* ── Header del modal ── */}
        <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-green-100 px-6 py-4 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-green-900">Nueva Publicación</h2>
              <p className="text-xs text-gray-500 mt-0.5">Comparte con tu comunidad 💚</p>
            </div>
            <button
              onClick={handleCerrar}
              className="p-2 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all duration-200 active:scale-90"
              aria-label="Cerrar"
            >
              <IoCloseOutline className="text-2xl" />
            </button>
          </div>
        </div>

        {/* ── Contenido / Formulario ── */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm animate-[shake_0.3s_ease-in-out]">
              ⚠️ {error}
            </div>
          )}

          {/* Éxito */}
          {exito && (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm text-center font-semibold">
              ✅ ¡Publicación creada exitosamente!
            </div>
          )}

          {/* ── Selector de Tipo ── */}
          <div>
            <label className={labelClass}>¿Qué quieres publicar?</label>
            <div className="grid grid-cols-3 gap-3">
              {tipoOpciones.map((op) => (
                <button
                  key={op.value}
                  type="button"
                  onClick={() => setTipo(op.value)}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border-2 transition-all duration-200
                    ${tipo === op.value
                      ? "border-lime-500 bg-lime-50 text-green-800 shadow-md shadow-lime-200/50 scale-[1.02]"
                      : "border-gray-200 bg-white text-gray-500 hover:border-lime-300 hover:bg-lime-50/50"
                    }`}
                >
                  {op.icon}
                  <span className="text-xs font-bold">{op.label}</span>
                  <span className="text-[10px] text-gray-400 leading-tight">{op.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* ── Título ── */}
          <div>
            <label className={labelClass}>Título *</label>
            <input
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
              maxLength={70}
              placeholder="¿Qué vendes u ofreces?"
              className={inputClass}
            />
            <p className="text-[11px] text-gray-400 mt-1 text-right">{titulo.length}/70</p>
          </div>

          {/* ── Descripción ── */}
          <div>
            <label className={labelClass}>Descripción *</label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              required
              rows={3}
              placeholder="Describe tu producto o servicio con detalle..."
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* ── Categoría ── */}
          <div>
            <label className={labelClass}>Categoría *</label>
            <select
              value={categoriaId}
              onChange={(e) => setCategoriaId(Number(e.target.value))}
              required
              className={selectClass}
            >
              <option value={0} disabled>
                Seleccionar categoría...
              </option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* ── Ciudad y Barrio ── */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Ciudad *</label>
              <select
                value={ciudadId}
                onChange={(e) => {
                  setCiudadId(Number(e.target.value));
                  setBarrioId(0); // reset barrio
                }}
                required
                className={selectClass}
              >
                <option value={0} disabled>
                  Ciudad...
                </option>
                {ciudades.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Barrio *</label>
              <select
                value={barrioId}
                onChange={(e) => setBarrioId(Number(e.target.value))}
                required
                disabled={ciudadId === 0}
                className={`${selectClass} ${ciudadId === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <option value={0} disabled>
                  Barrio...
                </option>
                {barriosFiltrados.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.nombre}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* ── Campos específicos por tipo ── */}

          {/* PRODUCTO */}
          {tipo === "Producto" && (
            <div className="p-4 bg-orange-50/50 rounded-2xl border border-orange-100 space-y-3">
              <p className="text-xs font-bold text-orange-700 uppercase tracking-wide flex items-center gap-1">
                <MdOutlineShoppingBag /> Datos del producto
              </p>
              <div>
                <label className={labelClass}>Precio (COP) *</label>
                <input
                  type="number"
                  min="0"
                  step="100"
                  value={precioProducto}
                  onChange={(e) => setPrecioProducto(e.target.value)}
                  required
                  placeholder="0"
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* SERVICIO */}
          {tipo === "Servicio" && (
            <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 space-y-3">
              <p className="text-xs font-bold text-blue-700 uppercase tracking-wide flex items-center gap-1">
                <MdOutlineMiscellaneousServices /> Datos del servicio
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Precio (COP) *</label>
                  <input
                    type="number"
                    min="0"
                    value={precioServicio}
                    onChange={(e) => setPrecioServicio(e.target.value)}
                    required
                    placeholder="0"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Modalidad *</label>
                  <select
                    value={modalidadId}
                    onChange={(e) => setModalidadId(Number(e.target.value))}
                    required
                    className={selectClass}
                  >
                    <option value={0} disabled>
                      Seleccionar...
                    </option>
                    {modalidades.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.tipo}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>Experiencia *</label>
                <input
                  value={experiencia}
                  onChange={(e) => setExperiencia(e.target.value)}
                  required
                  maxLength={30}
                  placeholder="Ej: 3 años, Principiante..."
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* TRUEQUE */}
          {tipo === "Trueque" && (
            <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100 space-y-3">
              <p className="text-xs font-bold text-purple-700 uppercase tracking-wide flex items-center gap-1">
                <MdOutlineSwapHoriz /> Datos del trueque
              </p>
              <div>
                <label className={labelClass}>¿Qué deseas a cambio? *</label>
                <input
                  value={objetoDeseado}
                  onChange={(e) => setObjetoDeseado(e.target.value)}
                  required
                  maxLength={50}
                  placeholder="Ej: Celular en buen estado, ropa talla M..."
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* ── Imagen ── */}
          <div>
            <label className={labelClass}>
              <FiCamera className="inline mr-1" />
              URL de imagen (opcional)
            </label>
            <input
              type="url"
              value={imagenUrl}
              onChange={(e) => setImagenUrl(e.target.value)}
              placeholder="https://..."
              className={inputClass}
            />
          </div>

          {/* ── Visibilidad de contacto ── */}
          <div>
            <label className={labelClass}>Visibilidad de contacto *</label>
            <select
              value={visibilidadId}
              onChange={(e) => setVisibilidadId(Number(e.target.value))}
              required
              className={selectClass}
            >
              <option value={0} disabled>
                Seleccionar...
              </option>
              {visibilidades.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.tipo}
                </option>
              ))}
            </select>
          </div>

          {/* ── Botón publicar ── */}
          <button
            type="submit"
            disabled={cargando || exito}
            className={`w-full py-3.5 rounded-2xl font-bold text-white text-sm tracking-wide
              transition-all duration-300 active:scale-[0.98]
              ${cargando || exito
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-green-800 to-lime-600 hover:from-green-700 hover:to-lime-500 shadow-lg shadow-green-900/20 hover:shadow-xl hover:shadow-green-900/30"
              }`}
          >
            {cargando ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Publicando...
              </span>
            ) : exito ? (
              "✅ ¡Publicado!"
            ) : (
              "Publicar anuncio"
            )}
          </button>

          {/* Espacio inferior para no quedar cortado */}
          <div className="h-2" />
        </form>
      </div>
    </div>
  );
}
