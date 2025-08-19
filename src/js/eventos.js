
// propiedades del dom
const boton1 = document.querySelector('#miBoton1');
boton1.onclick = function() {
  alert('Click con propiedad onclick');
};

//sobrescribo la función
boton1.onclick = function() {
  alert('sobrescribo la función');
};

// addEventListener

// const boton2 = document.querySelector('button .btnAzul #miBoton2');
const boton2 = document.querySelector('#miBoton2');

boton2.addEventListener('click', function(evento) {
  alert('¡Botón presionado addEventListener!', evento.target);
});

boton2.addEventListener('click', function(evento) {
  console.log('¡Botón presionado addEventListener!', evento.target);
});

boton2.addEventListener('mouseover', function(evento) {
  console.log('¡Mouse sobre el botón!', evento.target);
});