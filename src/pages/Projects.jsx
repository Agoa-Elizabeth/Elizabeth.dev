const Projects = () => {
  const projects = [
    {
      title: "KGL Inventory system",
      description: "An inventory system mostly for tracking sales and stock built with Django and Bootstrap.",
      link: "/projects/kgl-inventory"
    },
    {
      title: "E-Commerce Site",
      description: "Technical assessment about create responsive and validated forms.",
      link: "/projects/ecommerce-site"
    },
    {
      title: "Portfolio Website",
      description: "This website — built with React, Tailwind CSS & love!",
      link: "/projects/portfolio"
    }
  ]

  return (
    <div>
      {/* Projects Preview */}
      <div className="container mx-auto my-12 px-4 container-glow p-8">
        <h2 className="text-center text-3xl font-bold mb-8">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 h-full flex flex-col">
              <div className="flex-grow">
                <h2 className="text-xl font-semibold mb-4 text-primary">{project.title}</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6">{project.description}</p>
              </div>
              <a 
                href={project.link} 
                className="inline-block border border-primary text-primary px-4 py-2 rounded hover:bg-primary hover:text-white transition-colors duration-300 self-start"
              >
                View Details
              </a>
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