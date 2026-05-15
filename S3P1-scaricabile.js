/* ESERCIZIO 1
 Scrivi una funzione chiamata "crazySum" che riceve due numeri interi come parametri.
 La funzione deve ritornare la somma di quei due valori, ma se il loro valore è lo stesso allora deve ritornare la loro somma moltiplicata per 3.
*/

/* function crazySum(a, b) {
    if (a === b) {
        return (a + b) * 3;
    } else {
        return a + b;
    }
}

console.log(crazySum(4, 4)); */

/* ESERCIZIO 2
 Scrivi una funzione chiamata "boundary", che accetta un numero intero come parametro e ritorna true se tale parametro è incluso tra 20 e 100 (incluso) o se è esattamente uguale a 400.
*/

/* function boundary(numero) {
    if((numero >= 20 && numero <= 100) || (numero === 400)) {
        return true
    } else {
        return false
    }
}

console.log(boundary(49))
 */
/* ESERCIZIO 3
 Scrivi una funzione chiamata "reverseString", che accetta una stringa come parametro e la ritorna invertita (es.: EPICODE => EDOCIPE).
*/
/* let stringa = "epicode";
function reverseString(str) {
    let stringaInversa = stringa.split("").reverse().join("");
    return stringaInversa;
}
console.log(reverseString(stringa)) */

/* ESERCIZIO 4
 Scrivi una funzione chiamata "upperFirst", che accetta una stringa come parametro e la ritorna rendendo maiuscola ogni lettera iniziale di ogni parola.
*/
/* let parole = "ciao a tutti";


function upperFirst(str) {
    let risultato = [];

    for ( let parola of str.split(" ")) {
       parola = parola[0].toUpperCase() + parola.slice(1);
         risultato.push(parola);
    }
    return risultato.join(" ");
    
}

console.log(upperFirst(parole)); */


/* ESERCIZIO 5
 Scrivi una funzione chiamata "giveMeRandom", che accetta come parametro un numero chiamato n e ritorna un array contenente n numeri random contenuti tra 0 e 10.
*/

/* function giveMeRandom(n) {
    let arrayRandom = [];
    for (let i=0; i < n; i++) {
        let numeroRandom = Math.floor(Math.random() * 11);
        arrayRandom.push(numeroRandom);
    }
    return arrayRandom;
}
console.log(giveMeRandom(5)); */

//EXTRA:
/* ESERCIZIO 1
 Scrivi una funzione chiamata "area" che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/

/* function area(l1, l2) {
    return l1 * l2;
}
console.log(area(23, 24)); */

/* ESERCIZIO 2
 Scrivi una funzione chiamata "crazyDiff" che calcola la differenza assoluta tra un numero fornito e 19.
 Se il valore calcolato è più grande di 19, la funzione deve tornare tale risultato moltiplicato per 3.
*/

/* function crazyDiff(numero) {
    let numeroDefinito = 19;
    if (numero - numeroDefinito > numeroDefinito) {
        return numero * 3;
    } else {
        return numero;
    }
}
console.log(crazyDiff(40)); */


/* ESERCIZIO 3
 Scrivi una funzione chiamata "codify" che accetta una stringa come parametro.
 La funzione deve aggiungere la parola "code" all'inizio della stringa fornita e ritornare il risultato, ma se la stringa fornita comincia proprio con "code" allora deve ritornarla senza modifiche.
*/

/* function codify (str) {
    let parola = "code";
    if ( !str.startsWith(parola)) {
        return parola + str;
    } else {
        return str;
    }
}

console.log(codify("code")); */

/* ESERCIZIO 4
 Scrivi una funzione chiamata "check3and7" la quale accetta un numero intero positivo come parametro.
 La funzione deve controllare che tale parametro sia un multiplo di 3 o di 7, e in tal caso tornare true; altrimenti deve tornare false.
 SUGGERIMENTO: operatore modulo
*/

/* function check3and7(numero) {
    if (numero %3 ===0 || numero %7 ===0) {
        return true;
    } else {
        return false;
    }
}
console.log(check3and7(5)); */

/* ESERCIZIO 5
 Scrivi una funzione chiamata "cutString", che accetta una stringa come parametro e la ritorna senza il primo e l'ultimo carattere.
*/
/* let parola = "epicode";
function cutString(str) {
    let parolaTagliata = str.slice(1, -1);
    return parolaTagliata
}
console.log(cutString(parola)); */