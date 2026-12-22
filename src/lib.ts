import type { ImageMetadata } from "astro";
import scholar from "./data/scholar.json";

const cargar = (m: Record<string, { default: ImageMetadata }>) =>
  Object.fromEntries(Object.entries(m).map(([ruta, mod]) => [ruta.split("/").pop()!.replace(/\.\w+$/, ""), mod.default]));

export const fotos = cargar(import.meta.glob<{ default: ImageMetadata }>("./assets/fotos/*.jpg", { eager: true }));
export const logos = cargar(import.meta.glob<{ default: ImageMetadata }>("./assets/logos/*.png", { eager: true }));
export const portadas = cargar(import.meta.glob<{ default: ImageMetadata }>("./assets/videos/*.png", { eager: true }));

export const CORREO = "cf.rodriguez@uniandes.edu.co";
export const LINKEDIN = "https://www.linkedin.com/in/cristian-felipe-rodriguez-ospino/";

export const fechaScholar = (idioma: string) =>
  new Date(scholar.actualizado).toLocaleDateString(idioma, { month: "long", year: "numeric", timeZone: "UTC" });
