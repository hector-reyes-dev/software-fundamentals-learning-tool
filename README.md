# Software Fundamentals 🚀

Un proyecto para aprender conceptos fundamentales de ingeniería de software de manera organizada y práctica.

## 🎯 Objetivo

Este proyecto está diseñado para facilitar el aprendizaje diario de conceptos de ingeniería de software mediante:
- Estructura organizada por fechas
- Ejercicios prácticos en JavaScript
- Documentación clara de cada concepto
- Sistema escalable para agregar nuevos temas

## 🚀 Inicio Rápido

```bash
# Ver todos los conceptos disponibles
npm start

# Ejecutar un concepto específico
npm start complejidad-algoritmica

# Crear un nuevo concepto
npm run create-concept
```

## 📁 Estructura del Proyecto

```
software-fundamentals/
├── concepts/           # Conceptos organizados por fecha
│   └── YYYYMMDD-nombre/
│       ├── README.md   # Explicación teórica
│       └── exercise.js # Ejercicio práctico
├── utils/             # Utilidades del proyecto
│   └── conceptRunner.js
├── scripts/           # Scripts de automatización
│   └── createConcept.js
├── index.js          # Punto de entrada principal
├── package.json      # Configuración del proyecto
└── README.md         # Este archivo
```

## 📚 Conceptos Incluidos

Cada concepto incluye:
- **README.md**: Explicación teórica detallada con ejemplos
- **exercise.js**: Ejercicio práctico para aplicar el concepto
- **Recursos**: Enlaces a videos, documentación y material adicional

### Conceptos Actuales:

1. **Complejidad Algorítmica y Notación Big O** (2025-01-17)
   - Análisis de eficiencia de algoritmos
   - Comparación de O(1), O(n) y O(n²)
   - Ejercicios prácticos con medición de tiempos

## 🛠️ Comandos Disponibles

- `npm start` - Mostrar menú de conceptos disponibles
- `npm start [concepto]` - Ejecutar concepto específico
- `npm run create-concept` - Crear nuevo concepto interactivamente

## 📈 Roadmap de Conceptos

- [x] Complejidad Algorítmica y Notación Big O


## 🎯 Ventajas de Esta Estructura

### ✅ Escalabilidad
- Fácil agregar nuevos conceptos con `npm run create-concept`
- Estructura consistente para todos los conceptos
- Organización cronológica automática

### ✅ Claridad
- Nomenclatura clara con fecha y concepto
- Separación entre teoría (README) y práctica (exercise.js)
- Sistema de navegación intuitivo

### ✅ Automatización
- Scripts para crear y ejecutar conceptos
- Conversión automática de nombres a kebab-case
- Templates predefinidos para mantener consistencia
- Sistema de menús interactivo

### ✅ Aprendizaje Efectivo
- Combinación de teoría y práctica
- Ejercicios con casos de prueba
- Medición de rendimiento y análisis

## 🚀 Cómo Usar Este Proyecto

### Para Estudiar un Concepto:
1. Ejecuta `npm start` para ver todos los conceptos
2. Selecciona un concepto específico: `npm start [nombre-concepto]`
3. Lee la explicación teórica que se muestra
4. Analiza el código del ejercicio que se ejecuta
5. Experimenta modificando los ejemplos

### Para Agregar un Nuevo Concepto:
1. Ejecuta `npm run create-concept`
2. Sigue las instrucciones interactivas
3. El sistema automáticamente convertirá el nombre a kebab-case (ej: "Complejidad Algorítmica" → "complejidad-algoritmica")
4. Edita los archivos generados según tus necesidades
5. Prueba el concepto con `npm start [nombre-concepto]`

## 🎓 Enfoque Pedagógico

Este proyecto está diseñado para desarrolladores que buscan:
- **Fundamentos sólidos**: Conceptos esenciales de ingeniería de software
- **Aplicación práctica**: Ejercicios en JavaScript para uso real
- **Crecimiento progresivo**: Estructura que permite avanzar paso a paso
- **Referencia rápida**: Documentación clara para consulta futura

## 🤝 Contribuciones

Este es un proyecto personal de aprendizaje, pero las sugerencias son bienvenidas:
- Nuevos conceptos para agregar al roadmap
- Mejoras en los ejercicios existentes
- Optimizaciones en la estructura del proyecto

---

**Autor**: Héctor Reyes  
**Objetivo**: Crecimiento como Product Engineer y Fullstack Developer  
**Stack**: JavaScript, TypeScript, React, Angular, Node.js, NestJS, Next.js

*"El conocimiento de los fundamentos es la base para construir software escalable y eficiente."*