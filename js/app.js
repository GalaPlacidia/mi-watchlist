const API_KEY = '6b1b4ac247755384efc09d15ec620ad3';
const TMDB = 'https://api.themoviedb.org/3';
const url = `${TMDB}/trending/all/week?api_key=${API_KEY}&language=es-ES`;

let tendencias = document.getElementById('tendencias');
let cargarMas = document.getElementById('cargarMas');

async function obtenerJSON(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status}`);
  }
  return respuesta.json();
}

async function mostrarTendencias() {
  let rta = await obtenerJSON(url);
  rta.forEach((tendencia) => {
    let li = document.createElement('li');
    li.textContent =
      'Título: ' +
      rta.title +
      ' Año: ' +
      rta.release_date +
      ' Nota media: ' +
      rta.vote_average;
    tendencias.append(li);
  });
}

mostrarTendencias();
