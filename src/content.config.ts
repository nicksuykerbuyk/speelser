/**
 * Inhoud die Heidi zelf aanpast via Pages CMS (zie .pages.yml in de root).
 * De schema's zijn streng: klopt er iets niet (lege prijs, lege lijst…),
 * dan mislukt de build en blijft de vorige versie van de site online.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tekst = z.string().trim().min(1);
const blok = z.object({ titel: tekst, tekst });

const kosten = defineCollection({
  loader: glob({ base: './src/data', pattern: 'kosten.yml' }),
  schema: z.object({
    titel: tekst,
    tarieven: z.array(z.object({ naam: tekst, prijs: tekst })).min(1),
    opmerkingen: z.array(tekst).nullish(),
  }),
});

const overMij = defineCollection({
  loader: glob({ base: './src/data', pattern: 'over-mij.yml' }),
  schema: z.object({ intro: blok, aanpak: blok, opleidingen: z.array(tekst).min(1), vragen: blok }),
});

export const collections = { kosten, overMij };
