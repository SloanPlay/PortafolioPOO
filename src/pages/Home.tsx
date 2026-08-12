import { useState, useEffect } from "react";
import TerminalPrompt from "../components/retro/TerminalPrompt";
import TerminalWindow from "../components/retro/TerminalWindow";
import RetroWindow from "../components/retro/RetroWindow";
import StatusBadge from "../components/retro/StatusBadge";
import ProjectCard from "../components/portfolio/ProjectCard";
import ConceptCard from "../components/portfolio/ConceptCard";
import LearningPath from "../components/portfolio/LearningPath";
import RepoButton from "../components/portfolio/RepoButton";
import TechBadge from "../components/portfolio/TechBadge";
import { projects } from "../data/projects";
import { Code } from "lucide-react";

export default function Home() {
  const [heroText, setHeroText] = useState("");
  const fullHeroText =
    "> explorando lógica, clases, objetos y aplicaciones";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i <= fullHeroText.length) {
        setHeroText(fullHeroText.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 40);
    return () => clearInterval(timer);
  }, []);

  const fundamentals = projects.filter(
    (p) => p.category === "condicionales"
  );
  const ciclos = projects.filter((p) => p.category === "ciclos");
  const organizacion = projects.filter((p) => p.category === "organizacion");
  const forms = projects.filter((p) => p.category === "forms");
  const pooProjects = projects.filter(
    (p) => p.category === "poo" || p.category === "examen"
  );
  const finalProject = projects.find((p) => p.type === "project");
  const allProjects = projects;

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section
        id="hero"
        className="min-h-[90vh] flex flex-col justify-center px-4 pt-20 pb-12 max-w-6xl mx-auto"
      >
        <TerminalPrompt
          path="C:\\UNIVERSIDAD\\POO"
          className="mb-4 text-sm sm:text-base opacity-80"
          command=""
        />

        <h1 className="font-mono text-green-terminal text-3xl sm:text-4xl md:text-5xl font-bold mb-3 glitch-text">
          PORTAFOLIO
          <br />
          ACADÉMICO
        </h1>

        <p className="font-mono text-cream/80 text-sm sm:text-base mb-1">
          PROGRAMACIÓN ORIENTADA A OBJETOS
        </p>
        <p className="font-mono text-green-terminal/60 text-xs sm:text-sm mb-5">
          Jeffry Maggiolo · Matrícula 2025-0241
        </p>
        <p className="font-mono text-gray text-xs sm:text-sm mb-6">
          Maestro: Victor Campusano · C# · .NET · Windows Forms
        </p>

        <div className="font-mono text-green-terminal/70 text-sm sm:text-base h-6 mb-8">
          {heroText}
          <span className="cursor-blink bg-green-terminal ml-0.5 inline-block w-2 h-[1em] align-middle" />
        </div>

        <div className="font-mono text-xs text-cream/60 leading-relaxed mb-8 border-l-2 border-green-dim/40 pl-3">
          <p className="text-green-terminal/70 mb-1">
            &gt; STUDENT_INFORMATION
          </p>
          <p>Nombre ............. Jeffry Maggiolo</p>
          <p>Matrícula .......... 2025-0241</p>
          <p>Maestro ............ Victor Campusano</p>
          <p>Asignatura ......... Programación Orientada a Objetos</p>
          <p className="text-green-terminal/50 mt-2">
            STATUS ............. ACTIVE
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href="#practices"
            className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm px-4 py-2.5 border border-green-terminal/50 text-green-terminal hover:bg-green-terminal/10 transition-all rounded"
          >
            [ EXPLORAR PRÁCTICAS ]
          </a>
          <a
            href="https://github.com/SloanPlay"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm px-4 py-2.5 border border-green-dim/40 text-cream/70 hover:text-cream hover:border-green-dim/60 transition-all rounded"
          >
            <Code size={14} /> [ VER REPOSITORIOS ]
          </a>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="font-mono text-green-terminal text-2xl sm:text-3xl mb-2 glitch-text">
          01 // SOBRE LA ASIGNATURA
        </h2>
        <div className="h-px bg-green-dim/20 mb-8 w-24" />

        <div className="grid md:grid-cols-5 gap-6">
          <div className="md:col-span-3 space-y-4">
            <p className="text-cream/80 leading-relaxed">
              Durante la asignatura de Programación Orientada a Objetos se
              desarrollaron diferentes ejercicios y aplicaciones en C# que
              permitieron avanzar desde los fundamentos de la lógica de
              programación hasta la creación de programas organizados mediante
              clases y objetos.
            </p>
            <p className="text-cream/80 leading-relaxed">
              El proceso comenzó trabajando estructuras de decisión, ciclos,
              arreglos y resolución de problemas. Posteriormente estos
              conocimientos se aplicaron en interfaces gráficas con Windows
              Forms y finalmente en ejercicios donde conceptos como abstracción,
              encapsulamiento, herencia, polimorfismo y composición permitieron
              modelar problemas de una forma más estructurada.
            </p>
          </div>
          <div className="md:col-span-2">
            <TerminalWindow title="CONCEPTOS" className="h-full">
              <div className="flex flex-wrap gap-1.5">
                {[
                  "C#",
                  ".NET",
                  "IF / ELSE",
                  "SWITCH",
                  "FOR",
                  "WHILE",
                  "ARRAYS",
                  "CLASSES",
                  "OBJECTS",
                  "INHERITANCE",
                  "POLYMORPHISM",
                  "ENCAPSULATION",
                  "ABSTRACTION",
                  "WINDOWS FORMS",
                ].map((c) => (
                  <TechBadge key={c} label={c} />
                ))}
              </div>
            </TerminalWindow>
          </div>
        </div>
      </section>

      {/* LEARNING PATH */}
      <section id="learning-path" className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="font-mono text-green-terminal text-2xl sm:text-3xl mb-2 glitch-text">
          02 // LEARNING_PATH
        </h2>
        <div className="h-px bg-green-dim/20 mb-2 w-24" />

        <div className="font-mono text-xs text-gray/70 mb-8">
          <pre className="leading-relaxed">
            {`POO/
│
├── 01_fundamentos/
│   ├── if
│   └── switch
│
├── 02_estructuras/
│   ├── for
│   ├── while
│   └── arrays
│
├── 03_aplicaciones/
│   ├── menus
│   └── windows_forms
│
├── 04_poo/
│   ├── abstraction
│   ├── encapsulation
│   ├── inheritance
│   └── polymorphism
│
└── 05_proyecto/
    └── simulador_automovil.exe`}
          </pre>
        </div>

        <LearningPath />
      </section>

      {/* PRACTICES SECTION */}
      <section id="practices" className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="font-mono text-green-terminal text-2xl sm:text-3xl mb-2 glitch-text">
          03 // PRACTICAS
        </h2>
        <div className="h-px bg-green-dim/20 mb-8 w-24" />

        {/* ETAPA A */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-xs text-amber/70 border border-amber/30 px-2 py-0.5 rounded">
              ETAPA A
            </span>
            <h3 className="font-mono text-lg text-cream">
              LÓGICA Y CONDICIONALES
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {fundamentals.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>

        {/* ETAPA B */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-xs text-cyan/70 border border-cyan/30 px-2 py-0.5 rounded">
              ETAPA B
            </span>
            <h3 className="font-mono text-lg text-cream">
              CICLOS Y ARREGLOS
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {ciclos.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
          {ciclos[0]?.extraSections && (
            <div className="mt-4">
              <TerminalWindow
                title="EJERCICIOS_FFW"
                className="max-w-xl"
              >
                <p className="text-xs text-cream/50 mb-2">
                  {ciclos[0].extraSections[0].content}
                </p>
              </TerminalWindow>
            </div>
          )}
        </div>

        {/* ETAPA C */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-xs text-green-dim/70 border border-green-dim/30 px-2 py-0.5 rounded">
              ETAPA C
            </span>
            <h3 className="font-mono text-lg text-cream">
              ORGANIZACIÓN DE EJERCICIOS
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {organizacion.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
          <div className="mt-4">
            <TerminalWindow title="MAIN_MENU" className="max-w-xs">
              <pre className="text-xs text-cream/60 leading-relaxed">
                {`MAIN MENU

> Condicionales
> Ciclos y acumuladores
> Matemáticas
> Otros ejercicios

SELECT OPTION _`}
              </pre>
            </TerminalWindow>
          </div>
        </div>

        {/* ETAPA D */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-xs text-purple-400/70 border border-purple-400/30 px-2 py-0.5 rounded">
              ETAPA D
            </span>
            <h3 className="font-mono text-lg text-cream">WINDOWS FORMS</h3>
          </div>
          {forms.map((p) => (
            <div key={p.id} className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <ProjectCard project={p} />
              </div>
              <div>
                <RetroWindow
                  title="30ejerciciosForms.exe"
                  accent="cyan"
                  className="h-full"
                >
                  <div className="space-y-2 text-xs font-mono text-cream/50">
                    <p className="text-green-terminal/70">Form1.cs</p>
                    <p className="text-green-terminal/70">Form1.Designer.cs</p>
                    <p className="text-green-terminal/70">Program.cs</p>
                    <p className="text-gray/70">Recursos Windows Forms</p>
                    <p className="text-gray/50">Documentación</p>
                    <div className="pt-3 border-t border-green-dim/20 mt-3">
                      <p className="text-cream/40">30 ejercicios</p>
                      <p className="text-cream/40">UI + Lógica</p>
                    </div>
                  </div>
                </RetroWindow>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* OOP SECTION */}
      <section id="oop" className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="font-mono text-green-terminal text-2xl sm:text-3xl mb-2 glitch-text">
          04 // OBJECT_ORIENTED_PROGRAMMING
        </h2>
        <div className="h-px bg-green-dim/20 mb-8 w-24" />

        <p className="text-cream/70 mb-8 max-w-3xl leading-relaxed">
          La Programación Orientada a Objetos introduce una forma diferente de
          organizar el código: en lugar de escribir instrucciones secuenciales,
          se modelan las entidades del problema como clases que contienen tanto
          datos como comportamientos.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          <ConceptCard
            title="ABSTRACCIÓN"
            description="Permite representar únicamente las características relevantes de una entidad y definir comportamientos comunes que las clases derivadas deben implementar."
            codeSnippet={`abstract class Vehiculo\n{\n    public abstract void Encender();\n}`}
          />
          <ConceptCard
            title="ENCAPSULAMIENTO"
            description="Protege el estado interno de un objeto y controla la forma en que sus datos pueden ser modificados, exponiendo solo lo necesario mediante propiedades y métodos públicos."
            relation="Atributos privados + propiedades públicas"
          />
          <ConceptCard
            title="HERENCIA"
            description="Permite crear nuevas clases partiendo de una clase existente, reutilizando comportamiento y especializando sus características."
            diagram={`Vehiculo\n   │\n   ├── Carro\n   ├── Moto\n   └── Camion`}
          />
          <ConceptCard
            title="POLIMORFISMO"
            description="Permite que objetos derivados compartan una misma interfaz mientras cada uno implementa comportamientos diferentes."
            relation="Mismo método, diferente implementación"
          />
        </div>

        {/* POO Repo featured */}
        {pooProjects
          .filter((p) => p.category === "poo")
          .map((p) => (
            <div key={p.id} className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="font-mono text-sm text-green-terminal">
                  POO_CONCEPTS.cs
                </span>
                <StatusBadge status="completed" />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <ProjectCard project={p} />
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {[
                      "ABSTRACTION",
                      "ENCAPSULATION",
                      "INHERITANCE",
                      "POLYMORPHISM",
                      "OVERRIDE",
                      "CONSTRUCTORS",
                    ].map((c) => (
                      <TechBadge key={c} label={c} variant="highlight" />
                    ))}
                  </div>
                </div>
                <div>
                  <RetroWindow title="ESTRUCTURA" accent="green">
                    <pre className="text-xs font-mono text-cream/50 leading-relaxed">
                      {`Vehiculo [abstract]
│
├── Carro
│
├── Moto
│
└── Camion

Propietario
    │
    └── RegistroVehiculo`}
                    </pre>
                  </RetroWindow>
                </div>
              </div>
            </div>
          ))}

        {/* MIDTERM */}
        {pooProjects
          .filter((p) => p.type === "exam")
          .map((p) => (
            <div key={p.id} className="mt-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-lg text-amber">
                  MIDTERM.exe
                </span>
                <span className="font-mono text-xs text-amber/70 border border-amber/30 px-2 py-0.5 rounded">
                  EVALUACIÓN / PARCIAL
                </span>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <ProjectCard project={p} />
                </div>
                <div>
                  <TerminalWindow title="PAYROLL_SYSTEM">
                    <pre className="text-xs text-cream/50 leading-relaxed">
                      {`Employee ......... XXXXX
Normal hours ..... 40
Double hours ..... 08
Triple hours ..... 04
Gross salary ..... RD$ XX,XXX
ISR .............. RD$ X,XXX
Net salary ....... RD$ XX,XXX

STATUS ........... CALCULATED`}
                    </pre>
                  </TerminalWindow>
                </div>
              </div>
              <div className="mt-4 p-4 bg-panel border border-green-dim/20 rounded-sm">
                <p className="font-mono text-xs text-cream/60 mb-2">
                  REGLAS DE NEGOCIO:
                </p>
                <ul className="text-xs text-cream/50 space-y-1 font-mono list-disc list-inside">
                  <li>Captura de empleado, cargo y valor por hora</li>
                  <li>Horas trabajadas de lunes a sábado (0-12 por día)</li>
                  <li>Primeras 40 horas: normales</li>
                  <li>Horas 41 a 48: dobles</li>
                  <li>Horas superiores a 48: triples</li>
                  <li>Cálculo de ISR según regla del ejercicio</li>
                  <li>Generación de desglose del salario neto</li>
                </ul>
              </div>
            </div>
          ))}
      </section>

      {/* FINAL PROJECT */}
      {finalProject && (
        <section id="final-project" className="py-16 px-4 max-w-6xl mx-auto">
          <h2 className="font-mono text-green-terminal text-2xl sm:text-3xl mb-2 glitch-text">
            05 // FINAL_SIMULATION
          </h2>
          <div className="h-px bg-green-dim/20 mb-8 w-24" />

          <div className="bg-panel border border-green-terminal/20 rounded-sm p-6 mb-8">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <span className="font-mono text-xs text-cyan/70">
                  PROYECTO FINAL
                </span>
                <h3 className="font-mono text-xl text-green-terminal mt-1">
                  SimuladorAutomovil.exe
                </h3>
              </div>
              <StatusBadge status="success" label="BUILD SUCCESS" />
            </div>

            <p className="text-cream/80 leading-relaxed mb-6 max-w-3xl">
              {finalProject.description}
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div>
                <RetroWindow
                  title="ARQUITECTURA"
                  accent="green"
                >
                  <pre className="text-xs font-mono text-cream/50 leading-relaxed">
                    {`Form1
  │
  ▼
Automovil
  │
  ├── Motor
  │
  └── TanqueCombustible`}
                  </pre>
                </RetroWindow>
              </div>

              <div>
                <RetroWindow
                  title="VEHICLE STATUS"
                  accent="cyan"
                >
                  <div className="text-xs font-mono space-y-1.5 text-cream/60">
                    <p className="text-green-terminal/80">
                      MOTOR{"    "}
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-terminal mr-1" />
                      ON
                    </p>
                    <p>SPEED{"     "}40 KM/H</p>
                    <div>
                      <span>FUEL{"      "}</span>
                      <span className="inline-block w-24 h-2.5 bg-bg border border-green-dim/30 rounded ml-1 align-middle overflow-hidden">
                        <span className="block w-[72%] h-full bg-green-dim/60" />
                      </span>
                      <span className="ml-1">72%</span>
                    </div>
                  </div>
                </RetroWindow>
              </div>

              <div>
                <div className="bg-bg border border-green-dim/20 rounded-sm p-4 text-center">
                  <pre className="font-mono text-[9px] sm:text-[10px] leading-none text-green-terminal/40 inline-block">
                    {`      ______
 ___ /|_||_\\\`.__
(   _    _ _\\   )
=\`-(_)--(_)-'`}
                  </pre>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mb-4">
              <div className="bg-bg border border-green-dim/20 p-3 rounded-sm">
                <h4 className="font-mono text-xs text-green-terminal mb-1">
                  Automovil
                </h4>
                <p className="text-xs text-cream/50 leading-relaxed">
                  Representa el vehículo: marca, modelo, velocidad, motor y
                  tanque. Comportamientos: encender, apagar, acelerar, reversa,
                  frenar.
                </p>
              </div>
              <div className="bg-bg border border-green-dim/20 p-3 rounded-sm">
                <h4 className="font-mono text-xs text-green-terminal mb-1">
                  Motor
                </h4>
                <p className="text-xs text-cream/50 leading-relaxed">
                  Responsable del estado encendido/apagado con métodos
                  Encender() y Apagar().
                </p>
              </div>
              <div className="bg-bg border border-green-dim/20 p-3 rounded-sm">
                <h4 className="font-mono text-xs text-green-terminal mb-1">
                  TanqueCombustible
                </h4>
                <p className="text-xs text-cream/50 leading-relaxed">
                  Gestiona el combustible disponible, capacidad máxima,
                  consumir combustible y rellenar tanque.
                </p>
              </div>
            </div>

            <div className="mb-4">
              <span className="font-mono text-xs text-amber/80 bg-amber/5 px-2 py-1 rounded border border-amber/10">
                Automovil HAS-A Motor · Automovil HAS-A TanqueCombustible
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <RepoButton
                href={finalProject.repository}
                label="VER REPOSITORIO"
              />
              <div className="flex flex-wrap gap-1.5">
                {finalProject.concepts.map((c) => (
                  <TechBadge key={c} label={c} variant="highlight" />
                ))}
              </div>
            </div>
          </div>

          {/* Sports */}
          <div className="bg-panel border border-green-dim/20 p-4 rounded-sm">
            <h4 className="font-mono text-sm text-cream mb-2">
              Otros conceptos trabajados
            </h4>
            <p className="text-xs text-cream/50 leading-relaxed mb-2">
              El repositorio del simulador también incluye una práctica
              relacionada con deportes donde se trabajaron clases abstractas,
              propiedades, encapsulamiento y validación mediante setters,
              reforzando los conceptos de POO vistos en clase.
            </p>
            <div className="flex flex-wrap gap-1">
              {[
                "clases abstractas",
                "propiedades",
                "encapsulamiento",
                "validación",
              ].map((c) => (
                <TechBadge key={c} label={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* KNOWLEDGE ACQUIRED */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="font-mono text-green-terminal text-2xl sm:text-3xl mb-2 glitch-text">
          06 // KNOWLEDGE_ACQUIRED
        </h2>
        <div className="h-px bg-green-dim/20 mb-8 w-24" />

        <div className="grid md:grid-cols-2 gap-6">
          <p className="text-cream/80 leading-relaxed">
            El desarrollo de estas prácticas permitió comprender que programar
            no consiste únicamente en escribir instrucciones que produzcan un
            resultado. A medida que los ejercicios fueron aumentando de
            complejidad, fue necesario organizar mejor el código, separar
            responsabilidades y representar los elementos del problema mediante
            objetos.
          </p>
          <p className="text-cream/80 leading-relaxed">
            El paso desde programas basados principalmente en condicionales y
            ciclos hasta proyectos con clases independientes permitió comprender
            de forma práctica conceptos como encapsulamiento, abstracción,
            herencia, polimorfismo y composición.
          </p>
        </div>

        <div className="mt-8 max-w-md">
          <TerminalWindow title="SKILLS_LOADED">
            <pre className="text-xs text-cream/50 leading-relaxed">
              {`[✓] Lógica de programación
[✓] Condicionales
[✓] Ciclos
[✓] Arreglos
[✓] Métodos
[✓] Windows Forms
[✓] Clases y objetos
[✓] Encapsulamiento
[✓] Abstracción
[✓] Herencia
[✓] Polimorfismo
[✓] Composición

PROGRESS: 100%`}
            </pre>
            <div className="mt-2 w-full h-1.5 bg-bg rounded-full overflow-hidden border border-green-dim/20">
              <div className="progress-animate h-full bg-green-dim/60 rounded-full" />
            </div>
          </TerminalWindow>
        </div>
      </section>

      {/* ALL REPOS */}
      <section id="repos" className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="font-mono text-green-terminal text-2xl sm:text-3xl mb-2 glitch-text">
          07 // SOURCE_CODE
        </h2>
        <div className="h-px bg-green-dim/20 mb-2 w-24" />
        <p className="font-mono text-xs text-gray mb-8">
          8 REPOSITORIES FOUND · 8 ASSIGNMENTS LOADED · STATUS: READY
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {allProjects.map((p) => (
            <ProjectCard key={p.id} project={p} variant="compact" />
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="font-mono text-green-terminal text-lg mb-6">
          TECH_STACK
        </h2>

        <div className="grid sm:grid-cols-2 gap-6">
          <TerminalWindow title="STACK_DE_PRACTICAS">
            <pre className="text-xs text-cream/50 leading-relaxed">
              {`LANGUAGE        C#
PLATFORM        .NET
DESKTOP UI      Windows Forms
IDE             Visual Studio
VERSION CONTROL Git
REPOSITORIES    GitHub`}
            </pre>
          </TerminalWindow>
          <TerminalWindow title="STACK_DEL_PORTAFOLIO">
            <pre className="text-xs text-cream/50 leading-relaxed">
              {`FRONTEND        React
BUILD TOOL      Vite
LANGUAGE        TypeScript
STYLING         Tailwind CSS
ICONS           Lucide React
DEPLOY          Static`}
            </pre>
          </TerminalWindow>
        </div>
      </section>

      {/* NARRATIVE EVOLUTION */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="bg-panel border border-green-dim/20 p-6 rounded-sm">
          <h3 className="font-mono text-sm text-green-terminal mb-4">
            EVOLUCIÓN DEL APRENDIZAJE
          </h3>
          <div className="font-mono text-xs text-cream/50 leading-relaxed space-y-0.5">
            <p>Escribir instrucciones</p>
            <p className="text-green-dim/60 pl-4">↓</p>
            <p>Tomar decisiones</p>
            <p className="text-green-dim/60 pl-4">↓</p>
            <p>Repetir procesos</p>
            <p className="text-green-dim/60 pl-4">↓</p>
            <p>Organizar funciones</p>
            <p className="text-green-dim/60 pl-4">↓</p>
            <p>Construir interfaces</p>
            <p className="text-green-dim/60 pl-4">↓</p>
            <p>Modelar clases</p>
            <p className="text-green-dim/60 pl-4">↓</p>
            <p>Relacionar objetos</p>
            <p className="text-green-dim/60 pl-4">↓</p>
            <p className="text-green-terminal">Construir aplicaciones</p>
          </div>
        </div>
      </section>
    </div>
  );
}
