import { error } from "console";

class CRUD {
    constructor() {
        this.value = new Array(0);
    }

    // Insertion au début
    startInsertion(element) {
        const newArray = new Array(this.value.length + 1);
        newArray[0] = element;
        for (let i = 0; i < this.value.length; i++) {
            newArray[i + 1] = this.value[i];
        }
        this.value = newArray;
    }

    // Insertion à la fin
    endInsertion(element) {
        const newArray = new Array(this.value.length + 1);
        let i = 0;
        while (i < this.value.length) {
            newArray[i] = this.value[i];
            i++;
        }
        newArray[i] = element;
        this.value = newArray;
    }

    // Insertion à une position donnée
    insertByPosition(element, position) {
        if (position > this.value.length || position < 0) {
            throw new Error("Wrong input");
        }

        const newArray = new Array(this.value.length + 1);
        for (let i = 0; i < newArray.length; i++) {
            if (i === position) {
                newArray[i] = element;
            } else if (i < position) {
                newArray[i] = this.value[i];
            } else {
                newArray[i] = this.value[i - 1];
            }
        }
        this.value = newArray;
    }

    // Afficher un élément à un index
    affichage(index) {
        if (this.value.length === 0) {
            throw new Error("Nothing inside the array");
        }
        if (index < 0 || index >= this.value.length) {
            throw new Error("Index out of bounds");
        }

        console.log(this.value[index]);
    }

    // Modifier un élément
    update(index, element) {
        if (index < 0 || index >= this.value.length) {
            throw new Error("Index out of bounds");
        }
        this.value[index] = element;
    }

    // Supprimer un élément
    delete(index) {
        if (index < 0 || index >= this.value.length) {
            throw new Error("Index out of bounds");
        }
        this.value.splice(index, 1);
    }

   deleteStart() {
    if (this.value.length === 0) {
        throw new Error('The array is empty!');
    } else {
        const newArray = new Array(this.value.length - 1);
        for (let i = 1; i < this.value.length; i++) {
            newArray[i - 1] = this.value[i];
        }
        this.value = newArray;
    }
}

deleteEnd() {
    if (this.value.length === 0) {
        throw new Error('The array is empty!');
    } else {
        const newArray = new Array(this.value.length - 1);
        for (let i = 0; i < this.value.length - 1; i++) {
            newArray[i] = this.value[i];
        }
        this.value = newArray;
    }
}
  // Supprimer un élément à une position donnée
  deleteAtPosition(position) {
    if (position >= this.value.length || position < 0) {
        throw new Error("Wrong input");
    }

    const newArray = new Array(this.value.length - 1);
    for (let i = 0; i < this.value.length; i++) {
        if (i < position) {
            newArray[i] = this.value[i];
        } else if (i > position) {
            newArray[i - 1] = this.value[i];
        }
        // On ne copie pas l'élément à la position supprimée (i === position)
    }
    this.value = newArray;
}



    // Supprimer un élément à une position donnée
    deleteAtPosition(position) {
        if (position < 0 || position >= this.value.length) {
            throw new Error("Wrong input");
        }

        const newArray = new Array(this.value.length - 1);
        for (let i = 0, j = 0; i < this.value.length; i++) {
            if (i === position) continue; // on saute l'élément à supprimer
            newArray[j] = this.value[i];
            j++;
        }
        this.value = newArray;
    } 

}


const arrayCRUD = new ArrayCRUD();

arrayCRUD.startInsertion(1);  // [1]
// arrayCRUD.deleteStart();
arrayCRUD.startInsertion(2);  // [2, 1]
arrayCRUD.startInsertion(3);  // [3, 2, 1]
arrayCRUD.endInsertion(5);    // [3, 2, 1, 5]
arrayCRUD.deleteEnd();
  arrayCRUD.deleteAtPosition(2);
arrayCRUD.insertByPosition(99, 2); // [3, 2, 99, 1, 5]
console.log(arrayCRUD.value); // [3, 2, 99, 1, 5]
arrayCRUD.console.lo(deleteAtPosition())
arrayCRUD.affichage(2);       
arrayCRUD.update(2, 42);      // Change 99 → 42
arrayCRUD.affichage(2);       // Affiche : 42
arrayCRUD.delete(2);          // Supprime l'élément 42
console.log(arrayCRUD.value); // [3, 2, 1, 5]

