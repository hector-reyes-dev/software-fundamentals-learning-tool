const miArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Función 1: Analiza esta función
function obtenerPrimerElemento(arr) {
  return arr[0];
}

// Función 2: Analiza esta función
function encontrarNumero(arr, numero) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === numero) {
      return true;
    }
  }
  return false;
}

// Función 3: Analiza esta función
function imprimirPares(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      console.log(arr[i], arr[j]);
    }
  }
}
