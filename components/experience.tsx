export default function Experience() {
  const experiences = [
    {
      title: "Content Creator & Host",
      company: "Noah Marketing, Doc Medical Center",
      location: "Qatar",
      period: "2023 – Present",
      highlights: [
        "Produced and hosted engaging health-focused content for social media and public platforms",
        "Managed digital campaigns that increased audience engagement and brand visibility",
        "Worked closely with marketing teams to align messaging with center goals",
      ],
    },
    {
      title: "Psychiatrist",
      company: "Doc Health Consultancy",
      location: "Addis Ababa",
      period: "2023 – 2025",
      highlights: [
        "Provided psychiatric consultation and mental health support to diverse clients",
        "Collaborated with multidisciplinary teams to deliver patient-centered care",
        "Engaged in mental health awareness campaigns and digital outreach",
      ],
    },
    {
      title: "Host & Content Creator",
      company: "Multiple Brands (Grub on Burger, Davis Furniture, Eltex Garment, 2BF Food Complex)",
      location: "Ethiopia & Qatar",
      period: "2023 – Present",
      highlights: [
        "Created and hosted promotional content to highlight brand stories and new products",
        "Managed and grew multiple business accounts by developing creative strategies",
        "Enhanced customer engagement through storytelling and visual branding",
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 sm:py-32 border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A proven track record of success across diverse industries and markets.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative pl-8 pb-8 border-l-2 border-accent/30 hover:border-accent/60 transition-colors"
            >
              <div className="absolute -left-4 top-0 w-6 h-6 rounded-full bg-accent border-4 border-background" />

              <div className="space-y-3">
                <div>
                  <h3 className="text-xl font-semibold">{exp.title}</h3>
                  <p className="text-accent font-medium">{exp.company}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-1">
                    <span>{exp.location}</span>
                    <span>•</span>
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="space-y-2 mt-4">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-3 text-foreground/80">
                      <span className="text-accent mt-1">→</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
