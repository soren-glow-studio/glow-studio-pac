var r = document.getElementById('reservation');
if (r) r.addEventListener('submit', function (e) {
  e.preventDefault();
  var erreur = r.querySelector('.resa-erreur');
  var tel = r.telephone.value.replace(/[\s.\-()]/g, '');
  if (tel.indexOf('00') === 0) tel = '+' + tel.slice(2);
  else if (tel.charAt(0) === '0') tel = '+33' + tel.slice(1);
  if (!/^\+\d{9,15}$/.test(tel)) {
    erreur.textContent = 'Vérifiez votre numéro de téléphone, par exemple 06 12 34 56 78.';
    erreur.hidden = false;
    r.telephone.focus();
    return;
  }
  erreur.hidden = true;
  var p = new URLSearchParams({
    name: r.nom.value.trim(),
    email: r.email.value.trim(),
    a1: tel,
    a2: r.civilite.value,
    a3: r.entreprise.value.trim(),
    primary_color: '3a63f0'
  });
  location.assign('https://calendly.com/team-glow-studio/30min?' + p.toString());
});