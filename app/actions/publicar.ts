"use server";

import { prisma } from "../lib/prisma";
import { cookies } from "next/headers";

interface DatosPublicacion {
  tipo: "Producto" | "Servicio" | "Trueque";
  titulo: string;
  descripcion: string;
  categoriaId: number;
  barrioId: number;
  visibilidadContactoId: number;
  // Producto
  precioProducto?: number;
  // Servicio
  precioServicio?: number;
  experienciaServicio?: string;
  modalidadServicioId?: number;
  // Trueque
  objetoDeseado?: string;
  // Imagen
  imagenUrl?: string;
}

export async function crearPublicacion(datos: DatosPublicacion) {
  try {
    // 1. Obtener usuario de las cookies
    const cookieStore = await cookies();
    const userId = cookieStore.get("user_id")?.value;

    if (!userId) {
      return { error: "Debes iniciar sesión para publicar" };
    }

    const usuarioId = parseInt(userId, 10);

    // 2. Validar campos obligatorios
    if (!datos.titulo?.trim()) {
      return { error: "El título es obligatorio" };
    }
    if (!datos.descripcion?.trim()) {
      return { error: "La descripción es obligatoria" };
    }
    if (!datos.categoriaId) {
      return { error: "La categoría es obligatoria" };
    }
    if (!datos.barrioId) {
      return { error: "El barrio es obligatorio" };
    }
    if (!datos.visibilidadContactoId) {
      return { error: "La visibilidad de contacto es obligatoria" };
    }

    // Validaciones específicas por tipo
    if (datos.tipo === "Producto" && (datos.precioProducto === undefined || datos.precioProducto < 0)) {
      return { error: "El precio del producto es obligatorio" };
    }
    if (datos.tipo === "Servicio") {
      if (datos.precioServicio === undefined || datos.precioServicio < 0) {
        return { error: "El precio del servicio es obligatorio" };
      }
      if (!datos.experienciaServicio?.trim()) {
        return { error: "La experiencia del servicio es obligatoria" };
      }
      if (!datos.modalidadServicioId) {
        return { error: "La modalidad del servicio es obligatoria" };
      }
    }
    if (datos.tipo === "Trueque" && !datos.objetoDeseado?.trim()) {
      return { error: "El objeto deseado es obligatorio para un trueque" };
    }

    // 3. Buscar el estado "Activa" por defecto (primer estado disponible)
    const estadoActivo = await prisma.estadopublicacion.findFirst({
      orderBy: { pkid_estadopublicacion: "asc" },
    });

    if (!estadoActivo) {
      return { error: "No hay estados de publicación configurados en la base de datos" };
    }

    // 4. Crear publicación + registro hijo en transacción
    const resultado = await prisma.$transaction(async (tx) => {
      const publicacion = await tx.publicacion.create({
        data: {
          fkidusuario_publicacion: usuarioId,
          fkidcategoria_publicacion: datos.categoriaId,
          fkidbarrio_publicacion: datos.barrioId,
          fkidvisibilidadcontacto_publicacion: datos.visibilidadContactoId,
          fkestadopublicacion_publicacion: estadoActivo.pkid_estadopublicacion,
          titulo_publicacion: datos.titulo.trim(),
          descripcion_publicacion: datos.descripcion.trim(),
        },
      });

      // Crear registro hijo según tipo
      if (datos.tipo === "Producto") {
        await tx.producto.create({
          data: {
            pfkidpublicacion_producto: publicacion.pkid_publicacion,
            precio_producto: datos.precioProducto!,
          },
        });
      } else if (datos.tipo === "Servicio") {
        await tx.servicio.create({
          data: {
            pfkidpublicacion_servicio: publicacion.pkid_publicacion,
            fkidmodalidadservicio_servicio: datos.modalidadServicioId!,
            precio_servicio: datos.precioServicio!,
            experiencia_servicio: datos.experienciaServicio!.trim(),
          },
        });
      } else if (datos.tipo === "Trueque") {
        await tx.trueque.create({
          data: {
            pfkidpublicacion_trueque: publicacion.pkid_publicacion,
            objetodeseado_trueque: datos.objetoDeseado!.trim(),
          },
        });
      }

      // Crear imagen si hay URL
      if (datos.imagenUrl?.trim()) {
        await tx.imagen.create({
          data: {
            fkidpublicacion_imagen: publicacion.pkid_publicacion,
            url_imagen: datos.imagenUrl.trim(),
          },
        });
      }

      return publicacion;
    });

    return { success: true, publicacionId: resultado.pkid_publicacion };
  } catch (error) {
    console.error("Error al crear publicación:", error);
    return { error: "Ocurrió un error al crear la publicación. Intenta de nuevo." };
  }
}
