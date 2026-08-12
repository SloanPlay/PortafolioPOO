import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "if-switch-v2",
    order: 1,
    slug: "if-switch-v2",
    title: "if-switch-v2",
    repository: "https://github.com/SloanPlay/if-switch-v2",
    category: "condicionales",
    stage: "01_fundamentos",
    description:
      "Ejercicios orientados al uso de estructuras condicionales y selección mediante switch, aplicando decisiones a situaciones como operaciones matemáticas, opciones de menú y selección de diferentes alternativas.",
    objective:
      "Practicar la toma de decisiones en un programa utilizando estructuras if/else y switch para resolver problemas con múltiples caminos de ejecución.",
    technologies: ["C#", ".NET", "Console"],
    concepts: [
      "if / else",
      "switch",
      "entrada por consola",
      "validación",
      "operadores",
      "flujo de ejecución",
    ],
    learned: [
      "Evaluar condiciones simples y compuestas.",
      "Seleccionar entre diferentes opciones con switch.",
      "Leer y validar datos ingresados por el usuario desde la consola.",
    ],
    type: "practice",
  },
  {
    id: "ejercicios-if-for-switch-csharp",
    order: 2,
    slug: "ejercicios-if-for-switch-csharp",
    title: "ejercicios-if-for-switch-csharp",
    repository: "https://github.com/SloanPlay/ejercicios-if-for-switch-csharp",
    category: "condicionales",
    stage: "01_fundamentos",
    description:
      "Colección de ejercicios en C# destinada a reforzar la toma de decisiones mediante estructuras condicionales. Incluye problemas relacionados con clasificación de números, comparaciones, edades, calificaciones, días, ángulos e impuestos.",
    objective:
      "Reforzar la lógica condicional a través de múltiples ejercicios prácticos que requieren análisis y selección de caminos de ejecución.",
    technologies: ["C#", ".NET", "Console"],
    concepts: [
      "condiciones",
      "operadores lógicos",
      "comparación",
      "switch",
      "menús",
      "resolución algorítmica",
    ],
    learned: [
      "Construir expresiones lógicas con operadores AND, OR y NOT.",
      "Clasificar valores numéricos en rangos usando condiciones anidadas.",
      "Implementar menús de opciones simples con switch.",
    ],
    type: "practice",
  },
  {
    id: "ejercicios-ffw",
    order: 3,
    slug: "ejercicios-ffw",
    title: "Ejercicios-FFW",
    repository: "https://github.com/SloanPlay/Ejercicios-FFW",
    category: "ciclos",
    stage: "02_estructuras",
    description:
      "Práctica enfocada en estructuras repetitivas y manejo de datos mediante arreglos. Se trabajaron ciclos for y while, sumatorias, tablas de multiplicar, números pares, promedios, búsqueda y análisis de valores.",
    objective:
      "Dominar el uso de ciclos para procesar datos repetitivos y trabajar con colecciones simples de valores.",
    technologies: ["C#", ".NET", "Console"],
    concepts: [
      "for",
      "while",
      "acumuladores",
      "contadores",
      "arrays",
      "búsqueda",
      "entrada de datos",
    ],
    learned: [
      "Controlar la repetición de bloques de código con ciclos definidos e indefinidos.",
      "Almacenar y recorrer múltiples valores en arreglos.",
      "Buscar elementos y calcular estadísticas básicas sobre conjuntos de datos.",
    ],
    type: "practice",
    extraSections: [
      {
        title: "Ejercicios incluidos",
        content: "[01] Contador simple · [02] Suma de números · [03] Tabla de multiplicar · [04] Números pares · [05] Promedio de notas · [06] Arreglo de números · [07] Mayor y menor · [08] Positivos / negativos / ceros · [09] Búsqueda · [10] Frecuencia",
      },
    ],
  },
  {
    id: "menu-programas",
    order: 4,
    slug: "menu-programas",
    title: "menu-programas",
    repository: "https://github.com/SloanPlay/menu-programas",
    category: "organizacion",
    stage: "03_aplicaciones",
    description:
      "Aplicación de consola que integra numerosos ejercicios bajo un sistema de menús. Los problemas se organizan por categorías y cada ejercicio se encuentra separado en métodos, permitiendo navegar entre condicionales, ciclos, cálculos matemáticos y otros problemas.",
    objective:
      "Aprender a organizar el código mediante métodos y menús de navegación, pasando de programas lineales a aplicaciones estructuradas.",
    technologies: ["C#", ".NET", "Console"],
    concepts: [
      "métodos",
      "modularización",
      "menús",
      "switch",
      "do/while",
      "reutilización",
      "organización del código",
    ],
    learned: [
      "Dividir la lógica del programa en métodos independientes.",
      "Crear menús de navegación que permitan al usuario elegir qué ejecutar.",
      "Reutilizar funciones comunes en diferentes partes de la aplicación.",
    ],
    type: "practice",
  },
  {
    id: "30ejercicios-forms",
    order: 5,
    slug: "30ejercicios-forms",
    title: "30ejerciciosForms",
    repository: "https://github.com/SloanPlay/30ejerciciosForms",
    category: "forms",
    stage: "03_aplicaciones",
    description:
      "Implementación mediante Windows Forms de una colección de 30 ejercicios de programación. Los problemas que originalmente podían resolverse desde consola fueron trasladados hacia una interfaz gráfica, combinando eventos, controles visuales y lógica en C#.",
    objective:
      "Aprender a construir aplicaciones con interfaz gráfica utilizando Windows Forms, conectando la lógica de programación con controles visuales y eventos.",
    technologies: ["C#", ".NET", "Windows Forms", "Visual Studio"],
    concepts: [
      "Windows Forms",
      "event-driven programming",
      "controles",
      "eventos",
      "UI",
      "validación",
      "separación entre interfaz y lógica",
    ],
    learned: [
      "Diseñar formularios con controles como botones, cajas de texto y etiquetas.",
      "Responder a eventos del usuario (clics, cambios de texto, etc.).",
      "Validar entradas del usuario antes de procesarlas.",
      "Separar la lógica de negocio del código de la interfaz gráfica.",
    ],
    type: "practice",
    extraSections: [
      {
        title: "Tipos de problemas incluidos",
        content:
          "Cálculos salariales · Condicionales · Operaciones matemáticas · Ciclos · Cálculos geométricos · Acumuladores · Validación de entradas",
      },
    ],
  },
  {
    id: "programacion-orientada-objetos",
    order: 6,
    slug: "programacion-orientada-objetos",
    title: "programacion-orientada-objetos",
    repository: "https://github.com/SloanPlay/programacion-orientada-objetos",
    category: "poo",
    stage: "04_poo",
    description:
      "Ejercicio dedicado específicamente a implementar los principales conceptos de la Programación Orientada a Objetos. Se modelan vehículos mediante una clase base abstracta y diferentes especializaciones, utilizando herencia, métodos virtuales, sobrescritura, encapsulamiento y asociación entre objetos.",
    objective:
      "Aplicar los cuatro pilares de la POO (abstracción, encapsulamiento, herencia y polimorfismo) en un modelo de vehículos con relaciones entre clases.",
    technologies: ["C#", ".NET", "Console"],
    concepts: [
      "ABSTRACTION",
      "ENCAPSULATION",
      "INHERITANCE",
      "POLYMORPHISM",
      "OVERRIDE",
      "CONSTRUCTORS",
    ],
    learned: [
      "Definir clases abstractas con métodos que las clases derivadas deben implementar.",
      "Proteger atributos con modificadores de acceso y exponerlos mediante propiedades.",
      "Crear jerarquías de clases que compartan comportamiento base y especialicen funciones.",
      "Utilizar composición para relacionar objetos entre sí.",
    ],
    type: "practice",
    featured: true,
  },
  {
    id: "parcial-programacion-orientado-objetos",
    order: 7,
    slug: "parcial-poo",
    title: "parcial-programacion-orientado-objetos",
    repository:
      "https://github.com/SloanPlay/parcial-programacion-orientado-objetos",
    category: "examen",
    stage: "04_poo",
    description:
      "Aplicación desarrollada para resolver el cálculo de nómina semanal de una empresa textil, aplicando clases, propiedades, arreglos, validación de datos y reglas de negocio.",
    objective:
      "Resolver un problema real de negocio aplicando los conceptos de Programación Orientada a Objetos vistos en clase durante la evaluación parcial.",
    technologies: ["C#", ".NET", "Console"],
    concepts: [
      "clases",
      "propiedades",
      "objetos",
      "arreglos",
      "métodos",
      "validación",
      "reglas de negocio",
      "separación de responsabilidades",
    ],
    learned: [
      "Modelar un problema de nómina con clases que representan empleados y reglas de cálculo.",
      "Validar datos de entrada según restricciones del negocio.",
      "Aplicar reglas escalonadas de cálculo (horas normales, dobles y triples).",
      "Calcular impuestos (ISR) y generar un desglose del salario.",
    ],
    type: "exam",
  },
  {
    id: "simulador-automovil",
    order: 8,
    slug: "simulador-automovil",
    title: "SimuladorAutomovil",
    repository: "https://github.com/SloanPlay/SimuladorAutomovil",
    category: "proyecto",
    stage: "05_proyecto",
    description:
      "Simulador gráfico de automóvil desarrollado con C# y Windows Forms. El programa modela diferentes componentes del vehículo mediante objetos independientes y utiliza una interfaz gráfica para representar su comportamiento.",
    objective:
      "Integrar todos los conceptos de POO en una aplicación gráfica completa, demostrando composición, encapsulamiento y programación orientada a eventos.",
    technologies: ["C#", ".NET", "Windows Forms", "Visual Studio"],
    concepts: [
      "ABSTRACTION",
      "ENCAPSULATION",
      "COMPOSITION",
      "EVENTS",
      "TIMERS",
      "CLASSES",
      "OBJECTS",
    ],
    learned: [
      "Diseñar una arquitectura de clases donde un objeto principal contiene y coordina otros objetos.",
      "Utilizar composición (HAS-A) en lugar de herencia para modelar componentes.",
      "Implementar un Timer para actualizar el estado de la simulación en tiempo real.",
      "Conectar la lógica de clases con una interfaz gráfica responsiva.",
    ],
    type: "project",
    featured: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const stages = [
  {
    id: "01_fundamentos",
    title: "Fundamentos y Condicionales",
    explanation: "Primeros pasos en la lógica de programación: entender cómo un programa toma decisiones mediante estructuras condicionales.",
    knowledge: ["Variables y tipos de datos", "Operadores relacionales y lógicos", "Estructuras if / else", "Estructura switch", "Entrada y salida por consola", "Validación básica de datos"],
    repoIds: ["if-switch-v2", "ejercicios-if-for-switch-csharp"],
  },
  {
    id: "02_estructuras",
    title: "Ciclos y Arreglos",
    explanation: "Control de flujo repetitivo y manejo de colecciones de datos para procesar información de forma automatizada.",
    knowledge: ["Ciclo for", "Ciclo while", "Acumuladores y contadores", "Arreglos unidimensionales", "Recorrido y búsqueda en arreglos", "Procesamiento de conjuntos de datos"],
    repoIds: ["ejercicios-ffw"],
  },
  {
    id: "03_aplicaciones",
    title: "Organización y Windows Forms",
    explanation: "Transición desde programas lineales hacia aplicaciones organizadas con métodos, menús e interfaces gráficas.",
    knowledge: ["Métodos y modularización", "Navegación por menús", "Eventos y controles visuales", "Separación de lógica e interfaz", "Validación en formularios"],
    repoIds: ["menu-programas", "30ejercicios-forms"],
  },
  {
    id: "04_poo",
    title: "Programación Orientada a Objetos",
    explanation: "Modelado de problemas mediante clases y objetos, aplicando los cuatro pilares fundamentales de la POO.",
    knowledge: ["Clases y objetos", "Constructores", "Encapsulamiento", "Abstracción", "Herencia", "Polimorfismo"],
    repoIds: ["programacion-orientada-objetos", "parcial-programacion-orientado-objetos"],
  },
  {
    id: "05_proyecto",
    title: "Proyecto Final",
    explanation: "Integración de todos los conocimientos en una aplicación gráfica completa que simula el funcionamiento de un automóvil.",
    knowledge: ["Composición de objetos", "Timer y simulación", "Interfaz gráfica interactiva", "Manejo de estado en tiempo real", "Arquitectura de clases"],
    repoIds: ["simulador-automovil"],
  },
];
