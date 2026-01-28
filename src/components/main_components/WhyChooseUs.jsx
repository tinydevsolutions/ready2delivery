import Container from '../main_components/Container';
import { ShieldCheck, Zap, MapPin, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import truck from '../../assets/truck.png';

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 p-3">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* LEFT IMAGE CARD WITH TESTIMONIAL */}
          <div className="relative">
            <div className="relative h-[420px] rounded-[28px] overflow-hidden bg-[#adcba9]">
              {/* Truck Image */}
              <img
                src={truck}
                alt="Delivery Truck"
                className="absolute inset-0 m-auto w-[85%] max-w-none object-contain"
              />

              {/* Bottom Title */}
              {/* <div className="absolute bottom-6 left-6 right-6 text-white">
                <h3 className="text-2xl font-bold leading-tight">
                  On-time Every Time
                </h3>
                <p className="mt-1 text-sm opacity-90">
                  Serving Pollachi & surrounding villages
                </p>
              </div> */}

              {/* TESTIMONIAL OVERLAY */}
              <div className="absolute bottom-5 left-6 right-6 bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
                <p className="text-[#1f2340] font-medium leading-relaxed italic">
                  “The fastest service in Pollachi, period. They handled our
                  medical supply logistics during the peak season with zero
                  delays.”
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-orange-500"></div>

                  <div>
                    <p className="text-sm font-semibold text-[#1f2340]">
                      Admin
                    </p>
                    <p className="text-xs tracking-wide text-[#64748b] uppercase">
                       Logistics Director
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <h2 className="text-4xl font-extrabold text-[#0f172a]">
              Why Choose Us
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-[#475569]">
              We pride ourselves on local expertise and community trust.
              Choosing us means choosing peace of mind for your shipments.
            </p>

            {/* FEATURE CARDS */}
            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              <div className="flex gap-4 rounded-xl bg-white p-6 shadow-sm border border-[#f1f5f9]">
                <MapPin className="h-6 w-6 text-[#2563eb]" />
                <div>
                  <h4 className="font-semibold text-[#0f172a]">
                    Local Expertise
                  </h4>
                  <p className="mt-1 text-sm text-[#64748b]">
                    Deep network within Pollachi and nearby towns.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-xl bg-white p-6 shadow-sm border border-[#f1f5f9]">
                <Zap className="h-6 w-6 text-[#2563eb]" />
                <div>
                  <h4 className="font-semibold text-[#0f172a]">
                    Same-Day Delivery
                  </h4>
                  <p className="mt-1 text-sm text-[#64748b]">
                    Guaranteed intra-city delivery on the same day.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-xl bg-white p-6 shadow-sm border border-[#f1f5f9]">
                <Bell className="h-6 w-6 text-[#2563eb]" />
                <div>
                  <h4 className="font-semibold text-[#0f172a]">
                    Real-time Tracking
                  </h4>
                  <p className="mt-1 text-sm text-[#64748b]">
                    SMS and online updates for every milestone.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-xl bg-white p-6 shadow-sm border border-[#f1f5f9]">
                <ShieldCheck className="h-6 w-6 text-[#2563eb]" />
                <div>
                  <h4 className="font-semibold text-[#0f172a]">
                    Insured Shipping
                  </h4>
                  <p className="mt-1 text-sm text-[#64748b]">
                    Your valuable items are covered for safety.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 rounded-xl text-base font-semibold">
                Read Our Story
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
