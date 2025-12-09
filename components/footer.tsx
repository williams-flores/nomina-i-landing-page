import { Zap } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="py-6 px-6 bg-background border-t">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-foreground font-sans">NOMINAI</span>
          </div>

          <p className="text-muted-foreground text-xs">© {new Date().getFullYear()} NOMINAI. Producto en desarrollo.</p>
        </div>
      </div>
    </footer>
  )
}
