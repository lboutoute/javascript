
// ==========================================
// ÉCRAN DE DÉMARRAGE
// ==========================================

const ecranIntro = document.querySelector("#ecran-intro");
const texteIntro = document.querySelector("#texte-intro");

setTimeout(() => {

    texteIntro.style.color = "#00ffcc";
    texteIntro.style.animation = "none";
    texteIntro.style.opacity = "0";

    texteIntro.textContent = "BIENVENUE SUR SOLAR CREATOR";

    texteIntro.style.animation = "apparition 2s forwards";

}, 4000);

setTimeout(() => {

    ecranIntro.classList.add("disparition");

}, 6000);

setTimeout(() => {

    ecranIntro.style.display = "none";

}, 8000);


// ==========================================
// DONNÉES DU SYSTÈME SOLAIRE
// ==========================================

let solarSystem = {

    name: "Mon système solaire",

    star: {
        name: "Soleil jaune",
        type: "Naine jaune",
        color: "#ffce70",
        size: 130
    },

    planets: []

};


// ==========================================
// RÉFÉRENCES HTML
// ==========================================

const solarView = document.getElementById("solarView");
const orbitContainer = document.getElementById("orbitContainer");
const starVisual = document.getElementById("starVisual");

const starMenu = document.getElementById("starMenu");
const starModal = document.getElementById("starModal");
const planetModal = document.getElementById("planetModal");
const planetDrawer = document.getElementById("planetDrawer");

const addPlanetBtn = document.getElementById("addPlanetBtn");

/* ==========================================
   APPARITIONS DESSINÉES
========================================== */

// Création de la couche des apparitions
const apparitionLayer = document.createElement("div");
apparitionLayer.className = "apparition-layer";

// Image des yeux
const chaosEyes = document.createElement("img");
chaosEyes.src = "assets/yeux.png";
chaosEyes.className = "apparition apparition-eyes";
chaosEyes.alt = "";

// Image du Petit Prince
const littlePrince = document.createElement("img");
littlePrince.src = "assets/petit-prince.png";
littlePrince.className = "apparition apparition-prince";
littlePrince.alt = "";

// Ajout des images dans la couche
apparitionLayer.appendChild(chaosEyes);
apparitionLayer.appendChild(littlePrince);

/* ==========================================
   ÉVÉNEMENTS SPÉCIAUX
========================================== */



// Texte poétique
const poetryText = document.createElement("div");
poetryText.className = "poetry-text";
poetryText.innerHTML = `
    <p>Mes forêts sont de longues traînées de temps</p>
    <span>HÉLÈNE DORION</span>
`;
apparitionLayer.appendChild(poetryText);


// Évite de lancer plusieurs événements en même temps
let specialEventRunning = false;


/* ==========================================
   ÉVÉNEMENT MELANCHOLIA
========================================== */


function showMelancholia() {

    if (specialEventRunning) return;

    const targetPlanet = solarSystem.planets.find(
        planet => planet.name.trim().toLowerCase() === "melancholia"
    );

    if (!targetPlanet) return;

    const orbit = orbitContainer.querySelector(
        `[data-planet-id="${targetPlanet.id}"]`
    );

    if (!orbit) return;

    const planetVisual = orbit.querySelector(".orbit-planet");

    if (!planetVisual) return;

    specialEventRunning = true;

    const viewRect = solarView.getBoundingClientRect();
    const planetRect = planetVisual.getBoundingClientRect();

    const targetX =
        planetRect.left + planetRect.width / 2 - viewRect.left;

    const targetY =
        planetRect.top + planetRect.height / 2 - viewRect.top;

    // ==========================================
    // PHASE 1 : APPROCHE DE MELANCHOLIA
    // ==========================================

    solarView.classList.add("melancholia-camera");

    // On ralentit les orbites
    orbitContainer.querySelectorAll(".orbit").forEach(orbit => {
        orbit.style.animationDuration = "40s";
    });

    // Position initiale de la géante
    melancholiaPlanet.style.left = solarView.clientWidth + 200 + "px";
    melancholiaPlanet.style.top = targetY + "px";

    melancholiaPlanet.style.transform =
        "translate(-50%, -50%) scale(0.15)";

    melancholiaPlanet.classList.remove("approaching", "impact");

    melancholiaPlanet.offsetWidth;

    // ==========================================
    // PHASE 2 : LA GÉANTE SE RAPPROCHE
    // ==========================================

    setTimeout(() => {

        melancholiaPlanet.style.left = targetX + "px";
        melancholiaPlanet.style.top = targetY + "px";

        melancholiaPlanet.style.transform =
            "translate(-50%, -50%) scale(8)";

        melancholiaPlanet.classList.add("approaching");

    }, 1000);

    // ==========================================
    // PHASE 3 : COLLISION
    // ==========================================

    setTimeout(() => {

        melancholiaFlash.classList.add("visible");

        planetVisual.classList.add("melancholia-destroyed");

        melancholiaPlanet.classList.add("impact");

    }, 11000);

    // ==========================================
    // PHASE 4 : RETOUR
    // ==========================================

    setTimeout(() => {

        melancholiaFlash.classList.remove("visible");

        melancholiaPlanet.classList.remove(
            "approaching",
            "impact"
        );

        planetVisual.classList.remove("melancholia-destroyed");

        melancholiaPlanet.style.left = "-500px";

        melancholiaPlanet.style.transform =
            "translate(-50%, -50%) scale(0.15)";

        solarView.classList.remove("melancholia-camera");

        updateOrbitSpeeds();

        specialEventRunning = false;

    }, 14000);

}



/* ==========================================
   ÉVÉNEMENT POÉTIQUE : MES FORÊTS
========================================== */

function showPoetry() {

    if (specialEventRunning) return;

    if (solarSystem.planets.length === 0) {
        alert("Ajoute au moins une planète pour découvrir cette apparition.");
        return;
    }

    specialEventRunning = true;

    const orbits = orbitContainer.querySelectorAll(".orbit");

    // Phase 1 : accélération des orbites
    orbits.forEach(orbit => {

        const baseSpeed = Number(orbit.dataset.baseSpeed);

        orbit.style.animationDuration =
            Math.max(baseSpeed / 5, 0.5) + "s";

    });

    // Phase 2 : alignement
    setTimeout(() => {

        solarView.classList.add("poetry-mode");

    }, 2500);

    // Phase 3 : apparition du texte
    setTimeout(() => {

        poetryText.classList.add("visible");

    }, 4000);

    // Phase 4 : disparition du texte
    setTimeout(() => {

        poetryText.classList.remove("visible");

    }, 10500);

    // Phase 5 : retour au système normal
    setTimeout(() => {

        solarView.classList.remove("poetry-mode");

        // Restaurer les vitesses habituelles
        updateOrbitSpeeds();

        specialEventRunning = false;

    }, 13000);

}


// La couche est placée dans la zone du système solaire
solarView.appendChild(apparitionLayer);


/* ==========================================
   APPARITION DES YEUX
========================================== */

let chaosEyesVisible = false;

function updateChaosEyes() {

    // Les yeux apparaissent lorsque le chaos est suffisamment élevé
    if (!chaosEyesVisible && chaos >= 5) {
        chaosEyesVisible = true;
    }

    // Ils disparaissent lorsque le chaos est retombé
    if (chaosEyesVisible && chaos <= 3.5) {
        chaosEyesVisible = false;
    }

    // Choisir l'image selon l'état du clic
    if (isDragging) {
        chaosEyes.src = "../assets/yeux-ferme.png";
    } else {
        chaosEyes.src = "../assets/yeux.png";
    }

    // Afficher ou masquer les yeux
    chaosEyes.classList.toggle(
        "visible",
        chaosEyesVisible
    );
}


/* ==========================================
   APPARITION DU PETIT PRINCE
========================================== */

let littlePrinceTimer = null;

function showLittlePrince() {

    // Évite de cumuler plusieurs temporisations
    clearTimeout(littlePrinceTimer);

    // Fait apparaître la constellation
    littlePrince.classList.add("visible");

    // La laisse visible pendant 6 secondes
    littlePrinceTimer = setTimeout(() => {

        littlePrince.classList.remove("visible");

    }, 6000);
}





// Fiche d'information des planètes
const planetInfoTooltip = document.createElement("div");

planetInfoTooltip.className = "planet-info-tooltip";

solarView.appendChild(planetInfoTooltip);


// ==========================================
// SAUVEGARDE
// ==========================================

function saveSolarSystem() {

    localStorage.setItem(
        "solarCreator",
        JSON.stringify(solarSystem)
    );

    document.getElementById("saveStatus").textContent =
        "● Sauvegardé";

}

// ==========================================
// RÉINITIALISATION DU SYSTÈME SOLAIRE
// ==========================================

function resetSolarSystem() {

    const confirmation = confirm(
        "Attention ! Cela va supprimer toutes tes planètes et réinitialiser ton étoile. Continuer ?"
    );

    if (!confirmation) return;

    // Réinitialiser les données
    solarSystem = {

        name: "Mon système solaire",

        star: {
            name: "Soleil jaune",
            type: "Naine jaune",
            color: "#ffce70",
            size: 130
        },

        planets: []

    };

    // Supprimer l'ancienne sauvegarde
    localStorage.removeItem("solarCreator");

    // Réinitialiser le nom du système
    document.getElementById("systemName").value =
        solarSystem.name;

    // Actualiser toute l'interface
    renderAll();

    // Enregistrer le nouveau système
    saveSolarSystem();

    // Fermer les menus éventuellement ouverts
    starMenu.classList.add("hidden");
    planetDrawer.classList.add("hidden");

}


// Bouton de réinitialisation
document.getElementById("resetSystemBtn")
    .addEventListener("click", resetSolarSystem);

// ==========================================
// CHARGEMENT
// ==========================================

function loadSolarSystem() {

    const saved = localStorage.getItem("solarCreator");

    if (saved) {

        try {

            const data = JSON.parse(saved);

            if (
                data &&
                typeof data.name === "string" &&
                data.star &&
                typeof data.star.color === "string" &&
                Array.isArray(data.planets) &&
                data.planets.length <= 10
            ) {

                solarSystem = data;

                // Valeurs par défaut
                solarSystem.star.type ||= "Naine jaune";
                solarSystem.star.size ||= 130;
                solarSystem.star.name ||= "Soleil jaune";

                // Vitesse des anciennes planètes
                solarSystem.planets.forEach(planet => {

                    if (!planet.speed) {
                        planet.speed = Math.random() * 40 + 10;
                    }

                    if (!planet.id) {
                        planet.id = crypto.randomUUID();
                    }

                });

            }

        } catch (error) {

            console.error("Sauvegarde invalide", error);

        }

    }

    document.getElementById("systemName").value =
        solarSystem.name;

    renderAll();

}


// ==========================================
// AFFICHAGE DES CARTES
// ==========================================

function renderPlanets() {

    const container =
        document.getElementById("planetContainer");

    container.replaceChildren();

    solarSystem.planets.forEach(planet => {

        const card = document.createElement("article");

        card.className = "planet-card";
        card.draggable = true;
        card.dataset.id = planet.id;

        const preview = document.createElement("span");
        preview.className = "planet-preview";

        preview.style.backgroundColor = planet.color;
        preview.style.width = planet.size + "px";
        preview.style.height = planet.size + "px";

        const title = document.createElement("h3");
        title.textContent = planet.name;

        const type = document.createElement("p");
        type.textContent = planet.type;

        // Bouton Modifier
        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Modifier";
        editBtn.type = "button";

        editBtn.addEventListener("click", () => {
            openEditPlanetModal(planet.id);
        });

        // Bouton Supprimer
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Supprimer";
        deleteBtn.type = "button";

        deleteBtn.addEventListener("click", () => {
            deletePlanet(planet.id);
        });

        card.append(
            preview,
            title,
            type,
            editBtn,
            deleteBtn
        );

        container.appendChild(card);

    });

    document.getElementById("planetCount").textContent =
        solarSystem.planets.length + " / 10 planètes";

    addPlanetBtn.disabled =
        solarSystem.planets.length >= 10;

}

// ==========================================
// DÉPLACEMENT DES CARTES
// ==========================================

const planetContainer = document.getElementById("planetContainer");

let draggedPlanetId = null;


// Début du déplacement
planetContainer.addEventListener("dragstart", event => {

    const card = event.target.closest(".planet-card");

    if (!card) return;

    draggedPlanetId = card.dataset.id;

    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", draggedPlanetId);

    card.classList.add("dragging");

});


// Déplacement au-dessus des autres cartes
planetContainer.addEventListener("dragover", event => {

    event.preventDefault();

    const targetCard = event.target.closest(".planet-card");
    const draggedCard = planetContainer.querySelector(".dragging");

    if (!targetCard || !draggedCard || targetCard === draggedCard) {
        return;
    }

    const position = targetCard.getBoundingClientRect();
    const middle = position.top + position.height / 2;

    if (event.clientY < middle) {

        planetContainer.insertBefore(draggedCard, targetCard);

    } else {

        planetContainer.insertBefore(draggedCard, targetCard.nextSibling);

    }

});


// Enregistrer le nouvel ordre
planetContainer.addEventListener("drop", event => {

    event.preventDefault();

    const newOrder = [
        ...planetContainer.querySelectorAll(".planet-card")
    ].map(card => card.dataset.id);

    solarSystem.planets.sort((a, b) => {

        return newOrder.indexOf(a.id) - newOrder.indexOf(b.id);

    });

    draggedPlanetId = null;

    saveSolarSystem();

    renderAll();

});


// Fin du déplacement
planetContainer.addEventListener("dragend", () => {

    draggedPlanetId = null;

    planetContainer.querySelectorAll(".planet-card").forEach(card => {

        card.classList.remove("dragging");

    });

});

// ==========================================
// CRÉATION D'UNE PLANÈTE
// ==========================================

function addPlanet() {

    const name =
        document.getElementById("planetName").value.trim();

    if (!name) {
        alert("Donne un nom à ta planète !");
        return;
    }

    // Récupérer les informations du formulaire
    const planetData = {

        name: name,

        type: document.getElementById("planetType").value,

        color: document.getElementById("planetColor").value,

        size: Number(document.getElementById("planetSize").value)

    };

    // MODE MODIFICATION
    if (editingPlanetId !== null) {

        const planet = solarSystem.planets.find(
            planet => planet.id === editingPlanetId
        );

        if (!planet) return;

        // Modifier les propriétés sans toucher à l'identifiant
        // ni à la vitesse orbitale
        planet.name = planetData.name;
        planet.type = planetData.type;
        planet.color = planetData.color;
        planet.size = planetData.size;

    }

    // MODE CRÉATION
    else {

        if (solarSystem.planets.length >= 10) {
            alert("Maximum 10 planètes !");
            return;
        }

        const planet = {

            id: crypto.randomUUID(),

            ...planetData,

            speed: Math.random() * 40 + 10

        };

        solarSystem.planets.push(planet);

    }

    closePlanetModal();

    saveSolarSystem();

    renderAll();

// ==========================================
// DÉTECTION DES NOMS SECRETS
// ==========================================

const specialName = name
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

// Petit Prince
if (specialName === "petit prince") {
    showLittlePrince();
}

// Melancholia
if (specialName === "melancholia") {
    showMelancholia();
}

// Référence à Hélène Dorion
if (
    specialName === "mes forets" ||
    specialName === "mes forêts"
) {
    showPoetry();
}

}


// ==========================================
// SUPPRESSION D'UNE PLANÈTE
// ==========================================

function deletePlanet(id) {

    solarSystem.planets =
        solarSystem.planets.filter(
            planet => planet.id !== id
        );

    saveSolarSystem();

    renderAll();

}


// ==========================================
// HALOS LUMINEUX
// ==========================================

function getPlanetGlow(type) {

    const glows = {

        "Gazeuse": "#ffce70",
        "Glacée": "#388cff",
        "Volcanique": "#ff392b",
        "Tellurique": "#e8f5ff",
        "Désertique": "#ffce70"

    };

    return glows[type] || "rgba(255, 255, 255, 0.5)";

}


function getStarGlow(type) {

    const glows = {

        "Naine rouge": "#ff392b",
        "Naine jaune": "#ffce70",
        "Étoile bleue": "#399bff",
        "Géante rouge": "#ff542e",
        "Géante bleue": "#388cff",
        "Naine blanche": "#e8f5ff"

    };

    return glows[type] || "#ffffff";

}


// ==========================================
// AFFICHAGE DU SYSTÈME SOLAIRE
// ==========================================

function renderSolarView() {

    const starColor = solarSystem.star.color;
    const starGlow = getStarGlow(solarSystem.star.type);

    // Changer les couleurs des nébuleuses selon l'étoile

const starfield = document.getElementById("starfield");

const nebulaThemes = [
    "theme-naine-rouge",
    "theme-etoile-bleue",
    "theme-geante-rouge",
    "theme-geante-bleue",
    "theme-naine-blanche"
];

// Retirer l'ancien thème
starfield.classList.remove(...nebulaThemes);

// Intensité de la nébuleuse selon le nombre de planètes
const planetCount = solarSystem.planets.length;

const intensity = (planetCount / 10) * 0.9;

starfield.style.setProperty(
    "--nebula-intensity",
    intensity
);

// Appliquer le nouveau thème
const theme = {
    "Naine rouge": "theme-naine-rouge",
    "Étoile bleue": "theme-etoile-bleue",
    "Géante rouge": "theme-geante-rouge",
    "Géante bleue": "theme-geante-bleue",
    "Naine blanche": "theme-naine-blanche"
};

starfield.classList.add(
    theme[solarSystem.star.type] || "theme-naine-jaune"
);

    starVisual.style.setProperty("--star-glow", starGlow);

    starVisual.style.backgroundColor = starColor;

    starVisual.style.width = solarSystem.star.size + "px";
    starVisual.style.height = solarSystem.star.size + "px";

    starVisual.style.boxShadow = `
        0 0 20px ${starGlow},
        0 0 45px ${starGlow},
        0 0 80px ${starGlow}
    `;

    // Retirer les anciennes orbites
    orbitContainer.querySelectorAll(".orbit").forEach(orbit => {
        orbit.remove();
    });

    // Créer les nouvelles orbites
    solarSystem.planets.forEach((planet, index) => {

        const orbit = document.createElement("span");

orbit.className = "orbit";

orbit.classList.add(index % 2 === 0 ? "orbit-right" : "orbit-left");

const sideIndex = Math.floor(index / 2);

const distance = 180 + sideIndex * 130;

orbit.style.setProperty(
    "--poetry-x",
    index % 2 === 0 ? `${distance}px` : `${-distance}px`
);

orbit.style.setProperty("--poetry-y", "0px");

orbit.dataset.planetId = planet.id;

        const orbitSize = 300 + index * 60;

        orbit.style.width = orbitSize + "px";
        orbit.style.height = orbitSize + "px";

        const baseSpeed =
            Number(planet.speed) || (10 + index * 20);

        orbit.dataset.baseSpeed = baseSpeed;
        orbit.style.animationDuration = baseSpeed + "s";

        const planetVisual = document.createElement("span");
        planetVisual.className = "orbit-planet";

        planetVisual.style.width = planet.size / 2 + "px";
        planetVisual.style.height = planet.size / 2 + "px";

        planetVisual.style.backgroundColor = planet.color;

        const glowColor = getPlanetGlow(planet.type);

        planetVisual.style.boxShadow = `
            0 0 15px ${glowColor},
            0 0 30px ${glowColor},
            0 0 50px ${glowColor}
        `;

        planetVisual.style.left = "100%";
        planetVisual.style.top = "50%";

        orbit.appendChild(planetVisual);

        orbitContainer.appendChild(orbit);

    });
    

}


/* ==========================================
   SURVOL ET INFORMATIONS DES PLANÈTES
========================================== */

function hidePlanetInfo() {

    document.querySelectorAll(".orbit.is-hovered").forEach(orbit => {
        orbit.classList.remove("is-hovered");
    });

    document.querySelectorAll(".orbit-planet.is-hovered").forEach(planet => {
        planet.classList.remove("is-hovered");
    });

    planetInfoTooltip.classList.remove("visible");

}



document.addEventListener("pointermove", event => {

    if (isDragging) {
        hidePlanetInfo();
        return;
    }

    if (!solarView.contains(event.target)) {
        hidePlanetInfo();
        return;
    }

    
const orbits = orbitContainer.querySelectorAll(".orbit");

const containerRect = orbitContainer.getBoundingClientRect();

// Centre réel du système solaire à l'écran
const centerX = containerRect.left + containerRect.width / 2;
const centerY = containerRect.top + containerRect.height / 2;

// Prise en compte d'un éventuel redimensionnement
const scale = containerRect.width / orbitContainer.offsetWidth;

const mouseX = event.clientX - centerX;
const mouseY = event.clientY - centerY;

const mouseDistance = Math.sqrt(
    mouseX * mouseX + mouseY * mouseY
);

let hoveredOrbit = null;
let closestDistance = Infinity;

orbits.forEach(orbit => {

    const orbitRadius = parseFloat(orbit.style.width) / 2 * scale;

    const distance = Math.abs(mouseDistance - orbitRadius);

    // Tolérance de détection en pixels
    if (distance < 10 && distance < closestDistance) {
        closestDistance = distance;
        hoveredOrbit = orbit;
    }

});

hidePlanetInfo();

if (!hoveredOrbit) return;


    hoveredOrbit.classList.add("is-hovered");

    const planetVisual = hoveredOrbit.querySelector(".orbit-planet");

    if (planetVisual) {
        planetVisual.classList.add("is-hovered");
    }

    const planet = solarSystem.planets.find(
        p => p.id == hoveredOrbit.dataset.planetId
    );

    if (!planet) return;

    // Création sécurisée des informations
    planetInfoTooltip.replaceChildren();

    const title = document.createElement("h3");
    title.textContent = planet.name;

    const type = document.createElement("p");
    type.textContent = "Type : " + planet.type;

    const size = document.createElement("p");
    size.textContent = "Taille : " + planet.size + " px";

    const speed = document.createElement("p");
    speed.textContent = "Vitesse orbitale : " +
        Number(planet.speed).toFixed(1) + " s";

    planetInfoTooltip.append(title, type, size, speed);

    // Positionnement de l'infobulle
    const viewRect = solarView.getBoundingClientRect();

    let x = event.clientX - viewRect.left + 18;
    let y = event.clientY - viewRect.top + 18;

    planetInfoTooltip.style.left = x + "px";
    planetInfoTooltip.style.top = y + "px";

    planetInfoTooltip.classList.add("visible");
});





// ==========================================
// PERSONNALISATION DE L'ÉTOILE
// ==========================================

function renderStarSettings() {

    document.getElementById("starName").value =
        solarSystem.star.name;

    document.getElementById("starType").value =
        solarSystem.star.type;

    document.getElementById("starColor").value =
        solarSystem.star.color;

    document.getElementById("starSize").value =
        solarSystem.star.size;

    document.getElementById("starSizeValue").textContent =
        solarSystem.star.size + " px";

}


// ==========================================
// RENDU GÉNÉRAL
// ==========================================

function renderAll() {

    renderPlanets();

    renderStarSettings();

    renderSolarView();

}


// ==========================================
// INTERACTION AVEC LES ORBITES
// ==========================================

let isDragging = false;
let chaos = 0;

let lastMouseX = 0;
let lastMouseY = 0;


// Calcul des vitesses
function updateOrbitSpeeds() {


    
    // Accélération des orbites
    const orbits = solarView.querySelectorAll(".orbit");

    orbits.forEach(orbit => {

        const baseSpeed = Number(orbit.dataset.baseSpeed);

        const newSpeed = baseSpeed / (1 + chaos);

        orbit.style.animationDuration = newSpeed + "s";

    });


    // Accélération du ciel étoilé
    const starLayers = document.querySelectorAll(".star-layer");

    const starSpeeds = {
        far: 100,
        middle: 65,
        near: 40
    };

    starLayers.forEach(layer => {
    const baseSpeed = starSpeeds[
        [...layer.classList].find(name => starSpeeds[name])
    ];

    const newSpeed = Math.max(baseSpeed / (1 + chaos * 2), 2.5);

    layer.style.animationDuration = newSpeed + "s";
});
updateChaosEyes();
}


// Début du mouvement
solarView.addEventListener("pointerdown", event => {

    if (event.button !== 0) return;

    // Ne pas déclencher le déplacement sur le Soleil ou son menu
    if (event.target.closest("#starVisual, #starMenu")) return;

    isDragging = true;

    lastMouseX = event.clientX;
    lastMouseY = event.clientY;

    solarView.classList.add("is-pressed");

});


// Mouvement de la souris
document.addEventListener("pointermove", event => {

    if (!isDragging) return;

    const dxMouse = event.clientX - lastMouseX;
    const dyMouse = event.clientY - lastMouseY;

    const movement = Math.sqrt(
        dxMouse * dxMouse + dyMouse * dyMouse
    );

    lastMouseX = event.clientX;
    lastMouseY = event.clientY;

    // Accélération progressive
    if (movement > 8) {

        chaos = Math.min(chaos + 0.15, 8);

    }

    const starRect = starVisual.getBoundingClientRect();

    const centerX = starRect.left + starRect.width / 2;
    const centerY = starRect.top + starRect.height / 2;

    const dx = event.clientX - centerX;
    const dy = event.clientY - centerY;

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance !== 0) {

        const directionX = -dx / distance;
        const directionY = -dy / distance;

        const orbits = solarView.querySelectorAll(".orbit");

        orbits.forEach((orbit, index) => {

            // Plus le curseur est proche du Soleil,
            // moins le décalage est important.
            const influence = Math.min(distance / 200, 1);

            const force = (index + 1) * 30 * influence;

            const x = directionX * force;
            const y = directionY * force;

            orbit.style.translate = `${x}px ${y}px`;

        });

    }

    updateOrbitSpeeds();

});


// Retour progressif à la vitesse normale
function recoverSpeed() {

    if (isDragging) return;

    chaos = Math.max(chaos - 0.02, 0);

    updateOrbitSpeeds();

    if (chaos > 0) {
        requestAnimationFrame(recoverSpeed);
    }

}


// Fin du mouvement
function stopDragging() {

    if (!isDragging) return;

    isDragging = false;

    solarView.classList.remove("is-pressed");

    updateChaosEyes();

    const orbits = solarView.querySelectorAll(".orbit");

    orbits.forEach(orbit => {

        orbit.style.translate = "0px 0px";

        orbit.style.transition =
            "translate 0.8s cubic-bezier(0.2, 0.8, 0.3, 1)";

    });

    requestAnimationFrame(recoverSpeed);

}

document.addEventListener("pointerup", stopDragging);
document.addEventListener("pointercancel", stopDragging);


// ==========================================
// FENÊTRE DE CRÉATION ET MODIFICATION
// ==========================================

function openPlanetModal() {

    if (solarSystem.planets.length >= 10) return;

    editingPlanetId = null;

    starMenu.classList.add("hidden");

    // Préparer le formulaire
    document.getElementById("planetName").value = "";
    document.getElementById("planetType").value = "Tellurique";
    document.getElementById("planetColor").value = "#548cff";
    document.getElementById("planetSize").value = 30;

    // Changer le titre et le bouton
    planetModal.querySelector("h2").textContent =
        "Nouvelle planète";

    document.getElementById("confirmBtn").textContent =
        "Créer";

    planetModal.showModal();

}


// Ouvrir une planète en mode modification
function openEditPlanetModal(id) {

    const planet = solarSystem.planets.find(
        planet => planet.id === id
    );

    if (!planet) return;

    editingPlanetId = id;

    // Remplir les champs avec les données existantes
    document.getElementById("planetName").value =
        planet.name;

    document.getElementById("planetType").value =
        planet.type;

    document.getElementById("planetColor").value =
        planet.color;

    document.getElementById("planetSize").value =
        planet.size;

    // Changer le titre et le bouton
    planetModal.querySelector("h2").textContent =
        "Modifier la planète";

    document.getElementById("confirmBtn").textContent =
        "Enregistrer";

    planetModal.showModal();

}


// Fermer la fenêtre
function closePlanetModal() {

    if (planetModal.open) {
        planetModal.close();
    }

    editingPlanetId = null;

}


// Boutons
addPlanetBtn.addEventListener("click", openPlanetModal);

document.getElementById("cancelBtn")
    .addEventListener("click", closePlanetModal);

document.getElementById("confirmBtn")
    .addEventListener("click", addPlanet);

// ==========================================
// NOM DU SYSTÈME
// ==========================================

document.getElementById("systemName")
    .addEventListener("input", event => {

        solarSystem.name = event.target.value;

        saveSolarSystem();

    });


// ==========================================
// MODIFICATION DE L'ÉTOILE
// ==========================================

document.getElementById("starName")
    .addEventListener("input", event => {

        solarSystem.star.name = event.target.value;

        saveSolarSystem();

    });


document.getElementById("starType")
    .addEventListener("change", event => {

        solarSystem.star.type = event.target.value;

        saveSolarSystem();

        renderSolarView();

    });


document.getElementById("starColor")
    .addEventListener("input", event => {

        solarSystem.star.color = event.target.value;

        saveSolarSystem();

        renderSolarView();

    });


document.getElementById("starSize")
    .addEventListener("input", event => {

        solarSystem.star.size = Number(event.target.value);

        document.getElementById("starSizeValue").textContent =
            solarSystem.star.size + " px";

        renderSolarView();

        saveSolarSystem();

    });


// ==========================================
// MENU DU SOLEIL
// ==========================================

// Ouvrir ou fermer le menu
starVisual.addEventListener("click", event => {

    event.stopPropagation();

    starMenu.classList.toggle("hidden");

});

// Fermer le menu si on clique à l'extérieur
document.addEventListener("click", event => {

    if (
        !event.target.closest("#starMenu") &&
        !event.target.closest("#starVisual")
    ) {

        starMenu.classList.add("hidden");

    }

});

// Personnaliser l'étoile
document.getElementById("editStarBtn")
    .addEventListener("click", () => {

        starMenu.classList.add("hidden");

        starModal.showModal();

    });


// Fermer la personnalisation
document.getElementById("closeStarModal")
    .addEventListener("click", () => {

        starModal.close();

    });


// ==========================================
// PANNEAU DES PLANÈTES
// ==========================================

// Ouvrir les cartes
function openPlanetDrawer() {

    planetDrawer.classList.remove("hidden");

    starMenu.classList.add("hidden");

}


// Fermer les cartes
function closePlanetDrawer() {

    planetDrawer.classList.add("hidden");

}


// Ouvrir ou fermer avec la boussole
function togglePlanetDrawer() {

    if (planetDrawer.classList.contains("hidden")) {

        openPlanetDrawer();

    } else {

        closePlanetDrawer();

    }

}


// Bouton boussole
document.getElementById("planetBubble")
    .addEventListener("click", togglePlanetDrawer);


// Bouton "Gérer les planètes"
document.getElementById("openPlanetDrawerBtn")
    .addEventListener("click", openPlanetDrawer);


// Bouton croix
document.getElementById("closePlanetDrawer")
    .addEventListener("click", closePlanetDrawer);

// ==========================================
// INITIALISATION
// ==========================================

loadSolarSystem();
