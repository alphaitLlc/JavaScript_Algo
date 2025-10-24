class Algo {
  constructor() {
    this.value = Array.from({ length: 100 }, (_, i) => i + 1);
    this.num = 0; // Peut servir pour suivre une position ou un compteur
  }

  /**
   * Affiche les 10 premières valeurs numériques et les ajoute au tableau.
   */
  affichageSuivant() {
    const count = 10;

    console.log('Affichage de 10 valeurs numériques :');
    for (let i = 1; i <= count; i++) {
      console.log('Valeur numérique', i);
      this.value.push(i);
    }

    console.log('Tableau après ajout :', this.value);
  }

  /**
   * Affiche toutes les valeurs du tableau avec leurs indices.
   */
  displayValuesOfArray() {
    if (this.value.length === 0) {
      console.log('Le tableau est vide.');
      return;
    }

    console.log('Valeurs dans le tableau :', this.value.join(', '));

    this.value.forEach((val, index) => {
      console.log(`Valeur à l'index ${index} : ${val}`);
    });
  }

  /**
   * Calcule et affiche la somme des valeurs du tableau.
   */
  calculateSum() {
    const sum = this.value.reduce((acc, curr) => acc + curr, 0);
    console.log('La somme des valeurs numériques est :', sum);
  }

  /**
   * Affiche l'inverse (ordre inversé) des valeurs du tableau.
   */
  displayInverseValue() {
    if (this.value.length === 0) {
      throw new Error("Le tableau est vide.");
    }

    console.log('Valeurs inversées :');
    for (let i = this.value.length - 1; i >= 0; i--) {
      console.log(`Index ${i} : ${this.value[i]}`);
    }
  }

displayMiddle() {
  if (this.value.length === 0) {
    console.log("Le tableau est vide.");
    return;
  }

  const midIndex = Math.floor(this.value.length / 2);

  // Si le tableau a une longueur paire, afficher les deux éléments du milieu
  if (this.value.length % 2 === 0) {
    console.log(
      `Les deux valeurs du milieu sont : ${this.value[midIndex - 1]} et ${this.value[midIndex]}`
    );
  } else {
    console.log(`La valeur du milieu est : ${this.value[midIndex]}`);
  }
}

partialDisplay() {
  if (this.value.length === 0) {
    throw new Error('Le tableau est vide !');
  }

  console.log("Nombres pairs dans le tableau :");
  this.value.forEach((val, i) => {
    if (val % 2 === 0) {
      console.log(`Index ${i} → ${val}`);
    }
  });
}

// Search  Min
searchMin (){
  if (this.value.length === 0) {
    throw new Error('Le tableau est vide !');
    }else {
      let min = this.value[0];
      for (let i = 1; i < this.value.length; i++) {
        if (this.value[i] < min) {
          min = this.value[i];
          }
          }
          return min;
    }
}

// Search Max 
 searchMax(array){
  if (arraylength === 0) {
    throw new Error('Le tableau est vide !');
    }else {
      let max = this.value.length - 1;
     for(let i = 0; i < this.value.length; i++){
      if(this.value[i] > this.value[max]){
        max = i;
        }
        }
        return this.value[max];
        }
        }
}


const algoInstance = new Algo();
algoInstance.affichageSuivant();            // Affiche et ajoute 10 valeurs
algoInstance.displayValuesOfArray();        // Affiche les valeurs du tableau
algoInstance.calculateSum();                // Calcule la somme
algoInstance.displayInverseValue();         // Affiche le tableau en ordre inverse
algoInstance.displayMiddle();
algoInstance.partialDisplay();

console.log(algoInstance.searchMin()) ;  
console.log(algoInstance.searchMax());