interface Modelo {
  id: string;
  nombre: string;
  descripcion: string;
  icono: string;
  gradient: string;
}

export function ModelCard({ modelo }: { modelo: Modelo }) {
  return (
    <article
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div
        className="flex h-24 items-center justify-center"
        style={{ background: modelo.gradient }}
      >
        <span className="text-5xl">{modelo.icono}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold text-stone-800">{modelo.nombre}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
          {modelo.descripcion}
        </p>
      </div>
    </article>
  );
}
