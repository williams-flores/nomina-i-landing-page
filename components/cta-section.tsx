export function CtaSection() {
  return (
    <section id="cta" className="w-full py-12 md:py-24 lg:py-32  bg-indigo-600 text-white from-indigo-50 to-purple-50/50 dark:from-slate-900 dark:to-slate-800  dark:bg-gradient-to-br" >
      <div className="container px-4 md:px-6 mx-auto flex flex-col items-center justify-center space-y-4 text-center">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-white">
            ¿Listo para digitalizar tu nómina?
          </h2>
          <p className="max-w-[600px] text-white md:text-xl jus">
            Únete a la lista de espera y sé el primero en experimentar el futuro de la  gestión de nóminas.
          </p>
        </div>
        <a
          href="#waitlist-form"
          className="bg-white text-indigo-600 px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-200 transition-all"
        >
          Unirse a la Waitlist
        </a>
      </div>
    </section>
  )
}
