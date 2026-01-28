import Container from '../main_components/Container';
import { FileText, Bike, PackageCheck } from 'lucide-react';

const steps = [
  {
    id: '01',
    title: 'Intelligent Booking',
    desc: 'Digital-first scheduling system that integrates with your workflow instantly.',
    icon: FileText,
  },
  {
    id: '02',
    title: 'Rapid Pickup',
    desc: 'Hyper-local network agents deployed within minutes across any point in Pollachi.',
    icon: Bike,
  },
  {
    id: '03',
    title: 'Secure Delivery',
    desc: 'Final mile precision with real-time photographic proof of delivery and signature.',
    icon: PackageCheck,
  },
];

export default function SeamlessExecution() {
  return (
    <section className="bg-white py-20">
      <Container>
        {/* Header */}
        <div className="text-center mb-16 ">
          <p className="text-[11px] font-semibold tracking-widest text-orange-500 mb-2">
            OUR METHODOLOGY
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1f2340]">
            Seamless Execution
          </h2>

          <div className="mx-auto mt-4 h-[3px] w-12 rounded-full bg-orange-500"></div>
        </div>

        {/* Cards */}
        <div className="grid gap-10 md:grid-cols-3 max-w-7xl mx-auto">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.id}
                className="rounded-2xl bg-[#f8fafc] p-10 text-center shadow-[0_20px_40px_rgba(0,0,0,0.06)]"
              >
                {/* Icon */}
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow">
                  <Icon className="h-9 w-9 text-[#1f2340]" />
                </div>

                {/* Title */}
                <h3 className="mb-3 text-lg font-bold text-[#1f2340]">
                  {step.id}. {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-6 text-[#6b7280]">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
