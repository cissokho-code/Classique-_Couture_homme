
// 1. GESTION DES BOUTONS WHATSAPP


const boutons = document.querySelectorAll(".btn-whatsapp");
const numero = "TON_NUMERO_WHATSAPP";

boutons.forEach(function (bouton) {

    bouton.addEventListener("click", function () {

        const nomProduit = bouton.dataset.nom;
        const prix = Number(bouton.dataset.prix);

        const message = `Bonjour, je souhaite commander ce vêtement.
Produit : ${nomProduit}
Prix : ${prix.toLocaleString("fr-FR")} FCFA
Est-il disponible ?
Merci !`;

        const messageEncode = encodeURIComponent(message);

        const lien = `https://wa.me/${numero}?text=${messageEncode}`;

        window.open(lien, "_blank");

    });

});



// 2. GESTION DU FORMULAIRE DE CONTACT


const form = document.querySelector("#contacte form");

const champNom = document.getElementById("nom");
const champPrenom = document.getElementById("prenom");
const champEmail = document.getElementById("email");
const champMessage = document.getElementById("message");

const erreur = document.getElementById("erreur");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const nom = champNom.value.trim();
    const prenom = champPrenom.value.trim();
    const email = champEmail.value.trim();
    const message = champMessage.value.trim();

    // 1. Vérifier les champs vides
    if (nom === "" || prenom === "" || email === "" || message === "") {
        erreur.textContent = "Tous les champs sont obligatoires.";
        return;
    }

    // 2. Vérifier le nom et le prénom
    const regexNom = /^[a-zA-ZÀ-ÿ '-]+$/;

    if (!regexNom.test(nom) || !regexNom.test(prenom)) {
        erreur.textContent = "Nom ou prénom invalide.";
        return;
    }

    // 3. Vérifier l'adresse email
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexEmail.test(email)) {
        erreur.textContent = "Adresse email invalide.";
        return;
    }

    // 4. Vérifier la longueur du message
    if (message.length < 10) {
        erreur.textContent = "Le message doit contenir au moins 10 caractères.";
        return;
    }

    // 5. Envoyer le formulaire
    erreur.textContent = "Envoi en cours...";

    const btnsubmit = form.querySelector("#btnsubmit");
    btnsubmit.disabled = true;

    try {

        const reponse = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: {
                Accept: "application/json"
            }
        });

        if (reponse.ok) {

            erreur.textContent = "";
            alert("Votre formulaire a été envoyé avec succès !");

            form.reset();

        } else {

            erreur.textContent = "L'envoi a échoué. Réessayez.";

        }

    } catch (err) {

        erreur.textContent = "Problème de connexion. Réessayez.";

    } finally {

        btnsubmit.disabled = false;

    }

});
