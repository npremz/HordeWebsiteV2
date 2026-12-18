import type { APIRoute } from 'astro';

export const prerender = false;

/**
 * Météo actuelle à Bruxelles (horloge du hero, carte BXL), relayée depuis open-meteo.
 * Le navigateur du visiteur ne contacte plus de tiers (pas d'IP transmise à open-meteo), et une
 * panne d'open-meteo ne produit plus d'erreur dans la console : on renvoie la dernière valeur
 * connue, ou `current_weather: null` (le front garde alors son placeholder).
 */
const SOURCE = 'https://api.open-meteo.com/v1/forecast?latitude=50.8503&longitude=4.3517&current_weather=true';
const TTL_MS = 10 * 60 * 1000;

type Current = { temperature: number; weathercode: number };
let cache: { at: number; value: Current } | null = null;
let pending: Promise<Current | null> | null = null;

async function fetchCurrent(): Promise<Current | null> {
  try {
    const response = await fetch(SOURCE, { signal: AbortSignal.timeout(4000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const temperature = Number(data?.current_weather?.temperature);
    const weathercode = Number(data?.current_weather?.weathercode);
    if (!Number.isFinite(temperature) || !Number.isFinite(weathercode)) throw new Error('réponse inattendue');
    cache = { at: Date.now(), value: { temperature, weathercode } };
    return cache.value;
  } catch (err) {
    console.warn('Weather API (open-meteo) indisponible :', err instanceof Error ? err.message : err);
    return cache?.value ?? null;
  }
}

export const GET: APIRoute = async () => {
  let current = cache && Date.now() - cache.at < TTL_MS ? cache.value : null;
  if (!current) {
    pending ??= fetchCurrent().finally(() => {
      pending = null;
    });
    current = await pending;
  }
  return new Response(JSON.stringify({ current_weather: current }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': current ? 'public, max-age=600' : 'no-store',
    },
  });
};
