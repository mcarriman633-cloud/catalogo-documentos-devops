const estado = document.querySelector('#estado');
const filtro = document.querySelector('#categoria');
let documentos = [];
function mostrar() {
  const tabla = document.querySelector('#documentos');
  tabla.replaceChildren();
  documentos.filter(d => !filtro.value || d.categoria === filtro.value).forEach(d => {
    const fila = tabla.insertRow();
    [d.nombre,d.categoria,d.version].forEach(v => fila.insertCell().textContent = v);
  });
}
filtro.addEventListener('change', mostrar);
async function cargar() {
  try {
    const h = await fetch('/health');
    if (!h.ok || (await h.json()).status !== 'ok') throw Error('API no disponible');
    const r = await fetch('/api/documentos');
    if (!r.ok) throw Error('Error de catálogo');
    documentos = await r.json();
    [...new Set(documentos.map(d => d.categoria))].forEach(c => filtro.add(new Option(c,c)));
    mostrar();
    estado.textContent = 'Servicio disponible — API conectada'; estado.style.color = 'green';
  } catch(e) { estado.textContent = 'Servicio no disponible'; estado.style.color = 'red'; document.querySelector('#mensaje').textContent = e.message; }
}
cargar();
