// Junta todos los archivos de src/negocios/*.ts (menos este).
const archivos = import.meta.glob('./*.ts', { eager: true }) as Record<string, { negocio?: any }>;

export const negocios = Object.entries(archivos)
  .filter(([ruta]) => !ruta.endsWith('/index.ts'))
  .map(([, m]) => m.negocio)
  .filter(Boolean);
