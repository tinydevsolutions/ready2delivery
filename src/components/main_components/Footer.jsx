import Container from '../main_components/Container';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-slate-300 p-3">
      <Container>
        {/* Top Footer */}
        <div className="grid gap-10 py-16 md:grid-cols-4 max-w-7xl mx-auto">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-extrabold text-white">
              Ready<span className="text-orange-500">2</span>Delivery
            </h3>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Fast, reliable and local delivery services across Pollachi and
              nearby towns. Trusted by businesses and individuals.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/track" className="hover:text-white transition">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="space-y-3 text-sm">
              <li>Same-day Delivery</li>
              <li>Medical Logistics</li>
              <li>Grocery & Food</li>
              <li>Parcel Pickup</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>

            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-orange-500" />
                <span>Pollachi, Tamil Nadu</span>
              </li>

              <li className="flex gap-3">
                <Phone className="h-5 w-5 text-orange-500" />
                <a
                  href="tel:+914259123456"
                  className="hover:text-white transition"
                >
                  +91 4259 123 456
                </a>
              </li>

              <li className="flex gap-3">
                <Mail className="h-5 w-5 text-orange-500" />
                <a
                  href="mailto:support@ready2service.in"
                  className="hover:text-white transition"
                >
                  support@ready2service.in
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 max-w-7xl mx-auto">
        <Container>
          <div className="flex flex-col items-center justify-between gap-4 py-6 text-sm text-slate-400 md:flex-row">
            <p>
              © {new Date().getFullYear()} Ready 2 Delivery. All rights
              reserved.
            </p>

            <div className="flex flex-col items-center gap-2 md:flex-row md:gap-4">
              <p>
                Headquartered in <span className="text-white">Pollachi</span>
              </p>

              <span className="hidden md:block text-slate-600">|</span>

              <p>
                Designed by{' '}
                <a
                  href="https://tinydevsolutions.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-slate-300 hover:text-white transition"
                >
                  TinyDevSolutions
                </a>
              </p>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
