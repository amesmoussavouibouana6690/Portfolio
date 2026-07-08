const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

let nom = document.getElementById("nom").value.trim();
let email = document.getElementById("email").value.trim();
let objet = document.getElementById("objet").value.trim();
let message = document.getElementById("message").value.trim();

let feedback = document.getElementById("feedback");

const regex =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(nom==="" || email==="" || objet==="" || message===""){

feedback.style.color="red";
feedback.innerHTML="Veuillez remplir tous les champs.";

return;

}

if(!regex.test(email)){

feedback.style.color="red";
feedback.innerHTML="Adresse email invalide.";

return;

}

feedback.style.color="green";
feedback.innerHTML="Votre message a été envoyé avec succès !";

form.reset();

});

}