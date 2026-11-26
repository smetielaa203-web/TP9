        tabFormations = [
            {nom: "Les bases de HTML & CSS", duree: 3, prix: 350},
            {nom: "Fondements de Javascript", duree: 3, prix: 550},
            {nom: "Développement Angular", duree: 5, prix: 850},
            {nom: "Node JS pour les débutants", duree: 4, prix: 900},
            {nom: "PHP de A à Z", duree: 4, prix: 600}
        ]
        function afficherFormations() {
            let t = document.createElement("table");
            t.className = "table table-bordered";
            let h = t.createTHead();
            let b = t.createTBody();

            let tr = h.insertRow();
            ["Nom", "Durée(jours)", "Prix(DT)", "Supprimer"].forEach(titre => {
                let th = document.createElement("th");
                th.textContent = titre;
                tr.appendChild(th);
            });

            tabFormations.forEach((f, index) => {
                let ligne = b.insertRow();
                ligne.insertCell().textContent = f.nom;
                ligne.insertCell().textContent = f.duree;
                ligne.insertCell().textContent = f.prix;

                let btn = document.createElement("button");
                btn.className = "btn btn-danger btn-sm";
                btn.innerHTML = '<i class="bi bi-trash"></i>';

                btn.onclick = () => {
                    tabFormations.splice(index, 1);  // 1. supprime du tableau de données
                    afficherFormations();            // 2. réaffiche le tableau HTML
                };

                ligne.insertCell().appendChild(btn);
            });

            document.body.appendChild(t);
        }

afficherFormations();