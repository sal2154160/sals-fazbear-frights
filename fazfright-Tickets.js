"use strict"

/* Updates The Final Ticket Price */
function updatePrice() {
/* Yoinks The Ticket Price From Form */
  var ticketAmount = Number(document.getElementById("ticketForm").elements[0].value);
  document.getElementById("price").innerHTML = "$" + (ticketAmount * 6.99).toFixed(2);
}