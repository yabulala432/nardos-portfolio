export default function Services() {
  const services = [
    {
      icon: "📊",
      title: "Social Media Strategy",
      description:
        "Comprehensive strategy development, audience analysis, and content planning tailored to your brand goals.",
    },
    {
      icon: "📸",
      title: "Content Creation",
      description:
        "High-quality visual and video content production that captures your brand essence and engages your audience.",
    },
    {
      icon: "📱",
      title: "Community Management",
      description: "Active engagement, community building, and authentic interactions that foster brand loyalty.",
    },
    {
      icon: "📈",
      title: "Growth & Analytics",
      description: "Data-driven optimization, performance tracking, and strategic growth initiatives across platforms.",
    },
    {
      icon: "🎯",
      title: "Brand Positioning",
      description: "Strategic brand development, messaging refinement, and visual identity creation.",
    },
    {
      icon: "🎬",
      title: "Video Production",
      description: "Professional video content creation, editing, and optimization for maximum engagement.",
    },
  ]

  return (
    <section id="services" className="py-20 sm:py-32 border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive social media solutions designed to elevate your brand and drive meaningful engagement.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-border bg-background hover:border-accent/50 hover:bg-accent/5 transition-all duration-300 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-foreground/70">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
