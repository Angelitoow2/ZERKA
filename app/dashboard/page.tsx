import Header from "../components/header";
import Footer from "../components/footer";
import Categories from "../components/categories";
import Logo from "../components/logo";
import Productos from "./productos";
import { prisma } from "../lib/prisma";

const Dashboard = async () => {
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
  // Mapear los datos para que sean seguros de enviar al cliente (Serializar Decimal)
  const productosDb = publicacionesRaw.map((pub) => {
    // Usamos la primera imagen si existe, o un placeholder
    const imageUrl =
      pub.imagen.length > 0
        ? pub.imagen[0].url_imagen
        : `https://picsum.photos/seed/${pub.pkid_publicacion}/400/300`;

    return {
      id: pub.pkid_publicacion,
      telephone:
        pub.fkidvisibilidadcontacto_publicacion === 1
          ? pub.usuario.telefono.length > 0
            ? pub.usuario.telefono
              .map((t) => t.numero_telefono)
              .join(", ")
            : "No disponible"
          : "Contacto privado",
      title: pub.titulo_publicacion,
      // Si es producto y tiene precio lo usamos, si no, lo marcamos como 0 o negociable
      price: pub.producto ? Number(pub.producto.precio_producto) : 0,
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

  return (
    <main
      className="flex min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.1), rgba(255,255,255,0.1)), url('/fondo.png')",
      }}
    >
      {/* ------------------------------------------------ CABECERA ------------------------------------------- */}
      <Header />

      {/* ------------------------------------------------- LOGO ---------------------------------------------- */}
      <Logo />

      {/* ------------------------------------------------ CATEGORIAS ----------------------------------------- */}
      <Categories />

      {/* ----------------------------------------------------- CONTENIDO ------------------------------------- */}
      <div className="flex-1 mt-[100px] lg:ml-6 lg:mr-10 px-4 pb-32 overflow-x-hidden">

        {/* Banner de Ejemplo (Simulando el mockup) */}
        <div className="w-full h-48 md:h-64 rounded-[20px] bg-green-800 mb-8 overflow-hidden relative shadow-md hidden sm:block">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-80"
            style={{ backgroundImage: "url('/mural.png')" }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 to-transparent flex items-center p-8 md:p-12">
            <h1 className="text-white text-3xl md:text-5xl font-black max-w-[500px] leading-tight italic tracking-wide drop-shadow-lg">
              PRODUCTOS HECHOS CON ESFUERZO, PARA TODOS <span className="text-lime-400 not-italic">💚</span>
            </h1>
          </div>
        </div>

        {/* Tarjetas de Productos */}
        <Productos initialProducts={productosDb} />
      </div>

      {/* ------------------------------------------------- FOOTER -------------------------------------------- */}
      <Footer />
    </main>
  );
};

export default Dashboard;
