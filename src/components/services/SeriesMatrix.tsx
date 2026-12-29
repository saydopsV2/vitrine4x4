import { Container } from '../ui/Container'
import { seriesEstimates } from '../../data/services'

const COLUMNS = ['Série', 'Motorisations courantes', 'Révision majeure', 'Rénovation pont avant', 'Immobilisation'] as const

export function SeriesMatrix() {
  return (
    <section className="border-b border-sand-border bg-sand py-16 text-on-sand lg:py-24">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-label-sm tracking-widest text-terracotta-hover uppercase">RÉFÉRENCE CHÂSSIS</span>
          <h2 className="font-headline text-headline-lg uppercase text-on-sand">
            ESTIMATIONS PAR SÉRIE LAND CRUISER
          </h2>
        </div>

        <div className="overflow-x-auto rounded border border-sand-border bg-sand-elevated">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Estimations indicatives d’entretien et de rénovation de pont avant par série de Land Cruiser.
            </caption>
            <thead>
              <tr className="border-b border-charcoal-border bg-charcoal text-on-charcoal">
                {COLUMNS.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="px-5 py-4 whitespace-nowrap font-mono text-label-sm tracking-wider uppercase"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-sand-border font-body text-body-md">
              {seriesEstimates.map((row) => (
                <tr key={row.series}>
                  <th scope="row" className="px-5 py-4 font-headline text-title-md uppercase text-on-sand">
                    {row.series}
                  </th>
                  <td className="px-5 py-4 font-mono text-label-sm text-sand-muted">{row.engines}</td>
                  <td className="px-5 py-4 font-mono text-mono-md tabular-nums text-on-sand">{row.majorService}</td>
                  <td className="px-5 py-4 font-mono text-mono-md tabular-nums text-on-sand">{row.axleRebuild}</td>
                  <td className="px-5 py-4 tabular-nums text-sand-muted">{row.turnaround}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  )
}
