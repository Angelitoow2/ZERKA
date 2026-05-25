"use server";

import { prisma } from "../lib/prisma";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginUser(formData: FormData) {
  const correo = formData.get("correo") as string;
  const contrasena = formData.get("contrasena") as string;

  if (!correo || !contrasena) {
    return { error: "Correo y contraseña son requeridos" };
  }

  try {
    const user = await prisma.usuario.findUnique({
      where: { correo_usuario: correo },
    });

    if (!user) {
      return { error: "Usuario no encontrado" };
    }

    // Nota: Estamos usando contraseñas en texto plano para este prototipo
    // En producción se debe usar bcrypt.compare
    if (user.contrasena_usuario !== contrasena) {
      return { error: "Contraseña incorrecta" };
    }

    // Set cookie
    const cookieStore = await cookies();
    cookieStore.set("user_id", user.pkid_usuario.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 semana
      path: "/",
    });

    return { success: true };
  } catch (error) {
    console.error("Error en login:", error);
    return { error: "Ocurrió un error al iniciar sesión" };
  }
}

export async function registerUser(formData: FormData) {
  const nombres = formData.get("nombres") as string;
  const apellidos = formData.get("apellidos") as string;
  const telefono = formData.get("telefono") as string;
  const fecha = formData.get("fecha") as string;
  const correo = formData.get("correo") as string;
  const contrasena = formData.get("contrasena") as string;
  const barrioNombre = formData.get("barrio") as string; // ej: "La Gloria"

  if (!nombres || !apellidos || !correo || !contrasena || !barrioNombre) {
    return { error: "Todos los campos obligatorios deben ser llenados" };
  }

  try {
    // 1. Validar que el correo no exista
    const existingUser = await prisma.usuario.findUnique({
      where: { correo_usuario: correo },
    });

    if (existingUser) {
      return { error: "El correo electrónico ya está registrado" };
    }

    // 2. Buscar el ID del barrio
    const barrioDb = await prisma.barrio.findFirst({
      where: { nombre_barrio: barrioNombre },
    });

    if (!barrioDb) {
      return { error: `No se encontró el barrio: ${barrioNombre} en la base de datos` };
    }

    // 3. Crear el usuario (usamos Rol 1 y Género 1 por defecto)
    const fechaNacimiento = new Date(fecha);

    // Aquí envolvemos todo en una transacción para que si falla algo, no se guarde a medias
    const newUser = await prisma.$transaction(async (tx) => {
      const user = await tx.usuario.create({
        data: {
          nombres_usuario: nombres,
          apellidos_usuario: apellidos,
          correo_usuario: correo,
          contrasena_usuario: contrasena, // Guardado en texto plano (MVP)
          fechanacimiento_usuario: isNaN(fechaNacimiento.getTime()) ? null : fechaNacimiento,
          fkidbarrio_usuario: barrioDb.pkid_barrio,
          fkidrol_usuario: 1, // Rol por defecto
          fkidgenero_usuario: 1, // Género por defecto
        },
      });

      // Insertar el teléfono
      if (telefono) {
        await tx.telefono.create({
          data: {
            numero_telefono: telefono,
            fkidusuario_telefono: user.pkid_usuario,
          },
        });
      }

      return user;
    });

    // Iniciar sesión automáticamente
    const cookieStore = await cookies();
    cookieStore.set("user_id", newUser.pkid_usuario.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return { success: true };
  } catch (error) {
    console.error("Error en registro:", error);
    return { error: "Ocurrió un error al registrar el usuario. Es posible que el Rol o Género (ID 1) no existan en la base de datos." };
  }
}
