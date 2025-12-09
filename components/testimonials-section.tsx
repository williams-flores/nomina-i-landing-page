import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

export function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "Como contador, paso horas validando cálculos. NOMINAI me promete devolverme ese tiempo. ¡No puedo esperar a probarlo!",
      name: "Carlos",
      role: "Contador Freelance",
      avatar: "/placeholder-user.jpg",
    },
    {
      quote:
        "Gestionar la nómina de mis 15 empleados es mi mayor dolor de cabeza. Una herramienta con IA que lo simplifique es justo lo que necesito.",
      name: "Ana",
      role: "Dueña de PYME",
      avatar: "/placeholder-user.jpg",
    },
    {
      quote:
        "La idea de tener reportes y simulaciones al instante es increíble. Esto podría cambiar la forma en que planificamos nuestras finanzas de personal.",
      name: "Javier",
      role: "Gerente de RRHH",
      avatar: "/placeholder-user.jpg",
    },
  ]

  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-indigo-50 to-purple-50/50 dark:from-slate-900 dark:to-slate-800">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-indigo-100 px-3 py-1 text-sm text-indigo-600">
              Testimonios
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-foreground">
              Lo que nuestros futuros usuarios dicen
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Estamos construyendo NOMINAI junto a profesionales como tú. Tu interés y feedback son nuestro mayor motor.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card/50 backdrop-blur-sm shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl border">
              <CardContent className="p-6">
                <blockquote className="text-lg text-foreground/80">"{testimonial.quote}"</blockquote>
                <div className="mt-4 flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
