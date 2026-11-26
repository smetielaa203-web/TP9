 let tabVoitures = [
            {marque: "Ford", couleur: "vert", nbKm: 8000, anneeCirculation: 2026},
            {marque: "Renault", couleur: "rouge", nbKm: 120000, anneeCirculation: 2019},
            {marque: "Peugeot", couleur: "rouge", nbKm: 230000, anneeCirculation: 2014},
            {marque: "Peugeot", couleur: "rouge", nbKm: 70000, anneeCirculation: 2021},
            {marque: "Ford", couleur: "bleu", nbKm: 215000, anneeCirculation: 2015},
            {marque: "Ford", couleur: "bleu", nbKm: 180000, anneeCirculation: 2016}
        ]
        function infosVoitures() {
            // Affichage des voitures
            console.log(tabVoitures)
            // Nombre de voitures rouges
            let nbRouges = tabVoitures.filter(v => v.couleur === "rouge").length;
            console.log(nbRouges)
            // L'année de circulation de la première voiture qui roule plus de 200 000km
            let a = tabVoitures.find(v => v.nbKm > 200000)
            if (a) {    
                console.log(a.anneeCirculation)
            }
            else {
                console.log("Aucune voiture ne roule plus de 200000 Km")
            }
            // La marque et l'année de circulation de la plus vieille voiture du parc
            let plusAncienne = tabVoitures.reduce((acc, v) => v.anneeCirculation < acc.anneeCirculation ? v : acc)
            console.log(plusAncienne.marque, plusAncienne.anneeCirculation)
            // Les Ford bleurs avec un nombre de Km en miles
            let fordBleues = tabVoitures
                .filter(v => v.marque === "Ford" && v.couleur === "bleu")
                .map(v => ({ ...v, miles: (v.nbKm / 1.609).toFixed(3) }))

            console.log(fordBleues)
        }
        window.onload = infosVoitures