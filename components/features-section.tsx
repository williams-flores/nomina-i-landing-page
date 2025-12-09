import { Calculator, FileText, Sparkles, Shield } from "lucide-react"

const features = [
  {
    icon: Calculator,
    title: "Automatización total",
    description: "Cálculos de sueldos, bonos y deducciones sin errores.",
  },
  {
    icon: FileText,
    title: "Recibos profesionales",
    description: "Genera PDFs listos para enviar en segundos.",
  },
  {
    icon: Sparkles,
    title: "Asistente con IA",
    description: "Responde dudas y simula escenarios laborales.",
  },
  {
    icon: Shield,
    title: "Seguro en la nube",
    description: "Tus datos protegidos y disponibles 24/7.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 px-6 bg-[#0F172A]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 font-sans">¿Por qué NOMINAI?</h2>
          <p className="text-gray-400">Una solución moderna para PYMEs y contadores.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="bg-white/5 backdrop-blur-sm p-5 rounded-xl border border-white/10 hover:border-[#2563EB]/50 transition-all"
              >
                <div className="w-10 h-10 bg-[#2563EB]/20 rounded-lg flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-[#2563EB]" />
                </div>
                <h3 className="text-white font-semibold mb-1 text-sm">{feature.title}</h3>
                <p className="text-gray-400 text-xs">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
