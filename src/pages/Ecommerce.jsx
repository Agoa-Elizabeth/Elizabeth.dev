export default function Ecommerce() {
  return (
    <div className="container mx-auto px-4 my-10">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
        E-commerce Site
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left Side - Image + Features */}
        <div>
          <img
            src= "/publicimages/Screenshot 2025-05-09 135136.png"
            alt="E-commerce Screenshot"
            className="rounded-xl shadow w-full mb-6"
          />

          <h3 className="text-xl font-semibold mb-2">Key Features:</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>User registration and login</li>
            <li>Shopping cart functionality</li>
            <li>Checkout and payment integration</li>
            <li>Admin dashboard for product management</li>
            <li>Responsive design with Bootstrap</li>
            <li>Shopping cart and checkout functionality</li>
            <li>Payment integration</li>
            <li>Product management</li>
          </ul>
        </div>

        {/* Right Side - Project Overview */}
        <div>
          <h3 className="text-xl font-semibold mb-2">Project Overview:</h3>
          <p className="mb-4 leading-relaxed">
            This is a sample project page for the E-Commerce Site, which I
            implemented for my CSE final technical assessment.
          </p>

          <h3 className="text-xl font-semibold mb-2">Design Workflow:</h3>
          <ul className="list-disc list-inside space-y-1 mb-4">
            <li>Built mobile-first, then optimized for larger screens.</li>
            <li>Modular templates for maintainability.</li>
            <li>Added hover animations and transitions for interactivity.</li>
          </ul>

          <h3 className="text-xl font-semibold mb-2">How I Built It:</h3>
          <p className="mb-2">
            <strong>Tech Used:</strong> Django, Bootstrap, HTML, CSS
          </p>

          <p className="mb-2">
            <strong>Frontend:</strong> HTML and CSS with Bootstrap for a
            responsive and mobile-friendly interface. Reusable layout
            components (navbar, footer, project cards) were created using
            Django templates.
          </p>

          <p className="mb-2">
            <strong>Backend:</strong> Python with Django framework for business
            logic, views, and secure form handling.
          </p>

          <p className="mb-2">
            <strong>Database:</strong> SQLite for structured storage of users,
            products, and sales.
          </p>

          <p className="mb-2">
            <strong>Data Validation:</strong> Django forms and model
            validations ensured correct phone numbers, NIN formats, numeric
            fields, and minimum lengths.
          </p>
        </div>
      </div>

      {/* Impact Section */}
      <div className="bg-gray-100 dark:bg-gray-800 mt-10 p-6 rounded-xl shadow">
        <h4 className="text-xl font-semibold mb-2">Impact</h4>
        <p className="text-blue-600 dark:text-blue-400 leading-relaxed">
          Improves the online shopping experience for users and allows
          business owners to manage and sell products efficiently.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4 mt-10">
        {/* <a
          href="https://github.com/Agoa-Elizabeth/CSE-25-02-ST-ASSESSMENT"
          target="_blank"
          className="px-4 py-2 border border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition"
        >
          GitHub Repo
        </a> */}

        <a
          href="/projects"
          className="px-4 py-2 border border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition"
        >
          Back to Projects
        </a>
      </div>
    </div>
  );
}
