fetch("data/models.json")
    .then(response => response.json())
    .then(data => {

        const modelList = document.querySelector("#modelList");

        data.models.forEach(model => {

            const carte = document.createElement("article");

            carte.className = "model-card";

            carte.innerHTML = `
                <h3>${model.name}</h3>
                <p>${model.description}</p>
                <button>Choisir ce système</button>
            `;

            const bouton = carte.querySelector("button");

            bouton.addEventListener("click", () => {

                localStorage.setItem(
                    "solarCreator",
                    JSON.stringify(model)
                );

                window.location.href = "index.html";

            });

            modelList.appendChild(carte);

        });

    })
    .catch(error => {
        console.error("Erreur de chargement des modèles :", error);
    });