import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const casos = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/casos" }),
  schema: z.object({
    orden: z.number(),
    quien: z.string(),
    titulo: z.string(),
    resumen: z.string(),
    dato: z.string().optional(),
    datoTexto: z.string().optional(),
    logo: z.string().optional(),
    foto: z.string().optional(),
    fotoAlt: z.string().optional(),
    credito: z.string().optional(),
  }),
});

export const collections = { casos };
