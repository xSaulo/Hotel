import sizes from './imgsize.json';

const S = sizes as unknown as Record<string, [number, number]>;

/** Proporción natural (ancho / alto) de una foto; 1 si no se conoce. */
export const ratio = (src: string) => {
  const s = S[src];
  return s ? s[0] / s[1] : 1;
};

/** Proporción limitada a un rango, para que ninguna tarjeta quede ni muy alta ni muy ancha. */
export const clampRatio = (src: string, min: number, max: number) => Math.min(max, Math.max(min, ratio(src)));
