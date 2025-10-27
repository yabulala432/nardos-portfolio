export default function Portfolio() {
  const projects = [
    {
      name: "Noah Marketing",
      category: "Social Media Management",
      description: "Comprehensive social media management strategies and content creation",
      metrics: "150K+ reach",
      // image url is in public folder named noah.jpg
      image: "/noah.jpg",
    },
    {
      name: "Grub on Burger",
      category: "Food & Beverage",
      description: "Brand promotion and product showcase content creation",
      metrics: "50K+ followers",
      image: "/grub.jpg",
    },
    {
      name: "Davis Furniture",
      category: "Retail",
      description: "Product launches and brand storytelling for furniture retail",
      metrics: "35K+ engagement",
      image: "/furniture.jpg",
    },
    {
      name: "Eltex Garment",
      category: "Fashion",
      description: "Fashion content creation and brand identity development",
      metrics: "45K+ followers",
      image: "👗",
    },
    {
      name: "2BF Food Complex",
      category: "Food & Beverage",
      description: "Multi-brand content management and community engagement",
      metrics: "200K+ reach",
      image: "/2bf.jpg",
    },
    {
      name: "Doc Health Consultancy",
      category: "Healthcare",
      description: "Psychiatry, Mental health awareness campaigns and digital outreach",
      metrics: "80K+ reach",
      image: "/doc.png",
    },
  ]

  return (
    <section id="portfolio" className="py-20 sm:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Portfolio</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Diverse brands across industries, all elevated through strategic social media management.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl border border-border bg-linear-to-br from-muted/50 to-background hover:border-accent/50 transition-all duration-300"
            >
              <div className="aspect-square flex items-center justify-center bg-linear-to-br from-accent/20 to-accent/5 text-6xl group-hover:scale-110 transition-transform duration-300">
                <img src={project.image} alt={project.name} className="object-cover w-full h-full" />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-accent uppercase tracking-wider">{project.category}</p>
                    <h3 className="text-lg font-semibold mt-1">{project.name}</h3>
                  </div>
                </div>
                <p className="text-sm text-foreground/70">{project.description}</p>
                <div className="pt-2 border-t border-border">
                  <p className="text-sm font-semibold text-accent">{project.metrics}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
