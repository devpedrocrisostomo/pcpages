// Marca PC Pages: um "P" desenhado como uma folha com o canto dobrado
// e um botão de ação dentro. A página que leva ao clique.
export function PcPagesMark({ size = 32, title }: { size?: number; title?: string }) {
  return <svg width={size} height={size} viewBox="0 0 32 32" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
    <rect width="32" height="32" rx="8" fill="#0A1626" />
    <path d="M9 6.5h9.2L23.5 11.8V18a2.5 2.5 0 0 1-2.5 2.5h-7.5v5H9z" fill="#fff" />
    <path d="M18.2 6.5v3.8a1.5 1.5 0 0 0 1.5 1.5h3.8z" fill="#8FA6C4" />
    <rect x="13.5" y="14.2" width="6.5" height="2.6" rx="1.3" fill="#FFC61A" />
  </svg>;
}

export function PcPagesLogo({ size = 30, light = false }: { size?: number; light?: boolean }) {
  return <span className={`pcp-logo${light ? ' is-light' : ''}`}><PcPagesMark size={size} /><span>PC Pages</span></span>;
}
