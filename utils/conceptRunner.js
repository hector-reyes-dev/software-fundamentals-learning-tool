const fs = require('fs').promises;
const path = require('path');

async function listConcepts(conceptsDir) {
  try {
    const entries = await fs.readdir(conceptsDir);
    const concepts = [];
    
    for (const entry of entries) {
      const entryPath = path.join(conceptsDir, entry);
      const stat = await fs.stat(entryPath);
      
      if (stat.isDirectory() && entry.match(/^\d{8}-/)) {
        const [dateStr, ...nameParts] = entry.split('-');
        const year = dateStr.slice(0, 4);
        const month = dateStr.slice(4, 6);
        const day = dateStr.slice(6, 8);
        const conceptDate = `${year}-${month}-${day}`;
        
        concepts.push({
          name: nameParts.join('-'),
          date: conceptDate,
          folder: entry,
          path: entryPath
        });
      }
    }
    
    return concepts.sort((a, b) => a.date.localeCompare(b.date));
  } catch (error) {
    console.error('Error al listar conceptos:', error.message);
    return [];
  }
}

async function runConcept(conceptsDir, conceptName) {
  const concepts = await listConcepts(conceptsDir);
  const concept = concepts.find(c => 
    c.name === conceptName || 
    c.folder === conceptName
  );
  
  if (!concept) {
    throw new Error(`Concepto "${conceptName}" no encontrado`);
  }
  
  console.log(`\n📖 Ejecutando: ${concept.name}`);
  console.log(`📅 Fecha: ${concept.date}\n`);
  
  // Mostrar README
  const readmePath = path.join(concept.path, 'README.md');
  try {
    const readme = await fs.readFile(readmePath, 'utf8');
    console.log('📋 Descripción del concepto:');
    console.log('─'.repeat(50));
    console.log(readme);
    console.log('─'.repeat(50));
  } catch (error) {
    console.log('⚠️  README.md no encontrado');
  }
  
  // Ejecutar ejercicio
  const exercisePath = path.join(concept.path, 'exercise.js');
  try {
    console.log('\n🏃‍♂️ Ejecutando ejercicio...');
    console.log('═'.repeat(50));
    require(exercisePath);
    console.log('═'.repeat(50));
  } catch (error) {
    console.error('❌ Error al ejecutar ejercicio:', error.message);
  }
}

module.exports = { listConcepts, runConcept };