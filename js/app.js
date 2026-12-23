const API_KEY = '6b1b4ac247755384efc09d15ec620ad3';
const TMDB = 'https://api.themoviedb.org/3';
const url = `${TMDB}/trending/all/week?api_key=${API_KEY}&language=es-ES`;

async function obtenerJSON(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status}`);
  }
  return respuesta.json();
}

//await obtenerJSON(url);
