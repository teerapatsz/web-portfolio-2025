export default function About() {
  return (
    <section id="about-detail" className="py-20 px-12 border-b border-border">
      <h3 className="text-3xl font-semibold text-foreground mb-12 animate-slideUp">About</h3>
      <div className="max-w-3xl space-y-6 text-foreground leading-relaxed">
        <p className="text-lg opacity-90 animate-slideUp" style={{ animationDelay: "0.1s" }}>
          I&apos;m a fullstack developer passionate about building scalable web and mobile applications. With a GPAX of 3.25
          and TOEIC score of 705, I bring both technical expertise and communication skills to every project.
        </p>
        <p className="text-lg opacity-90 animate-slideUp" style={{ animationDelay: "0.2s" }}>
          My experience includes a fullstack developer internship at DENSO (Thailand) where I designed and developed web
          application features. I&apos;m proficient in modern tech stacks including React, Next.js, Node.js, and cloud
          technologies.
        </p>
      </div>
    </section>
  )
}
