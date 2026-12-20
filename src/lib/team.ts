// Año en que cada persona empezó en la industria del software. La experiencia
// se atribuye siempre a su profesional («desde 2009»), no como cifra combinada.
export const EXPERIENCE_SINCE = {
  fabian: 2009,
  fran: 2012,
  tomas: 2017,
  juan: 2018,
} as const;

export type TeamMember = keyof typeof EXPERIENCE_SINCE;

// Rango de años de experiencia del grupo (mínimo y máximo individuales). Se
// calcula al generar la página, así se mantiene correcto con el tiempo.
export function experienceRange(now: Date = new Date()) {
  const years = Object.values(EXPERIENCE_SINCE).map((since) => now.getFullYear() - since);
  return {
    people: years.length,
    min: Math.min(...years),
    max: Math.max(...years),
  };
}
