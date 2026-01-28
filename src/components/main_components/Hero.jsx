import { useState } from 'react';
import Container from '../main_components/Container';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin, Package, Truck } from 'lucide-react';

export default function Hero() {
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [weight, setWeight] = useState('500');
  const [price, setPrice] = useState(null);

  const calculatePrice = () => {
    if (!pickup || !drop) {
      alert('Please enter pickup and drop pincode');
      return;
    }

    const basePrice = 50;
    let weightCharge = 0;

    if (weight === '500') weightCharge = 20;
    if (weight === '1000') weightCharge = 40;
    if (weight === '5000') weightCharge = 80;

    setPrice(basePrice + weightCharge);
  };

  return (
    <section className="bg-[#f7f8fa]">
      <Container>
        <div className="grid lg:grid-cols-2 gap-[64px] py-[80px] items-center px-5 max-w-7xl mx-auto">
          {/* LEFT */}
          <div>
            <span className="inline-flex items-center rounded-full bg-[#fff3e8] px-[14px] py-[4px] text-[11px] font-semibold tracking-wide text-[#f7931e]">
              TRUSTED IN POLLACHI
            </span>

            <h1 className="mt-[16px] text-[44px] leading-[52px] font-extrabold text-[#111827]">
              Fastest Courier <br />
              Delivery in <span className="text-[#f7931e]">Pollachi</span>
            </h1>

            <p className="mt-[16px] max-w-[520px] text-[16px] leading-[26px] text-[#6b7280]">
              Reliable, local, and lightning-fast courier services tailored for
              your personal and business needs. We bridge the gap between you
              and your destination.
            </p>

            <div className="mt-[24px] flex gap-[20px] text-[14px] font-medium text-[#374151]">
              <span className="flex items-center gap-[6px]">
                <span className="text-green-500">✔</span> Secure Handling
              </span>
              <span className="flex items-center gap-[6px]">
                <span className="text-green-500">✔</span> Real-time SMS
              </span>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="relative">
            <div className="absolute -top-[14px] right-[24px] z-10 rounded-full bg-[#ff8a00] px-[14px] py-[4px] text-[11px] font-semibold text-white shadow">
              Special Rates!
            </div>

            <div className="rounded-[16px] bg-white p-[24px] shadow-[0_20px_40px_rgba(0,0,0,0.08)]">
              <h3 className="mb-[24px] flex items-center gap-[8px] text-[18px] font-semibold text-[#111827]">
                <Package className="h-[18px] w-[18px] text-[#1e6fd9]" />
                Get a Quick Quote
              </h3>

              <div className="space-y-[16px]">
                <div className="grid grid-cols-2 gap-[16px]">
                  <div>
                    <label className="text-[11px] font-semibold text-[#6b7280]">
                      PICKUP PINCODE
                    </label>
                    <div className="relative mt-[6px]">
                      <MapPin className="absolute left-[12px] top-[11px] h-[16px] w-[16px] text-[#9ca3af]" />
                      <Input
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                        placeholder="642001"
                        className="h-[40px] pl-[36px] text-[14px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-[#6b7280]">
                      DROP PINCODE
                    </label>
                    <div className="relative mt-[6px]">
                      <Truck className="absolute left-[12px] top-[11px] h-[16px] w-[16px] text-[#9ca3af]" />
                      <Input
                        value={drop}
                        onChange={(e) => setDrop(e.target.value)}
                        placeholder="642002"
                        className="h-[40px] pl-[36px] text-[14px]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-[#6b7280]">
                    ESTIMATED WEIGHT (KG)
                  </label>
                  <select
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="mt-[6px] h-[40px] w-full rounded-[8px] border border-[#e5e7eb] px-[12px] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1e6fd9]"
                  >
                    <option value="500">Up to 500g</option>
                    <option value="1000">500g – 1kg</option>
                    <option value="5000">1kg – 5kg</option>
                  </select>
                </div>

                <Button
                  onClick={calculatePrice}
                  className="h-[44px] w-full bg-[#1e6fd9] text-[15px] font-semibold hover:bg-[#155ec0]"
                >
                  Calculate Price
                </Button>

                {price && (
                  <div className="text-center text-[16px] font-semibold text-green-600">
                    Estimated Price: ₹{price}
                  </div>
                )}

                <p className="text-center text-[11px] text-[#9ca3af]">
                  *Instant quotes available for intra-city Pollachi deliveries
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
