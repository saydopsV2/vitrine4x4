import { site } from '../../data/site'

export function WorkshopMap() {
  return (
    <div className="relative h-56 overflow-hidden rounded border border-charcoal-border bg-charcoal-elevated">
      <svg
        viewBox="0 0 400 220"
        className="h-full w-full"
        role="img"
        aria-label="Aperçu cartographique stylisé de l’atelier, rue de l’Atelier à Brignais, dans le Rhône"
      >
        <rect width="400" height="220" fill="#181A1B" />

        <g stroke="#2F3132" strokeWidth="1">
          <line x1="0" y1="45" x2="400" y2="45" />
          <line x1="0" y1="95" x2="400" y2="95" />
          <line x1="0" y1="150" x2="400" y2="150" />
          <line x1="70" y1="0" x2="70" y2="220" />
          <line x1="165" y1="0" x2="165" y2="220" />
          <line x1="275" y1="0" x2="275" y2="220" />
        </g>

        <path d="M-10 175 L140 120 L265 95 L410 55" stroke="#454748" strokeWidth="6" fill="none" />
        <path d="M165 0 L165 220" stroke="#36393B" strokeWidth="4" fill="none" />

        <rect x="278" y="64" width="54" height="18" rx="2" fill="#4A5D4E" />
        <text
          x="305"
          y="76"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="'Fira Code', monospace"
          fontSize="9"
        >
          A 450
        </text>

        <circle cx="195" cy="110" r="18" fill="#C84B31" fillOpacity="0.2" />
        <circle cx="195" cy="110" r="7" fill="#C84B31" stroke="#F4F1EA" strokeWidth="2" />
        <rect x="208" y="96" width="118" height="26" rx="3" fill="#242729" stroke="#36393B" />
        <text
          x="216"
          y="113"
          fill="#F4F1EA"
          fontFamily="'Barlow Condensed', sans-serif"
          fontSize="12"
          fontWeight="700"
          letterSpacing="0.5"
        >
          {site.name.toUpperCase()}
        </text>
      </svg>

      <div className="absolute bottom-3 left-3 rounded-sm border border-charcoal-border bg-charcoal/90 px-2.5 py-1">
        <span className="font-mono text-label-sm tabular-nums text-charcoal-muted">{site.coordinates}</span>
      </div>
    </div>
  )
}
