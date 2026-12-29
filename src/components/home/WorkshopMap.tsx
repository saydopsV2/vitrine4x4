import { site } from '../../data/site'

export function WorkshopMap() {
  const { latitude, longitude } = site.coordinates
  const bounds = [longitude - 0.008, latitude - 0.0035, longitude + 0.008, latitude + 0.0035].join(',')
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bounds}&layer=mapnik&marker=${latitude},${longitude}`

  return (
    <div className="relative h-56 overflow-hidden rounded border border-charcoal-border bg-charcoal-elevated">
      <iframe
        src={mapUrl}
        title={`Carte de localisation de ${site.name}, ${site.address.line1}, ${site.address.line2}`}
        loading="lazy"
        className="h-full w-full border-0 grayscale brightness-[0.85] contrast-[0.9]"
      />

      <div className="absolute right-3 bottom-3 left-3 rounded-sm border border-charcoal-border bg-charcoal/90 px-2.5 py-1">
        <span className="font-mono text-label-sm text-charcoal-muted">
          {site.address.line1}, {site.address.line2}
        </span>
      </div>
    </div>
  )
}
