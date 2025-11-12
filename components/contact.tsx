export default function Contact() {
  return (
    <section id="contact" className="py-20 px-12">
      <h3 className="text-3xl font-semibold text-foreground mb-12 animate-slideUp">Get In Touch</h3>
      <div className="max-w-3xl space-y-8">
        <p className="text-lg text-foreground leading-relaxed opacity-90 animate-slideUp">
          I&apos;m always interested in hearing about new projects and opportunities. Feel free to reach out!
        </p>

        <div className="space-y-6 animate-slideUp" style={{ animationDelay: "0.1s" }}>
          <div className="pb-6 border-b border-border">
            <p className="text-sm text-primary font-semibold mb-3 uppercase tracking-wide">Email</p>
            <a
              href="mailto:team14457@gmail.com"
              className="text-foreground text-lg hover:text-primary transition-colors duration-300 hover-glow"
            >
              team14457@gmail.com
            </a>
          </div>

          <div className="pb-6 border-b border-border">
            <p className="text-sm text-primary font-semibold mb-3 uppercase tracking-wide">Phone</p>
            <a
              href="tel:0918218718"
              className="text-foreground text-lg hover:text-primary transition-colors duration-300 hover-glow"
            >
              (+66) 918-218-718
            </a>
          </div>

          <div>
            <p className="text-sm text-primary font-semibold mb-3 uppercase tracking-wide">Social</p>
            <div className="flex gap-6">
              <a
                href="https://www.facebook.com/team.Sevennight/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-primary transition-colors duration-300 font-500 hover-glow"
              >
                Facebook
              </a>
              <a
                href="https://line.me/ti/p/0918218718"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-primary transition-colors duration-300 font-500 hover-glow"
              >
                Line
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
