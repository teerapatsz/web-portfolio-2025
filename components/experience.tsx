export default function Experience() {
  return (
    <section id="experience" className="py-20 px-12 border-b border-border">
      <h3 className="text-3xl font-semibold text-foreground mb-12 animate-slideUp">Experience</h3>
      <div className="max-w-3xl space-y-8">
        <div className="border-l-4 border-primary pl-8 py-4 animate-slideUp transition-all duration-300 hover:pl-10">
          <div className="flex items-start justify-between mb-3 gap-4">
            <div className="flex-1">
              <h4 className="text-xl font-semibold text-foreground">Fullstack Developer Intern</h4>
              <p className="text-base text-primary font-500 mt-1">DENSO (Thailand) Company Limited</p>
            </div>
            <span className="text-sm text-muted-foreground whitespace-nowrap">Dec 2024 - Apr 2025</span>
          </div>
          <p className="text-foreground leading-relaxed opacity-90">
            UI design and development of web application features. Collaborated with team members to deliver
            high-quality software solutions.
          </p>
        </div>
      </div>
    </section>
  )
}
