var b = document.querySelector('.burger');
var m = document.querySelector('.menu');
if (b) b.addEventListener('click', function () {
  var o = m.classList.toggle('ouvert');
  b.setAttribute('aria-expanded', o);
  b.setAttribute('aria-label', o ? 'Fermer la navigation' : 'Ouvrir la navigation');
});
var fil = document.querySelector('.fil');
var ch = document.querySelector('.chantier');
if (fil && ch && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  var devis = ['10 500 €', '12 800 €', '13 050 €', '16 200 € TTC'];
  var montant = ch.querySelector('.etiquette b');
  var i = 0;
  var tombe = function (titre, texte, signe) {
    var n = document.createElement('div');
    n.className = 'notif neuve' + (signe ? ' ok' : '');
    n.innerHTML = '<small></small><strong></strong>';
    n.firstChild.textContent = titre;
    n.lastChild.textContent = texte;
    fil.insertBefore(n, fil.firstChild);
    while (fil.children.length > 6) fil.removeChild(fil.lastChild);
  };
  var apres = function (ms, f) { setTimeout(function () { if (document.hidden) { apres(600, f); } else { f(); } }, ms); };
  var tour = function () {
    ch.classList.add('attente');
    ch.classList.remove('envoi');
    tombe('Nouvelle demande', 'Pompe à chaleur');
    apres(800, function () { tombe('Nouvelle demande', 'Pompe à chaleur'); });
    apres(1600, function () { ch.classList.add('envoi'); });
    apres(2450, function () {
      tombe('Devis signé', devis[i], true);
      montant.textContent = devis[i];
      ch.classList.remove('attente');
      i = (i + 1) % devis.length;
    });
    apres(5200, tour);
  };
  apres(900, tour);
}
var f = document.getElementById('message');
if (f) f.addEventListener('submit', function (e) {
  e.preventDefault();
  var t = 'Bonjour, je suis ' + f.nom.value + ' (' + f.entreprise.value + ', ' + f.ville.value + '). ' + f.texte.value;
  location.href = 'https://wa.me/33752087525?text=' + encodeURIComponent(t);
});