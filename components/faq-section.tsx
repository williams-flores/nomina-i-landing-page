import Image from "next/image"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "¿Qué tan seguros estarán mis datos?",
    answer:
      "La seguridad es nuestra máxima prioridad. Utilizamos encriptación de grado bancario (AES-256) para todos tus datos, tanto en tránsito como en reposo. Además, realizamos copias de seguridad automáticas y seguimos las mejores prácticas de seguridad en la nube.",
  },
  {
    question: "¿Funcionará para las leyes laborales de mi país?",
    answer:
      "Sí. Nuestro lanzamiento inicial se centrará en las regulaciones de Venezuela, incluyendo la Ley Orgánica del Trabajo, los Trabajadores y las Trabajadoras (LOTTT). La plataforma está diseñada para ser adaptable a futuras expansiones.",
  },
  {
    question: "¿Cuál será el modelo de precios?",
    answer:
      "Estamos definiendo un modelo de precios simple y transparente, probablemente basado en el número de empleados. Los miembros de la waitlist recibirán una notificación prioritaria y una oferta especial de lanzamiento.",
  },
  {
    question: "¿Necesito conocimientos técnicos para usar NOMINAI?",
    answer:
      "No. La plataforma está diseñada para ser intuitiva y fácil de usar, tanto para dueños de negocios como para contadores. Si sabes usar un correo electrónico, sabrás usar NOMINAI.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6 mx-auto grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <div className="inline-block rounded-lg bg-indigo-100 px-3 py-1 text-sm text-indigo-600 font-medium">
            FAQ
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
            Preguntas Frecuentes
          </h2>
          <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
            Aquí tienes algunas de las dudas más comunes. Si tienes otras preguntas, no dudes en contactarnos.
          </p>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index + 1}`}>
                <AccordionTrigger className="text-lg font-medium text-left text-foreground">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div className="flex items-center justify-center">
          <Image
            src="/nominas.png"
            width={550}
            height={550}
            alt="NOMINAI illustration for FAQ section"
            className="mx-auto aspect-square overflow-hidden rounded-xl object-cover"
          />
        </div>
      </div>
    </section>
  )
}
