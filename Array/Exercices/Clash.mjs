class Clash {
    constructor() {
        // Le constructeur peut rester vide pour l'instant
    }

    /**
     * Somme de Deux Nombres
     */
    sum(a, b) {
        return a + b;
    }

    /**
     * Le plus grand nombre entre deux nombres
     */
    max(a, b) {
        if (a > b) {
            console.log("A est la plus grande valeur");
            return a;
        } else if (a < b) {
            console.log("B est la plus grande valeur");
            return b;
        } else {
            console.log("Les valeurs sont identiques");
            return a; // ou b, puisque ils sont égaux
        }
    }

    /**
     * Factorielle : Calcule la factorielle d'un nombre entier n
     * 0! = 1
     * 1! = 1
     * 2! = 2 * 1 = 2
     * 3! = 3 * 2 * 1 = 6
     * 4! = 4 * 3 * 2 * 1 = 24
     * 5! = 5 * 4 * 3 * 2 * 1 = 120
     */
    factoriel(n) {
        // Vérification des erreurs
        if (typeof n !== 'number' || !Number.isInteger(n) || n < 0) {
            throw new Error("N doit être un entier positif ou nul");
        }
        
        // Cas de base : 0! = 1
        if (n === 0) {
            return 1;
        }
        
        // Calcul itératif
        let result = 1;
        for (let i = 1; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    /**
     * Affiche les factorielles de 0 à 8
     */
    afficherMultiples() {
        for (let n = 0; n <= 8; n++) {
            console.log(`${n}! = ${this.factoriel(n)}`);
        }
    }
}

// Test de la classe
const code = new Clash();

// Test de la somme
const sum = code.sum(8, 7);
console.log("Somme:", sum);

// Test du maximum
const max = code.max(4, 6);
console.log("Maximum:", max);

// Test de factoriel simple
const factoriel4 = code.factoriel(4);
console.log("4! =", factoriel4);

// Test de l'affichage des multiples
console.log("\nFactoriels de 0 à 8:");
code.afficherMultiples();

// Test de la gestion d'erreurs
try {
    console.log(code.factoriel(-1)); // Devrait lancer une erreur
} catch (error) {
    console.error("Erreur attendue:", error.message);
}

try {
    console.log(code.factoriel(3.14)); // Devrait lancer une erreur
} catch (error) {
    console.error("Erreur attendue:", error.message);
}



