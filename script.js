// Cerca il pulsante e il messaggio nella pagina.
const pulsanteCiao = document.getElementById('pulsante-ciao');
const messaggioCiao = document.getElementById('messaggio-ciao');

// Mostra il messaggio quando si clicca il pulsante.
pulsanteCiao.addEventListener('click', function () {
  messaggioCiao.hidden = false;
});
