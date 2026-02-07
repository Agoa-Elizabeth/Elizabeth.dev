export default function Fundezer() {
  return (
    <div className="container mx-auto px-4 my-10">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Fundezer — Medical Fundraising Platform
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* LEFT SIDE */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Live Medical Fundraising System
          </h2>

          <img
            src= "/publicimages/Screenshot 2026-01-29 145950.png"
            alt="Fundezer platform preview"
            className="rounded-xl shadow mb-6"
          />

          <a
            href="http://167.99.104.79:3000/"
            className="px-5 py-2 rounded border border-blue-500 text-blue-500 hover:bg-blue-50"
          >
            Visit Live Site
          </a>

          <h3 className="text-xl font-semibold mt-6 mb-2">
            Workflow & Business Logic:
          </h3>

          <ul className="list-disc list-inside space-y-2 mb-6">
            <li>Campaigners create medical fundraising campaigns.</li>
            <li>Hospitals verify patient cases and upload treatment details.</li>
            <li>Donors browse campaigns and make secure donations.</li>
            <li>Progress bars update automatically based on funds raised.</li>
            <li>Admins approve, monitor, and manage all platform activities.</li>
          </ul>

          <h3 className="text-xl font-semibold mb-2">Key Features:</h3>

          <ul className="list-disc list-inside space-y-3">
            <li>
              <strong>Campaign Creation:</strong> Easy setup with images, target
              amount, story, and documents.
            </li>

            <li>
              <strong>Secure Donations:</strong> One-time & recurring donations
              with real-time tracking.
            </li>

            <li>
              <strong>Role-Based Dashboards:</strong> Donor, Campaigner, Hospital,
              and Admin views.
            </li>

            <li>
              <strong>Transparency:</strong> Funding progress, donor history, and
              status updates visible to users.
            </li>

            <li>
              <strong>Notifications:</strong> Alerts for donations, approvals,
              and milestones.
            </li>
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <h3 className="text-2xl font-semibold mb-3">
            Project Overview
          </h3>

          <p className="mb-4 leading-relaxed">
            Fundezer is a healthcare-focused crowdfunding platform that helps
            patients raise money for medical treatment through community
            support. It connects donors, campaigners, and hospitals in one
            transparent digital ecosystem, reducing delays and financial barriers
            to life-saving care.
          </p>

          <h2 className="text-xl font-semibold mb-2">How I Built It:</h2>

          <p className="mb-3">
            <strong>Frontend:</strong> React + Tailwind CSS for responsive UI and
            modern user experience.
          </p>

          <p className="mb-3">
            <strong>Backend:</strong> Node.js / Express handling APIs, business
            logic, authentication, and payment processing.
          </p>

          <p className="mb-3">
            <strong>Database:</strong> MongoDB/PostgreSQL storing users,
            campaigns, donations, and hospital records.
          </p>

          <p className="mb-3">
            <strong>Authentication:</strong> Secure JWT-based login with
            role-based permissions.
          </p>

          <p className="mb-3">
            <strong>Validation:</strong> Strong server + client-side validation
            for forms, amounts, and user data.
          </p>

          <p className="mb-3">
            <strong>Deployment:</strong> Hosted on Render with production-ready
            builds and environment configs.
          </p>
        </div>
      </div>

      {/* IMPACT SECTION */}
      <div className="bg-gray-100 dark:bg-gray-800 mt-10 p-6 rounded-xl shadow">
        <h4 className="text-xl font-semibold mb-2">Impact</h4>

        <p className="text-blue-600 dark:text-blue-400 leading-relaxed">
          Fundezer enables individuals and families to access medical treatment
          faster by connecting them directly with compassionate donors. The
          platform improves transparency, trust, and efficiency in healthcare
          fundraising while empowering communities to save lives together.
        </p>
      </div>

      {/* BUTTONS */}
      <div className="flex flex-wrap gap-4 mt-10">
        <a
          href="http://167.99.104.79:3000/"
          className="px-5 py-2 rounded border border-blue-500 text-blue-500 hover:bg-blue-50"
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
