import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="container mx-auto my-12 px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-2/3 text-center md:text-left mb-8 md:mb-0">
            <br />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Hello! I'm <strong>Elizabeth Agoa</strong>
            </h1>
            <h2 className="text-xl md:text-2xl mb-6">
              I design and build full-stack web applications using Django and modern tools.
            </h2>
            <div className="md:w-full">
              <h4 className="mb-6">
                Hello! I'm <strong>Elizabeth Agoa</strong>, a passionate software
                developer based in Kampala. I specialize in building backend web
                applications with <strong>Django</strong>, <strong>Html</strong>, and{' '}
                <strong>Bootstrap</strong>.
              </h4>
              <h4 className="mb-6">
                With a background in Certificate in software engineering with python and
                still learning and advancing, I enjoy creating clean, responsive, and
                functional websites that solve real-world problems. I'm always eager
                to learn new technologies and collaborate on exciting projects.
              </h4>
              <h4 className="mb-6">
                In my free time, I love contributing to open-source, talking and
                encouraging my fellow youth mostly young girls that the tech world is
                not only for men, and exploring UX design trends.
              </h4>
              <a
                href="/Agoa-Elizabeth-CV.docx.pdf"
                className="inline-block border border-primary text-primary px-6 py-2 rounded hover:bg-primary hover:text-white transition-colors duration-300 mt-3"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV
              </a>

              <a
                href="https://github.com/Agoa-Elizabeth/portfolio-site"
                target="_blank"
                className="px-5 py-2 rounded border border-blue-500 text-blue-500 hover:bg-blue-50 ml-3"
              >
                GitHub
              </a>

              <Link
                to="/contact"
                className="inline-block border border-green-500 text-green-500 px-6 py-2 rounded hover:bg-green-500 hover:text-white transition-colors duration-300 ml-3"
              >
                Hire Me
              </Link>

            </div>
          </div>
          <div className="md:w-1/3 text-center">
            <img
              src="/liz.jpg"
              alt="Elizabeth Agoa"
              className="w-96 h-120 rounded-full mx-auto border-4 border-gray-200"
            />
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="container mx-auto my-12 px-4 container-glow p-8">
        <br />
        <h1 className="text-center mb-8">Skills & Technologies</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm h-full">
            <div className="text-center">
              <h4 className="text-lg font-semibold">
                <i className="fa-brands fa-python fa-xl text-yellow-500"></i> Python & Django
              </h4>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm h-full">
            <div className="text-center">
              <h4 className="text-lg font-semibold">
                <i className="fa-brands fa-html5 fa-xl text-orange-600"></i> HTML
                <br /><br />
                <i className="fa-brands fa-css3 fa-xl text-blue-600"></i> CSS
                <br /><br />
                <i className="fa-brands fa-bootstrap fa-xl text-purple-600"></i> Bootstrap
              </h4>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm h-full">
            <div className="text-center">
              <h4 className="text-lg font-semibold">
                <i className="fa-brands fa-js fa-xl text-yellow-400"></i> JavaScript
                <br /><br />
                <i className="fa-brands fa-react fa-xl text-blue-400"></i> React
              </h4>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm h-full">
            <div className="text-center">
              <h4 className="text-lg font-semibold">
                <i className="fa-brands fa-github fa-xl text-black"></i> Git
                <br /><br />
                <i className="fa-brands fa-docker fa-xl text-blue-700"></i> Docker
              </h4>
            </div>
          </div>
        </div>
      </div>

      {/* Experience and Skills */}
      <div className="container mx-auto my-12 px-4 container-glow p-8">
        <br />
        <h1 className="text-center mb-8">Experience & Skills</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h1 className="text-2xl font-bold mb-4">Soft Skills</h1>
            <ul className="list-disc pl-6">
              <li>Communication</li>
              <li>Problem Solving</li>
              <li>Leadership</li>
              <li>Leadership - (Working with a group or collaboration)</li>
            </ul>
          </div>
          <div>
            <h1 className="text-2xl font-bold mb-4">Experience</h1>
            <ul className="list-disc pl-6">
              <li>Freelance Web Developer (2025–Present)</li>
              <li>Hands on experience 2025</li>
              <li>Personal Projects – E-commerce store, Portfolio site</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="container mx-auto text-center my-12 px-4 container-glow p-8">
        <br />
        <h4 className="text-xl mb-4">Want to collaborate or hire me?</h4>
        <p className="mb-6">I'm open to freelance projects, internships. Let's connect!</p>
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

export default Home