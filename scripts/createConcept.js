const fs = require('fs').promises;
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise(resolve => rl.question(prompt, resolve));
}

function formatDate(date) {
  return date.toISOString().split('T')[0].replace(/-/g, '');
}

function createReadmeTemplate(conceptName, description) {
  return `# ${conceptName.charAt(0).toUpperCase() + conceptName.slice(1)}

## Descripción

${description}

## Conceptos Clave

- Concepto 1: Explicación
- Concepto 2: Explicación
- Concepto 3: Explicación

## Ejemplos

\`\`\`javascript
// Ejemplo básico
console.log('Ejemplo de ${conceptName}');
\`\`\`

## Recursos Adicionales

- [Documentación oficial](https://developer.mozilla.org/)
- [Artículo relacionado](#)

## Ejercicio

Ver \`exercise.js\` para el ejercicio práctico de este concepto.
`;
}

function createExerciseTemplate(conceptName) {
  const today = new Date().toISOString().split('T')[0];
  return `/**
 * Ejercicio: ${conceptName.charAt(0).toUpperCase() + conceptName.slice(1)}
 * Fecha: ${today}
 * 
 * Instrucciones:
 * 1. Completa las funciones marcadas con TODO
 * 2. Ejecuta el archivo para ver los resultados
 * 3. Experimenta con diferentes casos de prueba
 */

console.log('🎯 Ejercicio: ${conceptName}');
console.log('─'.repeat(30));

// TODO: Implementa tu ejercicio aquí
function ejemplo${conceptName.charAt(0).toUpperCase() + conceptName.slice(1)}() {
  console.log('Implementa tu ejercicio de ${conceptName} aquí');
  
  // Ejemplo de implementación
  const resultado = 'Resultado del ejercicio';
  console.log('✅ Resultado:', resultado);
  
  return resultado;
}

// Ejecutar el ejercicio
ejemplo${conceptName.charAt(0).toUpperCase() + conceptName.slice(1)}();

// TODO: Agrega casos de prueba adicionales
console.log('\n🧪 Casos de prueba:');
console.log('Agrega tus propios casos de prueba aquí');

console.log('\n✨ ¡Ejercicio completado!');
`;
}

async function createConcept() {
  try {
    console.log('🚀 Creador de Conceptos de Software Fundamentals\n');
    
    const conceptName = await question('📝 Nombre del concepto (ej: variables, functions): ');
    const description = await question('📋 Descripción breve del concepto: ');
    const useToday = await question('📅 ¿Usar fecha de hoy? (y/n): ');
    
    let date;
    if (useToday.toLowerCase() === 'y' || useToday.toLowerCase() === 'yes') {
      date = new Date();
    } else {
      const dateInput = await question('📅 Fecha (YYYY-MM-DD): ');
      date = new Date(dateInput);
    }
    
    const folderName = `${formatDate(date)}-${conceptName}`;
    const conceptPath = path.join(__dirname, '..', 'concepts', folderName);
    
    // Crear directorio
    await fs.mkdir(conceptPath, { recursive: true });
    
    // Crear README.md
    const readmeContent = createReadmeTemplate(conceptName, description);
    await fs.writeFile(path.join(conceptPath, 'README.md'), readmeContent);
    
    // Crear exercise.js
    const exerciseContent = createExerciseTemplate(conceptName);
    await fs.writeFile(path.join(conceptPath, 'exercise.js'), exerciseContent);
    
    console.log(`\n✅ Concepto "${conceptName}" creado exitosamente!`);
    console.log(`📁 Ubicación: concepts/${folderName}`);
    console.log(`\n🏃‍♂️ Para ejecutar: npm start ${conceptName}`);
    
  } catch (error) {
    console.error('❌ Error al crear concepto:', error.message);
  } finally {
    rl.close();
  }
}

createConcept();