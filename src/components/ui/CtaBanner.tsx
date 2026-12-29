import { CalendarDays } from 'lucide-react'
import { Container } from './Container'
import { Button } from './Button'

interface CtaBannerProps {
  title: string
  description: string
}

export function CtaBanner({ title, description }: CtaBannerProps) {
  return (
    <section className="bg-sand-elevated py-16 text-on-sand">
      <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex max-w-2xl flex-col gap-2">
          <h2 className="font-headline text-headline-lg uppercase text-on-sand">{title}</h2>
          <p className="font-body text-body-md text-sand-muted">{description}</p>
        </div>
        <Button to="/#contact" icon={CalendarDays} className="shrink-0">
          Prendre rendez-vous
        </Button>
      </Container>
    </section>
  )
}
