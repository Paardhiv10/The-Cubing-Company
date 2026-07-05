import { Instagram, Linkedin, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="/images/tcc_logo.png" alt="The Cubing Company" />
          <p>Premium tools for speedcubers, built by speedcuber.</p>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#tools">Tools</a>
          <a href="#about">About</a>
        </div>

        <div className="footer-col">
          <h3>Connect</h3>
          <a href="https://www.instagram.com/the_cubing_company/" target="_blank" rel="noopener">
            <Instagram size={16} /> Instagram
          </a>
          <a href="https://www.linkedin.com/company/95701940/admin/dashboard/" target="_blank" rel="noopener">
            <Linkedin size={16} /> LinkedIn
          </a>
          <a href="https://www.facebook.com/people/CubeCoast/100091137981360/" target="_blank" rel="noopener">
            <Facebook size={16} /> Facebook
          </a>
        </div>

        <div className="footer-col">
          <h3>Contact</h3>
          <a href="mailto:cubecoast22@gmail.com"><Mail size={16} /> cubecoast22@gmail.com</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; 2026 The Cubing Company. All rights reserved.</p>
      </div>
    </footer>
  );
}
