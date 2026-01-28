import Container from '../main_components/Container';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function ContactCTA() {
  return (
    <section className="bg-white/60 py-20">
      <Container>
        <div className="text-center max-w-4xl mx-auto">
          {/* Location */}
          <div className="flex items-center justify-center gap-2 text-blue-600 font-medium mb-4">
            <MapPin className="h-5 w-5" />
            <span>Headquartered in Pollachi</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a]">
            Ready to send your package?
          </h2>

          {/* Contact Cards */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {/* Call Card */}
            <a
              href="tel:+914259123456"
              className="flex items-center gap-4 justify-center rounded-xl bg-[#f8fafc] px-6 py-5 hover:shadow-md transition"
            >
              <Phone className="h-6 w-6 text-blue-600" />
              <div className="text-left">
                <p className="text-xs font-semibold text-[#64748b] uppercase">
                  Call us directly
                </p>
                <p className="text-lg font-bold text-[#0f172a]">
                  +91 4259 123 456
                </p>
              </div>
            </a>

            {/* Email Card */}
            <a
              href="mailto:support@ready2service.in"
              className="flex items-center gap-4 justify-center rounded-xl bg-[#f8fafc] px-6 py-5 hover:shadow-md transition"
            >
              <Mail className="h-6 w-6 text-blue-600" />
              <div className="text-left">
                <p className="text-xs font-semibold text-[#64748b] uppercase">
                  Email inquiry
                </p>
                <p className="text-lg font-bold text-[#0f172a]">
                  support@ready2service.in
                </p>
              </div>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
