// Henter element og setter startposisjon
const box = document.getElementById("box");
let x = 100;
let y = 100;

// Hvor mye elementet flyttes per tastetrykk
const step = 20;


// Lytter på piltaster og oppdaterer posisjon
document.addEventListener("keydown", function(e) {

  if (e.key === "ArrowUp") y -= step;
  if (e.key === "ArrowDown") y += step;
  if (e.key === "ArrowLeft") x -= step;
  if (e.key === "ArrowRight") x += step;

  // Sørger for at elementet holder seg innenfor skjermen
  x = Math.max(0, Math.min(window.innerWidth - box.offsetWidth, x));
  y = Math.max(0, Math.min(window.innerHeight - box.offsetHeight, y));

  // Oppdaterer posisjon i DOM
  box.style.left = x + "px";
  box.style.top = y + "px";
});


// Lytter på klikk og flytter elementet til musens posisjon
document.addEventListener("click", function(e) {

  x = e.clientX - box.offsetWidth / 2;
  y = e.clientY - box.offsetHeight / 2;

  // Holder elementet innenfor skjermen
  x = Math.max(0, Math.min(window.innerWidth - box.offsetWidth, x));
  y = Math.max(0, Math.min(window.innerHeight - box.offsetHeight, y));

  // Oppdaterer posisjon
  box.style.left = x + "px";
  box.style.top = y + "px";
});