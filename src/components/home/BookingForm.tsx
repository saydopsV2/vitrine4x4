import { useState, type FormEvent } from 'react'
import { Check, Send } from 'lucide-react'
import { Button } from '../ui/Button'

const FIELD_CLASS =
  'w-full rounded border border-sand-border bg-sand-elevated px-3.5 py-2.5 font-body text-body-md text-on-sand transition-colors placeholder:text-sand-muted focus:border-terracotta focus:ring-1 focus:ring-terracotta focus-visible:outline-none'

const SERIES_OPTIONS = [
  { value: 'Série 40', label: 'Série 40 (FJ40 / BJ40 / FJ45)' },
  { value: 'Série 60', label: 'Série 60 (FJ60 / FJ62 / HJ61)' },
  { value: 'Série 70', label: 'Série 70 (HZJ78 / VDJ79 / BJ70)' },
  { value: 'Série 80', label: 'Série 80 (FZJ80 / HDJ80)' },
  { value: 'Série 100', label: 'Série 100 (UZJ100 / HDJ100)' },
  { value: 'Série 200', label: 'Série 200 (URJ200 / VDJ200)' },
  { value: 'Série 300', label: 'Série 300 (VJA300 / FJA300)' },
  { value: 'Prado', label: 'Land Cruiser Prado (90 / 120 / 150 / 250)' },
]

const SERVICE_OPTIONS = [
  'Entretien courant & diagnostic',
  'Restauration complète & véhicule de collection',
  'Préparation overland & raid',
  'Réfection moteur / échange de motorisation',
  'Inspection châssis avant achat',
]

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    event.currentTarget.reset()
    setSubmitted(true)
  }

  return (
    <div className="flex flex-col gap-6 rounded-md border border-sand-border bg-sand p-6 sm:p-8 lg:col-span-7">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-label-sm tracking-widest text-terracotta-hover uppercase">
          RÉSERVER UN PONT À L’ATELIER
        </span>
        <h2 className="font-headline text-headline-lg uppercase text-on-sand">PRENDRE RENDEZ-VOUS</h2>
        <p className="font-body text-body-md text-sand-muted">
          Indiquez la série de votre châssis et ce dont votre Cruiser a besoin. Notre chef d’atelier confirme la
          disponibilité sous un jour ouvré.
        </p>
      </div>

      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-md text-on-sand">Nom complet</span>
            <input
              type="text"
              name="name"
              required
              autoComplete="name"
              placeholder="ex. Marc Dupont"
              className={FIELD_CLASS}
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-md text-on-sand">E-mail ou téléphone</span>
            <input
              type="text"
              name="contact"
              required
              autoComplete="email"
              placeholder="06 12 34 56 78 ou e-mail"
              className={FIELD_CLASS}
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-md text-on-sand">Série du Land Cruiser</span>
            <select name="series" defaultValue="Série 80" className={FIELD_CLASS}>
              {SERIES_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-md text-on-sand">Prestation souhaitée</span>
            <select name="service" className={FIELD_CLASS}>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-body text-label-md text-on-sand">Notes &amp; objectifs</span>
          <textarea
            name="message"
            rows={4}
            placeholder="Année, kilométrage, symptômes ou projet…"
            className={FIELD_CLASS}
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <Button type="submit" icon={Send}>
            Demander un créneau
          </Button>
          <span className="font-mono text-label-sm text-sand-muted">DEVIS SANS DÉPÔT</span>
        </div>

        <div role="status" aria-live="polite">
          {submitted ? (
            <div className="flex items-center gap-3 rounded bg-olive-drab p-4 text-on-olive-drab">
              <Check className="h-6 w-6 shrink-0" aria-hidden="true" />
              <p className="font-body text-body-sm">
                Demande enregistrée auprès de notre atelier. Nous vous recontactons sous un jour ouvré pour confirmer
                votre créneau.
              </p>
            </div>
          ) : null}
        </div>
      </form>
    </div>
  )
}
