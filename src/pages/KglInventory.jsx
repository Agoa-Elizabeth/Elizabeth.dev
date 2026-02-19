export default function KglInventory() {
  return (
    <div className="container mx-auto px-4 my-10">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
        KGL Inventory System
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* LEFT SIDE */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">KGL Inventory System</h2>

          <img
            src="/Screenshot 2026-02-19 154926.png"
            alt="KGL Inventory System"
            className="rounded-xl shadow mb-6"
          />

          <a
            href="https://kgl-project.onrender.com"
            className="inline-block px-5 py-2 rounded border border-blue-500 text-blue-500 hover:bg-blue-50 mt-4"
          >
            Visit Live Site
          </a>

          <h3 className="text-xl font-semibold mb-2">Workflow & Business Logic:</h3>
          <ul className="list-disc list-inside space-y-2 mb-6">
            <li>Only the manager can record procurements.</li>
            <li>Sales agents can only sell in-stock items.</li>
            <li>Inventory levels automatically update on every sale.</li>
            <li>Trusted buyers handled via a dedicated credit sales module.</li>
            <li>Director (Mr. Orban) can view aggregated branch reports only.</li>
          </ul>

          <h3 className="text-xl font-semibold mb-2">Key Features:</h3>
          <ul className="list-disc list-inside space-y-3">
            <li>
              <strong>Procurement module:</strong> Manager-only procurement entry.
            </li>
            <li>
              <strong>Sales & Stock Control:</strong> Real-time stock updates +
              alerts.
            </li>
            <li>
              <strong>Credit Sales Tracking:</strong> Handles deferred payments,
              due dates, buyer info.
            </li>
            <li>
              <strong>Admin Dashboard:</strong> Role-based dashboards with custom
              views per user.
            </li>
            <li>
              <strong>Validation & UX:</strong> Clean forms with strong
              validations to avoid errors.
            </li>
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <h3 className="text-2xl font-semibold mb-3">
            Karibu Groceries LTD Wholesale Produce Management System
          </h3>

          <h4 className="text-xl font-semibold mb-2">Project Overview:</h4>
          <p className="mb-4 leading-relaxed">
            Karibu Groceries LTD (KGL) is a wholesale distributor of cereals,
            operating across two branches. Previously, operations were recorded
            manually in black books—leading to inefficiencies and poor
            visibility. I built a full web-based management system to digitize
            procurement, stock tracking, sales, credit transactions, and
            role-based access.
          </p>

          <h2 className="text-xl font-semibold mb-2">How I Built It:</h2>

          <p className="mb-3">
            <strong>Tech Used:</strong> Django, Bootstrap, SQLite, HTML, CSS
          </p>

          <p className="mb-3">
            <strong>Frontend:</strong> HTML & CSS with Bootstrap for responsive
            design. Templates built using Django’s templating engine—clean and
            reusable UI.
          </p>

          <p className="mb-3">
            <strong>Backend:</strong> Python (Django) handling all business
            logic, views, security, and forms.
          </p>

          <p className="mb-3">
            <strong>Database:</strong> SQLite storing structured data (users,
            procurements, stock levels, sales, credit sales).
          </p>

          <p className="mb-3">
            <strong>Authentication:</strong> Role-based access via Django Auth:
            Manager → Sales Agent → Director.
          </p>

          <p className="mb-3">
            <strong>Data Validation:</strong> Django Forms + Model validations
            ensure clean inputs (NIN, numbers only, phone numbers, etc.).
          </p>
        </div>
      </div>

      {/* IMPACT SECTION */}
      <div className="bg-gray-100 dark:bg-gray-800 mt-10 p-6 rounded-xl shadow">
        <h4 className="text-xl font-semibold mb-2">Impact</h4>
        <p className="text-blue-600 dark:text-blue-400 leading-relaxed">
          The system transformed KGL from manual, error-prone processes to an
          efficient digital workflow. It improves accuracy, visibility, and
          decision-making while enabling the company to scale confidently.
        </p>
      </div>

      {/* BUTTONS */}
      <div className="flex flex-wrap gap-4 mt-10">
        {/* <a
          href="https://github.com/Agoa-Elizabeth/kgl_project"
          target="_blank"
          className="px-4 py-2 border border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition"
        >
          GitHub Repo
        </a> */}

        <a
          href="https://kgl-project.onrender.com"
          className="inline-block px-5 py-2 rounded border border-blue-500 text-blue-500 hover:bg-blue-50"
        >
          Visit Live Site
        </a>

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
