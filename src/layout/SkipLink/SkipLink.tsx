export function SkipLink({ target = 'conteudo' }: { target?: string }) {
  return (
    <a
      href={`#${target}`}
      className="bg-ink text-cream fixed top-3 left-3 z-[60] -translate-y-24 rounded-full px-5 py-3 font-semibold transition-transform focus:translate-y-0"
    >
      Pular para o conteúdo
    </a>
  );
}
