const Projects = () => {
  const projects = [
    {
      title: "Fundezer healthcare crowdfunding platform",
      description: "Fundezer is a health crowdfunding platform that helps patients raise money for medical treatments by connecting them with donors, hospitals, and campaigners in one secure system.",
      link: "/projects/fundezer",
      image: "/publicimages/Screenshot 2026-01-29 145950.png"
    },
    {
      title: "KGL Inventory system",
      description: "An inventory system mostly for tracking sales and stock built with Django and Bootstrap.",
      link: "/projects/kgl-inventory",
      image: "/publicimages/Screenshot 2025-08-07 085526.png"
    },
    {
      title: "E-Commerce Site",
      description: "Technical assessment about create responsive and validated forms.",
      link: "/projects/ecommerce-site",
      image: "/publicimages/Screenshot 2025-05-09 135136.png"
    },
    {
      title: "Portfolio Website",
      description: "This website — built with React, Tailwind CSS & love!",
      link: "/projects/portfolio",
      image: "/publicimages/Screenshot 2025-09-21 085858.png"
    }
  ]

  return (
    <div>
      {/* Projects Preview */}
      <div className="container mx-auto my-12 px-4 container-glow p-8">
        <h2 className="text-center text-3xl font-bold mb-8">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden h-full flex flex-col">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex-grow flex flex-col">
                <h2 className="text-xl font-semibold mb-4 text-primary">{project.title}</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow">{project.description}</p>
                <a
                  href={project.link}
                  className="inline-block border border-primary text-primary px-4 py-2 rounded hover:bg-primary hover:text-white transition-colors duration-300 self-start"
                >
                  View Details
                </a>

                 {/* <a
                  href="https://kgl-project.onrender.com"
                  className="inline-block border border-primary text-primary px-4 py-2 rounded hover:bg-primary hover:text-white transition-colors duration-300 self-start"
                >
                  Visit Live Site
                </a> */}

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <div className="container mx-auto text-center my-12 px-4 container-glow p-8">
        <br />
        <h3 className="text-2xl font-bold mb-4">Have a project in mind?</h3>
        <p className="mb-6">Let's work together and make something great.</p>
        <a
          href="/contact"
          className="inline-block border border-primary text-primary px-6 py-2 rounded hover:bg-primary hover:text-white transition-colors duration-300"
        >
          Contact Me
        </a>
        <br /><br />
      </div>
    </div>
  )
}

export default Projects