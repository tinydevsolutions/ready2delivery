import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Container from '../main_components/Container';
import logo from '../../assets/logo.png';
import { Phone } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <Container>
        <div className="flex items-center justify-between h-14 sm:h-16 p-2 max-w-7xl mx-auto">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Ready 2 Delivery"
              className="h-8 sm:h-10 md:h-12 w-auto"
            />
          </Link>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link to="/track">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6"
              >
                Track
              </Button>
            </Link>

            <a href="tel:9000000000">
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 flex items-center gap-1"
              >
                <Phone className="h-4 w-4" />
                <span className="hidden sm:inline">Call</span>
              </Button>
            </a>
          </div>
        </div>
      </Container>
    </header>
  );
}
