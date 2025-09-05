//  Variables globales
const apiKey = "700c5182"; // API Key 
const searchBox = document.getElementById('searchBox'); // Input donde el usuario escribe el título
const btnBuscar = document.getElementById('btnBuscar'); // Botón que lanza la búsqueda
const resultEl  = document.getElementById('result');    // Contenedor donde se muestra la tarjeta con la película
const spinner   = document.getElementById('spinner');   // Este es un icono de carga 
const msg       = document.getElementById('msg');       // Elemento para mostrar mensajes de alerta al usuario 

// Funcion para mostrar mensajes al usuario
function showMsg(text, type = 'info') {
  
  msg.className = `alert alert-${type} mt-3`; 
  msg.textContent = text; 
  msg.classList.remove('d-none'); 
}

function clearMsg(){
  // Oculta el mensaje y borra el contenido
  msg.classList.add('d-none');
  msg.textContent = '';
}

// Función para renderizar la película en el HTML
function renderMovie(data){
  // Si hay póster válido lo usamos, si no, lo dejamos como null
  const poster = (data.Poster && data.Poster !== "N/A") ? data.Poster : null;

  // Formato de como se muestra la  película
  resultEl.innerHTML = `
    <article class="card card-elev overflow-hidden">
      <div class="row g-0">

        <!-- Si existe póster se muestra -->
        ${poster ? `
          <div class="col-md-4 p-3 d-flex align-items-stretch">
            <img src="${poster}" class="img-fluid rounded object-fit-cover w-100" alt="Póster de ${data.Title}">
          </div>` : ''
        }

        <!-- Si no hay póster, el texto ocupa todo el ancho -->
        <div class="${poster ? 'col-md-8' : 'col-12'}">
          <div class="card-body">

            <!-- Título, año y clasificación -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
              <h2 class="h3 m-0">${data.Title ?? ''}</h2>
              ${data.Year ? `<span class="badge text-bg-warning-subtle border border-warning">${data.Year}</span>` : ''}
              ${data.Rated && data.Rated !== 'N/A' ? `<span class="badge text-bg-secondary">${data.Rated}</span>` : ''}
            </div>

            <!-- Género si existe -->
            ${data.Genre && data.Genre !== 'N/A' ? `<p class="text-secondary mt-2 mb-1">${data.Genre}</p>` : ''}

            <!-- Descripción -->
            <p class="mt-2">${data.Plot && data.Plot !== 'N/A' ? data.Plot : 'Sin descripción disponible.'}</p>

            <!-- Información adicional en lista -->
            <dl class="row small mb-0">
              ${data.Director && data.Director !== 'N/A' ? `<dt class="col-sm-3">Director</dt><dd class="col-sm-9">${data.Director}</dd>` : ''}
              ${data.Actors && data.Actors !== 'N/A' ? `<dt class="col-sm-3">Actores</dt><dd class="col-sm-9">${data.Actors}</dd>` : ''}
              ${data.imdbRating && data.imdbRating !== 'N/A' ? `<dt class="col-sm-3">IMDb</dt><dd class="col-sm-9">⭐ ${data.imdbRating}/10</dd>` : ''}
            </dl>
          </div>
        </div>
      </div>
    </article>
  `;
}

// Funcion de búsqueda de película
async function buscarPelicula(){
  clearMsg(); 
  resultEl.innerHTML = ''; 

  // Se toma  el título que escribió el usuario
  const titulo = searchBox.value.trim();
  if(!titulo){
    // Mensaje si no escribió nada
    showMsg('Escribe un título para buscar.', 'warning');
    return;
  }

  // Mostramos el spinner (cargando)
  spinner.classList.remove('d-none');

  try{
    // URL de la API con el título buscado y la API Key
    const url = `https://www.omdbapi.com/?t=${encodeURIComponent(titulo)}&apikey=${apiKey}&plot=full`;
    const res = await fetch(url); // Se llama a la API
    const data = await res.json(); // Parseamos la respuesta a JSON

    // Si la API responde con éxito
    if(data.Response === 'True'){
      renderMovie(data); // Mostramos la película
    } else {
      // Si no se encuentra, mostramos error
      showMsg('No se encontró la película. Intenta con otro título.', 'danger');
    }
  } catch(e){
    // Mensaje de error en caso de fallo
    showMsg('Ocurrió un error al consultar la API.', 'danger');
    console.error(e);
  } finally {
    // Siempre ocultamos el spinner al terminar
    spinner.classList.add('d-none');
  }
}

// --- Eventosss ---
// Cuando el usuario hace click en el botón buscar
btnBuscar.addEventListener('click', buscarPelicula);

// Cuando el usuario presiona "Enter" en la caja de texto
searchBox.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter') buscarPelicula();
});
