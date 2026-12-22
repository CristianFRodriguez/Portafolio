import type { ImageMetadata } from "astro";
import scholar from "./data/scholar.json";
import publicaciones from "./data/publicaciones.json";
import capitulos from "./data/capitulos.json";

const cargar = (m: Record<string, { default: ImageMetadata }>) =>
  Object.fromEntries(Object.entries(m).map(([ruta, mod]) => [ruta.split("/").pop()!.replace(/\.\w+$/, ""), mod.default]));

export const fotos = cargar(import.meta.glob<{ default: ImageMetadata }>("./assets/fotos/*.jpg", { eager: true }));
export const logos = cargar(import.meta.glob<{ default: ImageMetadata }>("./assets/logos/*.png", { eager: true }));
export const portadas = cargar(import.meta.glob<{ default: ImageMetadata }>("./assets/videos/*.png", { eager: true }));

export const CORREO = "cf.rodriguez@uniandes.edu.co";
export const LINKEDIN = "https://www.linkedin.com/in/cristian-felipe-rodriguez-ospino/";

export const fechaScholar = (idioma: string) =>
  new Date(scholar.actualizado).toLocaleDateString(idioma, { month: "long", year: "numeric", timeZone: "UTC" });

/** Redondea siempre hacia abajo: con 311 y paso 50 da 300, para poder escribir "+300" sin exagerar. */
export const piso = (n: number, paso: number) => Math.floor((n - 1) / paso) * paso;
/** Artículos, memorias de congreso y capítulos de libro. */
export const totalPublicaciones = piso(publicaciones.length + capitulos.length, 5);
export const totalCitas = piso(scholar.citas, 50);
