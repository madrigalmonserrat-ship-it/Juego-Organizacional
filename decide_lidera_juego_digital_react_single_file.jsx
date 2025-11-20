import React, { useState } from "react";

// Decide & Lidera — Single-file React component
// TailwindCSS classes assumed available in the host project.
// Default export a ready-to-use component. Copy into a React app (Vite / Create React App) that has Tailwind configured.

const initialMetrics = {
  Motivación: 5,
  Innovación: 5,
  Productividad: 5,
  Satisfacción: 5,
  Velocidad: 5,
};

const cards = [
  {
    id: 1,
    title: "Cliente urgente",
    desc:
      "Un cliente clave pide una solución en menos de 24 horas. El equipo necesita tomar la iniciativa.",
    choices: [
      {
        text: "El líder da instrucciones precisas y supervisa.",
        delta: { Motivación: -2, Innovación: -1, Productividad: +1, Velocidad: +2 },
        outcome: "Respuesta rápida pero la moral del equipo baja y la creatividad se frena.",
      },
      {
        text: "Delegación parcial: el equipo propone, el líder decide.",
        delta: { Motivación: +1, Innovación: +1, Productividad: +1, Velocidad: +1 },
        outcome: "Equilibrio entre control y autonomía; buenas propuestas emergen.",
      },
      {
        text: "Empowerment total: el equipo decide y ejecuta.",
        delta: { Motivación: +2, Innovación: +2, Productividad: 0, Velocidad: -1 },
        outcome: "Alta motivación e innovación; puede tardar más pero genera soluciones creativas.",
      },
    ],
  },
  {
    id: 2,
    title: "Falló un componente",
    desc:
      "Un colaborador detecta un error importante en un componente del producto. Hay presión para arreglarlo y documentarlo.",
    choices: [
      {
        text: "Indicas exactamente qué hacer y supervisas.",
        delta: { Motivación: -1, Innovación: -2, Productividad: +2, Velocidad: +2 },
        outcome: "Resolución eficiente pero poco aprendizaje y creatividad.",
      },
      {
        text: "Preguntas opciones y eliges con el equipo.",
        delta: { Motivación: +1, Innovación: +1, Productividad: +1, Velocidad: +1 },
        outcome: "Se fomenta el aprendizaje colectivo y la calidad mejora.",
      },
      {
        text: "El colaborador propone solución y la ejecuta.",
        delta: { Motivación: +2, Innovación: +1, Productividad: 0, Velocidad: -1 },
        outcome: "Aumenta la confianza y la responsabilidad individual.",
      },
    ],
  },
  {
    id: 3,
    title: "Nuevo proyecto retador",
    desc:
      "La empresa consiguió una licitación para un proyecto ambicioso que requiere innovación y ownership.",
    choices: [
      {
        text: "El líder define todo (alcance, equipo, entregables).",
        delta: { Motivación: -2, Innovación: -1, Productividad: +2, Velocidad: +1 },
        outcome: "Progreso claro pero bajo compromiso del equipo.",
      },
      {
        text: "Sesión colaborativa y luego decisión del líder.",
        delta: { Motivación: +1, Innovación: +2, Productividad: +1, Velocidad: 0 },
        outcome: "Buen balance: implicación con control.",
      },
      {
        text: "Equipo autogestionado diseña y ejecuta el proyecto.",
        delta: { Motivación: +3, Innovación: +3, Productividad: 0, Velocidad: -1 },
        outcome: "Alto ownership y creatividad; requiere acompañamiento.",
      },
    ],
  },
  {
    id: 4,
    title: "Conflicto entre miembros",
    desc:
      "Surge un choque entre dos miembros del equipo por prioridades opuestas. La tensión afecta entregas.",
    choices: [
      {
        text: "Intervención directa del líder y reasignación de tareas.",
        delta: { Motivación: -1, Innovación: -1, Productividad: +1, Velocidad: +1 },
        outcome: "Se restaura el ritmo pero no se resuelve la raíz del conflicto.",
      },
      {
        text: "Facilitas una mediación guiada pero decides la resolución.",
        delta: { Motivación: +1, Innovación: 0, Productividad: +1, Velocidad: 0 },
        outcome: "Mejora la comunicación; el equipo aprende a negociar.",
      },
      {
        text: "Empoderas al equipo para proponer y aplicar la solución.",
        delta: { Motivación: +2, Innovación: +1, Productividad: 0, Velocidad: -1 },
        outcome: "Mayor cohesión y responsabilidad compartida; puede requerir tiempo.",
      },
    ],
  },
  {
    id: 5,
    title: "Corte de presupuesto",
    desc:
      "La dirección anunció una reducción presupuestaria que afecta recursos del equipo.",
    choices: [
      {
        text: "Recortas actividades y reasignas desde arriba.",
        delta: { Motivación: -2, Innovación: -1, Productividad: +1, Velocidad: 0 },
        outcome: "Resultados controlados pero desmotivación por falta de voz.",
      },
      {
        text: "Invitas al equipo a proponer recortes y priorizaciones.",
        delta: { Motivación: +1, Innovación: +1, Productividad: 0, Velocidad: -1 },
        outcome: "Decisiones más aceptadas y creativas.",
      },
      {
        text: "Autonomía total para rediseñar el plan con menos presupuesto.",
        delta: { Motivación: +2, Innovación: +2, Productividad: -1, Velocidad: -1 },
        outcome: "Alta creatividad para hacer más con menos; riesgo de ejecución.",
      },
    ],
  },
  {
    id: 6,
    title: "Iniciativa de mejora",
    desc:
      "Un miembro propone una iniciativa para mejorar procesos; requiere apoyo y recursos.",
    choices: [
      {
        text: "Rechazas o pospones por falta de tiempo.",
        delta: { Motivación: -2, Innovación: -2, Productividad: 0, Velocidad: 0 },
        outcome: "Se pierde iniciativa y la cultura innovadora se enfría.",
      },
      {
        text: "Evalúas y pones condiciones antes de apoyar.",
        delta: { Motivación: 0, Innovación: +1, Productividad: +1, Velocidad: 0 },
        outcome: "Se toman decisiones prudentes, se limita entusiasmo.",
      },
      {
        text: "Asignas recursos y autonomía para pilotos.",
        delta: { Motivación: +2, Innovación: +2, Productividad: 0, Velocidad: -1 },
        outcome: "Se incentiva la experimentación y mejora continua.",
      },
    ],
  },
  {
    id: 7,
    title: "Revisión de desempeño sorpresa",
    desc:
      "Hay una auditoría de desempeño externa que pondrá en relieve procesos y responsabilidades.",
    choices: [
      {
        text: "Preparas todo desde arriba y controlas el mensaje.",
        delta: { Motivación: -1, Innovación: -1, Productividad: +2, Velocidad: +1 },
        outcome: "Cumples requisitos pero no se fortalece la cultura.",
      },
      {
        text: "Involucras al equipo en la preparación y presentación.",
        delta: { Motivación: +1, Innovación: +1, Productividad: +1, Velocidad: 0 },
        outcome: "Mayor transparencia y aprendizaje compartido.",
      },
      {
        text: "Dejas que el equipo lidere la interacción con auditores.",
        delta: { Motivación: +2, Innovación: +1, Productividad: 0, Velocidad: -1 },
        outcome: "Empoderamiento alto; el equipo se gana credibilidad.",
      },
    ],
  },
  {
    id: 8,
    title: "Rotación de personal clave",
    desc:
      "Un miembro clave anuncia su salida; el equipo debe ajustar prioridades y transferir conocimiento.",
    choices: [
      {
        text: "Das instrucciones claras para transferencias desde la dirección.",
        delta: { Motivación: -1, Innovación: -1, Productividad: +2, Velocidad: +1 },
        outcome: "Transición eficiente pero con poco desarrollo interno.",
      },
      {
        text: "Organizas sesiones de transferencia colaborativas y decides en conjunto.",
        delta: { Motivación: +1, Innovación: +1, Productividad: +1, Velocidad: 0 },
        outcome: "Mejor retención de conocimiento y crecimiento del equipo.",
      },
      {
        text: "El equipo lidera la transición y reasigna responsabilidades.",
        delta: { Motivación: +2, Innovación: +1, Productividad: 0, Velocidad: -1 },
        outcome: "Aumenta la resiliencia del equipo y la autonomía.",
      },
    ],
  },
];

function clamp(x) {
  return Math.max(0, Math.min(10, x));
}

export default function DecideYLidera() {
  const [index, setIndex] = useState(0);
  const [metrics, setMetrics] = useState(initialMetrics);
  const [history, setHistory] = useState([]);
  const [showOutcome, setShowOutcome] = useState(null);
  const [finished, setFinished] = useState(false);

  const card = cards[index];

  function applyChoice(choice) {
    // update metrics
    const newMetrics = { ...metrics };
    Object.keys(choice.delta).forEach((k) => {
      newMetrics[k] = clamp(newMetrics[k] + choice.delta[k]);
    });
    setMetrics(newMetrics);
    setHistory((h) => [...h, { cardId: card.id, choice: choice.text, outcome: choice.outcome, delta: choice.delta }]);
    setShowOutcome(choice.outcome);
  }

  function next() {
    setShowOutcome(null);
    if (index + 1 >= cards.length) {
      setFinished(true);
    } else {
      setIndex(index + 1);
    }
  }

  function restart() {
    setIndex(0);
    setMetrics(initialMetrics);
    setHistory([]);
    setShowOutcome(null);
    setFinished(false);
  }

  function exportJSON() {
    const payload = { metrics, history, finishedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "decide_y_lidera_result.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Decide &amp; Lidera</h1>
          <p className="text-sm text-gray-600">Simulación sobre Empowerment — Toma decisiones y observa resultados</p>
        </div>
        <div className="space-x-2">
          <button onClick={restart} className="px-3 py-1 rounded-md border">Reiniciar</button>
          <button onClick={exportJSON} className="px-3 py-1 rounded-md border">Exportar resultado</button>
        </div>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="col-span-2 bg-white p-4 rounded-lg shadow-sm">
          {!finished ? (
            <>
              <h2 className="text-xl font-medium mb-2">{card.title}</h2>
              <p className="text-gray-700 mb-4">{card.desc}</p>

              {!showOutcome ? (
                <div className="grid gap-3">
                  {card.choices.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => applyChoice(c)}
                      className="text-left p-3 border rounded hover:shadow-sm"
                    >
                      <div className="font-medium">{c.text}</div>
                      <div className="text-sm text-gray-600 mt-1">Efecto: {Object.entries(c.delta)
                        .map(([k, v]) => `${k} ${v > 0 ? `+${v}` : v}`)
                        .join(" • ")}</div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-3 border rounded bg-gray-50">
                  <div className="font-medium mb-2">Resultado</div>
                  <p className="text-gray-700 mb-3">{showOutcome}</p>
                  <button onClick={next} className="px-3 py-1 rounded-md border">Siguiente</button>
                </div>
              )}
            </>
          ) : (
            <div>
              <h2 className="text-xl font-medium mb-2">Resultado final</h2>
              <p className="text-gray-700 mb-4">Has completado la simulación. Revisa las métricas y reflexiona con tu grupo.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {Object.entries(metrics).map(([k, v]) => (
                  <div key={k} className="p-3 border rounded flex justify-between items-center">
                    <div>
                      <div className="text-sm text-gray-600">{k}</div>
                      <div className="font-medium">{v} / 10</div>
                    </div>
                    <div className="text-xs text-gray-500">{v >= 7 ? "Alto" : v >= 4 ? "Medio" : "Bajo"}</div>
                  </div>
                ))}
              </div>

              <div className="bg-white p-3 rounded border">
                <h3 className="font-medium mb-2">Registro de decisiones</h3>
                <ol className="list-decimal list-inside text-sm text-gray-700">
                  {history.map((h, i) => (
                    <li key={i} className="mb-2">
                      <strong>{cards.find((c) => c.id === h.cardId)?.title}:</strong> {h.choice}
                      <div className="text-xs text-gray-500 mt-1">{h.outcome}</div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-4 flex gap-2">
                <button onClick={restart} className="px-3 py-1 rounded-md border">Jugar otra vez</button>
                <button onClick={exportJSON} className="px-3 py-1 rounded-md border">Exportar resultado</button>
              </div>
            </div>
          )}
        </div>

        <aside className="bg-white p-4 rounded-lg shadow-sm">
          <h3 className="font-medium mb-2">Métricas</h3>
          <div className="space-y-2 mb-4">
            {Object.entries(metrics).map(([k, v]) => (
              <div key={k} className="flex items-center justify-between">
                <div className="text-sm">{k}</div>
                <div className="text-sm font-medium">{v}</div>
              </div>
            ))}
          </div>

          <h3 className="font-medium mb-2">Guía del facilitador (rápida)</h3>
          <ul className="text-sm list-disc list-inside text-gray-700">
            <li>Explica brevemente qué es empowerment antes de jugar (5 min).</li>
            <li>Cada turno representa un episodio real en una organización.</li>
            <li>Promueve la discusión después de cada elección si el grupo lo desea.</li>
            <li>Al final, compare métricas y discute trade-offs entre control y autonomía.</li>
          </ul>

          <div className="mt-3 text-xs text-gray-500">Versión: 1.0 — Puedes pedir más tarjetas, traducción o ajustes.</div>
        </aside>
      </section>

      <footer className="text-xs text-gray-500 text-center">Diseñado para enseñar el concepto de Empowerment mediante toma de decisiones simuladas.</footer>
    </div>
  );
}
