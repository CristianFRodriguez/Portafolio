import { getCollection, getEntry } from "astro:content";

/** Los casos en orden. En inglés, los textos vienen de casos-en y lo demás de la versión en español. */
export async function losCasos(en = false) {
  const casos = (await getCollection("casos")).sort((a, b) => a.data.orden - b.data.orden);
  return Promise.all(casos.map(async (caso) => {
    if (!en) return { id: caso.id, data: caso.data, texto: caso };
    const texto = await getEntry("casosEn", caso.id);
    if (!texto) throw new Error(`Falta la traducción src/content/casos-en/${caso.id}.md`);
    return { id: caso.id, data: { ...caso.data, ...texto.data, dato: texto.data.dato ?? caso.data.dato }, texto };
  }));
}
export type Caso = Awaited<ReturnType<typeof losCasos>>[number];
export const rutaCaso = (id: string, en = false) => (en ? `/en/cases/${id}/` : `/casos/${id}/`);
