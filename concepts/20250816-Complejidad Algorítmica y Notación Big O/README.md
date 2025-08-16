# Complejidad Algorítmica y Notación Big O

## Descripción

La Notación Big O es fundamental para medir la eficiencia de un algoritmo, describiendo cómo el tiempo de ejecución o el uso de memoria aumentan a medida que crece el tamaño de la entrada de datos. No se trata de medir segundos exactos, sino de entender la tendencia de crecimiento. Para un desarrollador Full Stack JavaScript, comprender si una función es O(1) (constante), O(n) (lineal) o O(n^2) (cuadrática) es vital. Este conocimiento te permite escribir código escalable y optimizado, ya sea para manipular eficientemente el DOM en el frontend o para manejar grandes volúmenes de datos en un servidor Node.js. Identificar un cuello de botella O(n^2) y refactorizarlo a O(n) puede ser la diferencia entre una aplicación web ágil y una que se vuelve inutilizable bajo carga real.

---

### **Recurso de Estudio**

- **Video:** [Notación Big O en 3 Minutos](https://www.youtube.com/watch?v=8biQkAh-LpQ)
- **Duración:** 3:07

---

### **Ejercicio Práctico**

Analiza las siguientes funciones en JavaScript para determinar su complejidad temporal (Big O). Agrega un comentario encima de cada función explicando tu razonamiento y la notación correspondiente (ej. `// O(1) - Acceso directo`).

### **Código Inicial**

```javascript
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
```

http://googleusercontent.com/youtube_content/0
