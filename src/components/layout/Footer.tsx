export default function Footer() {
  return (
    <footer className="border-t border-green-dim/20 bg-panel mt-20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="font-mono text-xs text-gray leading-relaxed mb-4">
          <p className="text-green-terminal/70">
            C:\UNIVERSIDAD\POO&gt; END_OF_PORTFOLIO
          </p>
        </div>
        <div className="font-mono text-xs text-cream/50 leading-relaxed mb-4">
          <p>Jeffry Maggiolo</p>
          <p>Matrícula: 2025-0241</p>
          <p>Programación Orientada a Objetos</p>
          <p>Maestro: Victor Campusano</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between text-xs font-mono text-gray">
          <p>
            Built with React + TypeScript &middot; Source exercises developed in
            C#
          </p>
          <a
            href="https://github.com/SloanPlay"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream/50 hover:text-green-terminal transition-colors"
          >
            github.com/SloanPlay ↗
          </a>
        </div>
        <p className="font-mono text-[10px] text-gray/50 mt-4">
          &copy; 2026 Jeffry Maggiolo &middot; Portafolio POO
        </p>
      </div>
    </footer>
  );
}
