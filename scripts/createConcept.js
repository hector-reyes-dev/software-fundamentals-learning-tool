const fs = require("fs").promises;
const path = require("path");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(prompt) {
  return new Promise((resolve) => rl.question(prompt, resolve));
}

function formatDate(date) {
  return date.toISOString().split("T")[0].replace(/-/g, "");
}

function createReadmeTemplate(conceptName, description) {
  return `# ${conceptName.charAt(0).toUpperCase() + conceptName.slice(1)}

## Descripción

${description}

## Ejemplos

\`\`\`javascript
// Ejemplo básico
console.log('Ejemplo de ${conceptName}');
\`\`\`
`;
}

function createExerciseTemplate(conceptName) {
  const today = new Date().toISOString().split("T")[0];
  return `/**
 * Ejercicio: ${conceptName.charAt(0).toUpperCase() + conceptName.slice(1)}
 * Fecha: ${today}
 */

console.log('🎯 Ejercicio: ${conceptName}');
console.log('─'.repeat(30));
`;
}

async function createConcept() {
  try {
    console.log("🚀 Creador de Conceptos de Software Fundamentals\n");

    const conceptName = await question(
      "📝 Nombre del concepto (ej: variables, functions): "
    );
    const description = await question("📋 Descripción breve del concepto: ");
    const useToday = await question("📅 ¿Usar fecha de hoy? (y/n): ");

    let date;
    if (useToday.toLowerCase() === "y" || useToday.toLowerCase() === "yes") {
      date = new Date();
    } else {
      const dateInput = await question("📅 Fecha (YYYY-MM-DD): ");
      date = new Date(dateInput);
    }

    let formatedName = conceptName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

    const folderName = `${formatDate(date)}-${formatedName}`;
    const conceptPath = path.join(__dirname, "..", "concepts", folderName);

    // Crear directorio
    await fs.mkdir(conceptPath, { recursive: true });

    // Crear README.md
    const readmeContent = createReadmeTemplate(conceptName, description);
    await fs.writeFile(path.join(conceptPath, "README.md"), readmeContent);

    // Crear exercise.js
    const exerciseContent = createExerciseTemplate(conceptName);
    await fs.writeFile(path.join(conceptPath, "exercise.js"), exerciseContent);
  } catch (error) {
    console.error("❌ Error al crear concepto:", error.message);
  } finally {
    rl.close();
  }
}

createConcept();
