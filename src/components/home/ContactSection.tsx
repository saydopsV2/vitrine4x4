import { Clock, MapPin, Phone } from 'lucide-react'
import { Container } from '../ui/Container'
import { site } from '../../data/site'
import { BookingForm } from './BookingForm'
import { WorkshopMap } from './WorkshopMap'

export function ContactSection() {
  return (
    <section id="contact" className="anchor-offset bg-sand-elevated py-16 text-on-sand lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <BookingForm />

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-6 rounded-md border border-charcoal-border bg-charcoal p-6 text-on-charcoal sm:p-8">
              <div className="flex flex-col gap-1 border-b border-charcoal-border pb-4">
                <span className="font-mono text-label-sm tracking-widest text-charcoal-muted uppercase">
                  ATELIER &amp; BUREAU
                </span>
                <h3 className="font-headline text-headline-md uppercase text-on-charcoal">
                  VENEZ NOUS VOIR OU APPELEZ-NOUS
                </h3>
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
                  <div className="flex flex-col">
                    <span className="font-body text-label-md text-on-charcoal">Adresse</span>
                    <address className="font-body text-body-md text-charcoal-muted not-italic">
                      {site.address.line1}, {site.address.line2}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
                  <div className="flex flex-col">
                    <span className="font-body text-label-md text-on-charcoal">Horaires d’ouverture</span>
                    {site.hours.map((slot) => (
                      <span key={slot.days} className="font-body text-body-md tabular-nums text-charcoal-muted">
                        {slot.days} : {slot.hours}
                        {slot.note ? <span className="text-body-sm"> ({slot.note})</span> : null}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
                  <div className="flex flex-col">
                    <span className="font-body text-label-md text-on-charcoal">Ligne directe atelier</span>
                    <a
                      href={site.phoneHref}
                      className="font-mono text-mono-md tabular-nums text-on-charcoal transition-colors hover:text-terracotta"
                    >
                      {site.phone}
                    </a>
                  </div>
                </div>
              </div>

              <WorkshopMap />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
