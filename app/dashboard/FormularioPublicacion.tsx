"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const CATEGORIAS = [
    "Ropa y accesorios",
    "Comida y bebidas",
    "Electrónica",
    "Hogar y muebles",
    "Servicios",
    "Artesanías",
    "Otros",
];

export default function formularioPublicacion() {
    const router = useRouter();
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [form, setForm] = useState({
        titulo: "",
        descripcion: "",
        precio: "",
        categoria: "",
        ubicacion: "",
        imagen: "",
        contacto: "",
    });

    function handleChange(
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setCargando(true);

        try {
            const res = await fetch("/api/publicaciones", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Error al publicar");
            }

            router.push("/publicaciones");
            router.refresh();
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Error inesperado");
        } finally {
            setCargando(false);
        }
    }

    const inputClass =
        "w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition";

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
                    {error}
                </div>
            )}

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Título *
                </label>
                <input
                    name="titulo"
                    value={form.titulo}
                    onChange={handleChange}
                    required
                    placeholder="¿Qué vendes o ofreces?"
                    className={inputClass}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Descripción *
                </label>
                <textarea
                    name="descripcion"
                    value={form.descripcion}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Describe tu producto o servicio con detalle..."
                    className={inputClass}
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Precio (COP) *
                    </label>
                    <input
                        name="precio"
                        type="number"
                        min="0"
                        step="100"
                        value={form.precio}
                        onChange={handleChange}
                        required
                        placeholder="0"
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Categoría *
                    </label>
                    <select
                        name="categoria"
                        value={form.categoria}
                        onChange={handleChange}
                        required
                        className={inputClass}
                    >
                        <option value="">Seleccionar...</option>
                        {CATEGORIAS.map((c) => (
                            <option key={c} value={c}>
                                {c}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ubicación *
                </label>
                <input
                    name="ubicacion"
                    value={form.ubicacion}
                    onChange={handleChange}
                    required
                    placeholder="Barrio, ciudad o dirección"
                    className={inputClass}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    URL de imagen (opcional)
                </label>
                <input
                    name="imagen"
                    type="url"
                    value={form.imagen}
                    onChange={handleChange}
                    placeholder="https://..."
                    className={inputClass}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contacto *
                </label>
                <input
                    name="contacto"
                    value={form.contacto}
                    onChange={handleChange}
                    required
                    placeholder="WhatsApp, teléfono o correo"
                    className={inputClass}
                />
            </div>

            <button
                type="submit"
                disabled={cargando}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-semibold py-3 rounded-lg transition text-sm"
            >
                {cargando ? "Publicando..." : "Publicar anuncio"}
            </button>
        </form>
    );
}