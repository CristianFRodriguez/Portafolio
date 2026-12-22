import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const textos = {
  quien: z.string(),
  titulo: z.string(),
  resumen: z.string(),
  dato: z.string().optional(),
  datoTexto: z.string().optional(),
  fotoAlt: z.string(),
  fotoNota: z.string().optional(),
  foto2Alt: z.string().optional(),
  credito: z.string().optional(),
};

const casos = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/casos" }),
  schema: z.object({
    ...textos,
    orden: z.number(),
    logo: z.string().optional(),
    forma: z.enum(["partida"]).optional(),
    foto: z.string(),
    foco: z.string().default("50% 50%"),
    foto2: z.string().optional(),
  }),
});

// Solo la traducción. Las fotos y el orden salen siempre de la versión en español.
const casosEn = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/casos-en" }),
  schema: z.object(textos),
});

export const collections = { casos, casosEn };
