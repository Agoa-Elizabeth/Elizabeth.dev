export default function Portfolio() {
  return (
    <div className="container mx-auto px-4 my-10">
      <h1 className="text-3xl font-bold text-center mb-10">
        Portfolio Website
      </h1>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Left Section - Image + Lists */}
        <div>
          <img
            src= "/publicimages/Screenshot 2025-09-21 085858.png"
            alt="Portfolio Screenshot"
            className="rounded-lg shadow-lg w-full"
          />

          <h3 className="text-xl font-semibold mt-6">Design Workflow:</h3>
          <ul className="list-disc ml-6 mt-2 space-y-1">
            <li>Built mobile-first, then optimized for larger screens.</li>
            <li>Modular templates for maintainability.</li>
            <li>Hover animations and transitions for interactivity.</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6">Key Features:</h3>
          <ul className="list-disc ml-6 mt-2 space-y-1">
            <li>Project showcase with individual detail pages.</li>
            <li>Contact form with backend validation.</li>
            <li>About section for skills and background.</li>
            <li>Fully responsive navbar and layout.</li>
          </ul>
        </div>

        {/* Right Section - Description */}
        <div>
          <h3 className="text-xl font-semibold">Project Overview:</h3>
          <p className="mt-3 text-gray-700">
            This Portfolio Website is a personal branding platform designed to
            showcase my projects, technical skills, and contact information in a
            clean, responsive layout. It serves as both an interactive CV and a
            live demonstration of my web development skills.
          </p>

          <h2 className="text-2xl font-semibold mt-6">How I Built It:</h2>
          <p className="mt-2">
            <strong>Tech Used:</strong> Django, Bootstrap, HTML, CSS
          </p>

          <p className="mt-2 text-gray-700">
            <strong>Frontend:</strong> HTML and CSS with Bootstrap for responsive
            design. Used Django’s templating engine to build reusable UI
            components like navbar, footer, and project cards.
          </p>
        </div>
      </div>

      {/* Impact Card */}
      <div className="mt-10 p-6 rounded-lg shadow bg-gray-100">
        <h4 className="text-xl font-semibold mb-3">Impact</h4>
        <p className="text-blue-600">
          The portfolio reflects my technical skills and demonstrates my ability
          to deliver clean, functional, user-centered designs. It provides
          employers and clients a quick and elegant view of my work and serves
          as a foundation I continue to build on.
        </p>
      </div>

      {/* Buttons */}
      <div className="mt-10 flex flex-wrap gap-4">
        {/* <a
          href="https://github.com/Agoa-Elizabeth/portfolio-site"
          target="_blank"
          className="px-5 py-2 rounded border border-blue-500 text-blue-500 hover:bg-blue-50"
        >
          GitHub Repo
        </a> */}

        <a
          href="/"
          className="px-5 py-2 rounded border border-blue-500 text-blue-500 hover:bg-blue-50"
        >
          Visit Live Site
        </a>

        <a
          href="/projects"
          className="px-5 py-2 rounded border border-blue-500 text-blue-500 hover:bg-blue-50"
        >
          Back to Projects
        </a>
      </div>
    </div>
  );
}
