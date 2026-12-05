// De dónde se lee la carta: la que publica el programa del local (Admin → Carta del QR → Publicar) en el Storage de
// Supabase. Para desarrollar sin internet, cambiar a './carta-ejemplo.json'.
export const URL_CARTA = 'https://wkhgfdufvebeoombwlra.supabase.co/storage/v1/object/public/carta/carta.json';

// Copia de la carta guardada en este mismo sitio (Vercel). Se usa si Supabase no responde (p. ej., proyecto pausado) y el
// celular no tiene una carta más nueva guardada. La actualiza sola la tarea .github/workflows/mantener-supabase.yml.
export const URL_RESPALDO = './carta-respaldo.json';
