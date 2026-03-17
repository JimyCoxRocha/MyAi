import { ModelCard } from "@/components/ModelCard";

const modelos = [
  {
    id: "coach",
    nombre: "Coach",
    descripcion:
      "Te acompaña con objetivos claros, seguimiento y accountability. Ideal para metas deportivas, profesionales o personales.",
    icono: "🎯",
    gradient: "linear-gradient(to bottom right, #f59e0b, #ea580c)",
  },
  {
    id: "mentor",
    nombre: "Mentor",
    descripcion:
      "Comparte experiencia y guía con perspectiva. Perfecto para decisiones importantes y crecimiento a largo plazo.",
    icono: "📚",
    gradient: "linear-gradient(to bottom right, #10b981, #0d9488)",
  },
  {
    id: "training",
    nombre: "Training",
    descripcion:
      "Enfocado en hábitos, rutinas y mejora constante. Tu compañero para entrenar disciplina y consistencia.",
    icono: "💪",
    gradient: "linear-gradient(to bottom right, #8b5cf6, #9333ea)",
  },
  {
    id: "amigo",
    nombre: "Amigo",
    descripcion:
      "Conversación natural, apoyo emocional y compañía. Alguien con quien hablar sin juicios.",
    icono: "🤝",
    gradient: "linear-gradient(to bottom right, #f43f5e, #db2777)",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf8f5]">
      {/* Hero */}
      <header className="border-b border-amber-200/50 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <h1 className="font-serif text-3xl font-bold tracking-tight text-stone-800 sm:text-4xl">
            IA Compañero
          </h1>
          <p className="mt-2 text-lg text-stone-600">
            Elige el tipo de acompañante que necesitas. Por WhatsApp, como una
            persona más.
          </p>
        </div>
      </header>

      {/* Cards */}
      <main className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-xl font-semibold text-stone-700">
          Modelos disponibles
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {modelos.map((modelo) => (
            <ModelCard key={modelo.id} modelo={modelo} />
          ))}
        </div>
      </main>
    </div>
  );
}
