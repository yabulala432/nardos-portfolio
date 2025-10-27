export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 mb-8">
          <div>
            <h3 className="font-semibold mb-4">Nardos Zelalem</h3>
            <p className="text-sm text-muted-foreground">
              Social Media Manager & Content Creator specializing in brand growth and digital engagement.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {["About", "Services", "Portfolio", "Experience", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-muted-foreground hover:text-accent transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="space-y-2 text-sm">
              <p>
                <a href="tel:+251981782121" className="text-muted-foreground hover:text-accent transition-colors">
                  +251 981 782 121
                </a>
              </p>
              <p>
                <a
                  href="mailto:kehlenethan43@gmail.com"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  kehlenethan43@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; 2025 Nardos Zelalem. All rights reserved.</p>
          <p>Crafted with passion for social media excellence</p>
        </div>
      </div>
    </footer>
  )
}
