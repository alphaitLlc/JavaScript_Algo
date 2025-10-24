/**
 * Génère un tableau de nombres aléatoires entiers entre 0 et `max` inclus.
 * @param {number} length - Longueur du tableau.
 * @param {number} max - Valeur maximale possible pour chaque nombre.
 * @returns {number[]} - Tableau de nombres aléatoires.
 */
export function generateRandomArray(length, max) {
  return Array.from({ length }, () =>
    Math.floor(Math.random() * (max + 1))
  );
}
