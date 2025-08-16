const fs = require('fs');
const path = require('path');
const { runConcept, listConcepts } = require('./utils/conceptRunner');

class ConceptManager {
  constructor() {
    this.conceptsDir = path.join(__dirname, 'concepts');
  }

  async start() {
    console.log('🚀 Bienvenido a Software Fundamentals\n');
    
    const args = process.argv.slice(2);
    
    if (args.length === 0) {
      await this.showMenu();
    } else {
      const conceptName = args[0];
      await this.runSpecificConcept(conceptName);
    }
  }

  async showMenu() {
    const concepts = await listConcepts(this.conceptsDir);
    
    console.log('📚 Conceptos disponibles:');
    concepts.forEach((concept, index) => {
      console.log(`${index + 1}. ${concept.name} (${concept.date})`);
    });
    
    console.log('\n💡 Uso:');
    console.log('  npm start [nombre-concepto]  - Ejecutar concepto específico');
    console.log('  npm run create-concept       - Crear nuevo concepto');
    console.log('\n🔥 Último concepto:', concepts[concepts.length - 1]?.name || 'Ninguno');
  }

  async runSpecificConcept(conceptName) {
    try {
      await runConcept(this.conceptsDir, conceptName);
    } catch (error) {
      console.error('❌ Error:', error.message);
      process.exit(1);
    }
  }
}

const manager = new ConceptManager();
manager.start().catch(console.error);