import { cookies } from "next/headers";
import { prisma } from "../lib/prisma";
import DashboardContent from "./DashboardContent";

const Dashboard = async () => {
  const cookieStore = await cookies();
  const userIdCookie = cookieStore.get("user_id")?.value;
  const currentUserId = userIdCookie ? parseInt(userIdCookie, 10) : null;

  // Obtener las publicaciones desde la base de datos
  const publicacionesRaw = await prisma.publicacion.findMany({
    include: {
      usuario: {
        include: {
          telefono: true,
          calificacion_calificacion_fkidusuariocalificado_calificacionTousuario: true,
        },
      },
      imagen: true,
      producto: true,
      servicio: true,
      trueque: true,
      solicitud: true,
      barrio: {
        include: {
          ciudad: true,
        },
      },
      categoria: true,
      visibilidadcontacto: true,
    },
    orderBy: {
      fecha_publicacion: "desc",
    },
  });

  const categoriasRaw = await prisma.categoria.findMany({
    orderBy: { nombre_categoria: "asc" }
  });

  // Mapear los datos para que sean seguros de enviar al cliente (Serializar Decimal)
  const productosDb = publicacionesRaw.map((pub) => {
    // Usamos la primera imagen si existe, o un placeholder
    const imageUrl =
      pub.imagen.length > 0
        ? pub.imagen[0].url_imagen
        : `https://picsum.photos/seed/${pub.pkid_publicacion}/400/300`;

    return {
      id: pub.pkid_publicacion,
      usuarioId: pub.usuario.pkid_usuario,
      telephone:
        pub.fkidvisibilidadcontacto_publicacion === 1
          ? pub.usuario.telefono.length > 0
            ? pub.usuario.telefono
              .map((t) => t.numero_telefono)
              .join(", ")
            : "No disponible"
          : "Contacto privado",
      title: pub.titulo_publicacion,
      // Determinar tipo y precio
      type: pub.producto ? "Producto" : pub.servicio ? "Servicio" : pub.trueque ? "Trueque" : pub.solicitud ? "Solicitud" : "Otro",
      price: pub.producto ? Number(pub.producto.precio_producto) : pub.servicio ? Number(pub.servicio.precio_servicio) : 0,
      rating:
        pub.usuario
          .calificacion_calificacion_fkidusuariocalificado_calificacionTousuario
          .length > 0
          ? (
            pub.usuario
              .calificacion_calificacion_fkidusuariocalificado_calificacionTousuario
              .reduce(
                (acc, cal) => acc + cal.puntuacion_calificacion,
                0
              ) /
            pub.usuario
              .calificacion_calificacion_fkidusuariocalificado_calificacionTousuario
              .length
          ).toFixed(1)
          : "0",
      reviews: pub.usuario.calificacion_calificacion_fkidusuariocalificado_calificacionTousuario
        .length,
      location: `${pub.barrio.nombre_barrio}, ${pub.barrio.ciudad.nombre_ciudad}`,
      category: pub.categoria.nombre_categoria,
      imageUrl: imageUrl,
      isEco: false, // Puedes adaptar este campo según la DB real
    };
  });

  const categoriasDb = categoriasRaw.map((c) => ({
    id: c.pkid_categoria,
    nombre: c.nombre_categoria
  }));

  return (
    <main
      className="flex min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.1), rgba(255,255,255,0.1)), url('/fondo.png')",
      }}
    >
      <DashboardContent productosDb={productosDb} categoriasDb={categoriasDb} currentUserId={currentUserId} />
    </main>
  );
};

export default Dashboard;

