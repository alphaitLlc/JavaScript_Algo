import { generateRandomArray } from './generator.mjs';

class Sortable {
  constructor() {
    // Tu peux ajouter des propriétés si besoin
  }

  /**
   * Trie un tableau en ordre croissant avec l'algorithme de tri par sélection.
   * @param {number[]} array - Tableau à trier.
   * @returns {number[]} - Tableau trié.
   */
  selectionSort(array) {
    const length = array.length;

    for (let i = 0; i < length - 1; i++) {
      let minIndex = i;

      for (let j = i + 1; j < length; j++) {
        if (array[j] < array[minIndex]) {
          minIndex = j;
        }
      }

      if (minIndex !== i) {
        [array[i], array[minIndex]] = [array[minIndex], array[i]]; 
      }
    }

    return array;
  }
    /**
   * Trie un tableau en ordre croissant avec le tri à bulles.
   * @param {number[]} array - Tableau à trier.
   * @returns {number[]} - Tableau trié.
   */
bubbleSort(array){
    
}


}

// Utilisation
const sortable = new Sortable();
const randomNumbers = generateRandomArray(10, 50);
console.log('Avant tri :', randomNumbers);

const sorted = sortable.selectionSort([...randomNumbers]); // copie pour ne pas modifier l'original
console.log('Après tri  :', sorted);
