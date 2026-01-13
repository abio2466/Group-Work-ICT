import { Link } from 'react-router-dom';
import { Vote, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                <Vote className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg">SUG Election</span>
            </div>
            <p className="text-primary-foreground/70 text-sm">
              Empowering students to shape their future through democratic participation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/" className="hover:text-primary-foreground transition-colors">Home</Link></li>
              <li><Link to="/candidates" className="hover:text-primary-foreground transition-colors">Candidates</Link></li>
              <li><Link to="/vote" className="hover:text-primary-foreground transition-colors">Vote Now</Link></li>
              <li><Link to="/about" className="hover:text-primary-foreground transition-colors">About</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/about" className="hover:text-primary-foreground transition-colors">FAQ</Link></li>
              <li><Link to="/about" className="hover:text-primary-foreground transition-colors">Voting Guide</Link></li>
              <li><Link to="/about" className="hover:text-primary-foreground transition-colors">Election Rules</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>electoral@university.edu</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+234 800 SUG VOTE</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Student Union Building</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Student Union Government. All rights reserved.</p>
          <p>One Student, One Vote — Your Voice Matters</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
