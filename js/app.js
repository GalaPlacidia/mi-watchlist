const API_KEY = '6b1b4ac247755384efc09d15ec620ad3';
const TMDB = 'https://api.themoviedb.org/3';
let url = `${TMDB}/trending/all/week?api_key=${API_KEY}&language=es-ES`;

let tendencias = document.getElementById('tendencias');
let cargarMas = document.getElementById('cargarMas');
let contador = 1;

async function obtenerJSON(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status}`);
  }
  return respuesta.json();
}

async function mostrarTendencias() {
  let rta = await obtenerJSON(url);
  console.log(rta);
  rta.results.forEach((tendencia) => {
    let li = document.createElement('li');
    let imag = document.createElement('img');
    //ME FALTA LO DE NULL Y ELEGIR QUÉ IMAGEN PONGO
    imag.src = `https://image.tmdb.org/t/p/w342${tendencia.poster_path}`;
    if (tendencia.media_type == 'movie') {
      li.textContent =
        'Título: ' +
        tendencia.title +
        ' Año: ' +
        tendencia.release_date +
        ' Nota media: ' +
        tendencia.vote_average;
    } else if (tendencia.media_type == 'tv') {
      li.textContent =
        'Título: ' +
        tendencia.name +
        ' Año: ' +
        tendencia.first_air_date +
        ' Nota media: ' +
        tendencia.vote_average;
    }

    tendencias.append(li);
    tendencias.append(imag);
  });
}

mostrarTendencias();

cargarMas.addEventListener('click', () => {
  contador++;
  url = `${TMDB}/trending/all/week?api_key=${API_KEY}&language=es-ES&page=${contador}`;

  mostrarTendencias();
});
