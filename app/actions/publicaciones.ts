"use server";

import { prisma } from "../lib/prisma";
import { cookies } from "next/headers";

export async function eliminarPublicacion(idPublicacion: number) {
  const cookieStore = await cookies();
  const userId = cookieStore.get("user_id")?.value;
  
  if (!userId) return { error: "No autorizado" };

  try {
    const usuarioId = parseInt(userId, 10);
    
    // Verificar si la publicación le pertenece
    const pub = await prisma.publicacion.findUnique({
      where: { pkid_publicacion: idPublicacion },
      select: { fkidusuario_publicacion: true }
    });

    if (!pub || pub.fkidusuario_publicacion !== usuarioId) {
      return { error: "No tienes permiso para eliminar esta publicación" };
    }

    // Eliminar en transacción (para respetar restricciones de llave foránea)
    await prisma.$transaction(async (tx) => {
      // 1. Eliminar imágenes
      await tx.imagen.deleteMany({
        where: { fkidpublicacion_imagen: idPublicacion }
      });

      // 2. Eliminar tipo específico (producto, servicio, trueque, solicitud)
      await tx.producto.deleteMany({
        where: { pfkidpublicacion_producto: idPublicacion }
      });
      await tx.servicio.deleteMany({
        where: { pfkidpublicacion_servicio: idPublicacion }
      });
      await tx.trueque.deleteMany({
        where: { pfkidpublicacion_trueque: idPublicacion }
      });
      await tx.solicitud.deleteMany({
        where: { pfkidpublicacion_solicitud: idPublicacion }
      });

      // 3. Finalmente eliminar la publicación
      await tx.publicacion.delete({
        where: { pkid_publicacion: idPublicacion }
      });
    });

    return { success: true };
  } catch (error) {
    console.error("Error eliminando publicación:", error);
    return { error: "Ocurrió un error al eliminar. Intenta de nuevo." };
  }
}
