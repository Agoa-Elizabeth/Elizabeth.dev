const Contact = () => {
  return (
    <div>
      {/* Contact Section */}
      <div className="container mx-auto my-12 px-4 container-glow p-8">
        <br />
        <h2 className="text-center text-3xl font-bold mb-8">Let's Connect</h2>
        <p className="text-center mb-12 text-lg">
          Have a project in mind or just want to say hello? Fill out the form
          below, and I'll get back to you soon!
        </p>

        <div className="max-w-2xl mx-auto">
          <form method="post" action="https://formspree.io/f/xeozrgvo" className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="your first and last name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="name@gmail.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              ></textarea>
            </div>
            <div className="text-center">
              <button 
                type="submit" 
                className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary-dark transition-colors duration-300 font-medium"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Contact Info */}
      <div className="container mx-auto text-center my-12 px-4 container-glow p-8">
        <br />
        <div className="space-y-4 mb-8">
          <p className="text-lg">
            <strong>Email:</strong>{' '}
            <a 
              href="mailto:elizabethagoa@gmail.com"
              className="text-primary hover:underline"
            >
              elizabethagoa@gmail.com
            </a>
          </p>
          <p className="text-lg">
            <strong>Phone:</strong> +256 784 252 949
          </p>
        </div>

        <div className="flex justify-center space-x-4 mb-8">
          <a
            href="https://linkedin.com/in/Elizabeth Agoa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-primary text-primary px-4 py-2 rounded hover:bg-primary hover:text-white transition-colors duration-300"
          >
            <i className="fab fa-linkedin"></i> LinkedIn
          </a>
          <a
            href="https://github.com/Agoa-Elizabeth"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-primary text-primary px-4 py-2 rounded hover:bg-primary hover:text-white transition-colors duration-300"
          >
            <i className="fab fa-github"></i> GitHub
          </a>
          <a
            href="https://wa.me/256784252949"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-green-500 text-green-500 px-4 py-2 rounded hover:bg-green-500 hover:text-white transition-colors duration-300"
          >
            <i className="bi bi-whatsapp"></i> WhatsApp
          </a>
        </div>

        {/* Map Section */}
        <div className="mt-8">
          <h5 className="text-xl font-semibold mb-6">My Location (Kampala, Uganda)</h5>
          <div className="max-w-2xl mx-auto">
            <iframe
              src="https://www.google.com/maps?q=Kampala,+Uganda&output=embed"
              width="100%"
              height="300"
              style={{ border: 0, borderRadius: '10px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kampala, Uganda Location"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact