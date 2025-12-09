import { Building, BookUser, CheckCircle } from "lucide-react"

export function TargetAudienceSection() {
  const audiences = [
    {
      icon: Building,
      title: "Para Dueños de Negocios",
      benefits: [
        "Ahorra tiempo y reduce la carga administrativa.",
        "Asegura el cumplimiento normativo sin ser un experto.",
        "Toma decisiones informadas con reportes claros.",
        "Delega la nómina y enfócate en crecer tu negocio.",
      ],
    },
    {
      icon: BookUser,
      title: "Para Contadores",
      benefits: [
        "Gestiona múltiples clientes desde una sola plataforma.",
        "Automatiza tareas repetitivas y minimiza errores.",
        "Ofrece un valor añadido a tus clientes con tecnología de punta.",
        "Colabora de forma segura y eficiente con tus clientes.",
      ],
    },
  ]

  return (
    <section id="target-audience" className="w-full py-12 md:py-24 lg:py-32 bg-background relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 top-1/4 -left-32 w-[50rem] h-[50rem] bg-indigo-100/40 dark:bg-indigo-900/30 rounded-full blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bottom-0 -right-40 w-[40rem] h-[40rem] bg-purple-100/30 dark:bg-purple-900/20 rounded-full blur-3xl -z-10"
      />
      <div className="container px-4 md:px-6 mx-auto relative">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-indigo-100 px-3 py-1 text-sm text-indigo-600 font-medium">
            Hecho para Ti
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-foreground">
            Una herramienta, múltiples beneficios
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Seas dueño de una PYME o un contador profesional, NOMINAI se adapta a tus necesidades.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 lg:grid-cols-2">
          {audiences.map((audience, index) => {
            const Icon = audience.icon
            return (
              <div key={index} className="flex flex-col h-full bg-card/60 backdrop-blur-sm rounded-xl border shadow-sm p-8 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-indigo-300/40">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{audience.title}</h3>
                </div>
                <ul className="space-y-3 flex-1">
                  {audience.benefits.map((benefit, bIndex) => (
                    <li key={bIndex} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-indigo-500 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
