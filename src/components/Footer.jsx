const Footer = () => {
  return (
    <footer className="text-center py-4 mt-5">
      <div className="container mx-auto px-4">
        <p className="mb-1">&copy; 2025 Elizabeth Agoa. All rights reserved.</p>
        <p className="mb-1">Made with ❤️ using React & Tailwind CSS</p>
        <div className="flex justify-center space-x-4 mt-2">
          <a 
            href="https://github.com/Agoa-Elizabeth" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            <i className="fab fa-github"></i> GitHub
          </a>
          <a 
            href="https://linkedin.com/in/elizabethagoa" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            <i className="fab fa-linkedin"></i> LinkedIn
          </a>
          <a 
            href="mailto:elizabethagoa@gmail.com"
            className="text-primary hover:underline"
          >
            <i className="fas fa-envelope"></i> Email
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer