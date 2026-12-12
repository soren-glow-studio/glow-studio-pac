var b = document.querySelector('.burger');
var m = document.querySelector('.menu');
if (b) b.addEventListener('click', function () {
  var o = m.classList.toggle('ouvert');
  b.setAttribute('aria-expanded', o);
  b.textContent = o ? 'Fermer' : 'Menu';
});
var f = document.getElementById('message');
if (f) f.addEventListener('submit', function (e) {
  e.preventDefault();
  var t = 'Bonjour, je suis ' + f.nom.value + ' (' + f.entreprise.value + ', ' + f.ville.value + '). ' + f.texte.value;
  location.href = 'https://wa.me/33752087525?text=' + encodeURIComponent(t);
});