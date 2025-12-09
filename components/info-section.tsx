import { Zap, Brain, Clock, Shield, FileX, CheckSquare } from "lucide-react"

const features = [
  {
    icon: Clock,
    title: "Cálculos Manuales",
    problem: "Horas invertidas en hojas de cálculo complejas y propensas a errores.",
    solution: "Nómina calculada en minutos, con impuestos y deducciones aplicadas automáticamente.",
  },
  {
    icon: FileX,
    title: "Generación de Recibos",
    problem: "Crear y enviar recibos de pago uno por uno es lento y tedioso.",
    solution: "Generación y envío masivo de recibos de pago profesionales y conformes a la ley.",
  },
  {
    icon: Brain,
    title: "Planificación Financiera",
    problem: "Incertidumbre al proyectar costos de personal o nuevas contrataciones.",
    solution: "Simula escenarios y obtén proyecciones de costos precisas con la ayuda de Nomi.",
  },
  {
    icon: Shield,
    title: "Seguridad de Datos",
    problem: "La información sensible de los empleados está dispersa y vulnerable.",
    solution: "Datos centralizados y protegidos con encriptación de grado bancario.",
  },
]

export function InfoSection() {
  return (
    <section id="info" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block rounded-lg bg-indigo-100 px-3 py-1 text-sm text-indigo-600 font-medium mb-2">
            La Solución
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 font-sans">
            Deja atrás el caos. Bienvenido a la claridad.
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Entendemos tus frustraciones con la gestión de nóminas. Por eso, hemos creado una solución para cada uno de tus problemas.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bf">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-white rounded-xl border-3 border-indigo-600  overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-indigo-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-900">{feature.title}</h3>
                  </div>
                </div>
                <div className="grid grid-cols-2">
                  <div className="p-6 border-t">
                    <h4 className="font-bold text-gray-900 dark:text-gray-900 mb-2">El Problema</h4>
                    <p className="text-sm font-medium text-gray-900/80 dark:text-gray-900/80">{feature.problem}</p>
                  </div>
                   <div className="p-6 bg-indigo-50 dark:bg-indigo-900/20 border-t border-l border-indigo-200 dark:border-indigo-800">
                    <h4 className="font-bold text-indigo-800 dark:text-indigo-800 mb-2">La Solución</h4>
                    <p className="text-sm font-medium text-indigo-950/90 ">{feature.solution}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
