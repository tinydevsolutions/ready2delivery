import Container from '../main_components/Container';

const stats = [
  { value: '5000+', label: 'DELIVERIES DONE' },
  { value: '300+', label: 'LOCAL PARTNERS' },
  { value: '15min', label: 'AVERAGE PICKUP' },
  { value: '4.9/5', label: 'CUSTOMER RATING' },
];

export default function StatsBar() {
  return (
    <section className="bg-[#1e6fd9]">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 py-10 text-center">
          {stats.map((item, index) => (
            <div key={index}>
              <div className="text-2xl md:text-3xl font-extrabold text-white">
                {item.value}
              </div>
              <div className="mt-1 text-[11px] md:text-xs font-medium tracking-wider text-blue-100">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
