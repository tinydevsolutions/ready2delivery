import { useState } from 'react';
import Container from '../components/main_components/Container';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Package, Truck, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TrackOrder() {
  const [orderId, setOrderId] = useState('');
  const [showResult, setShowResult] = useState(false);

  const handleTrack = () => {
    if (!orderId) {
      alert('Please enter Order ID');
      return;
    }
    setShowResult(true);
  };

  return (
    <section className="bg-[#f8fafc] min-h-screen py-20">
      <Container>
        <div className="max-w-3xl mx-auto">
          {/* Back */}
          <Link
            to="/"
            className="text-sm text-blue-600 font-medium hover:underline"
          >
            ← Back to Home
          </Link>

          {/* Header */}
          <div className="mt-6 text-center">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#0f172a]">
              Track Your Order
            </h1>
            <p className="mt-3 text-[#64748b]">
              Enter your order ID to see real-time delivery status
            </p>
          </div>

          {/* Track Box */}
          <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm border">
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                placeholder="Enter Order ID (e.g. R2D12345)"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
              />
              <Button
                onClick={handleTrack}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Track Order
              </Button>
            </div>
          </div>

          {/* RESULT */}
          {showResult && (
            <div className="mt-10 space-y-6">
              {/* Order Summary */}
              <div className="rounded-2xl bg-white p-6 border shadow-sm">
                <h3 className="text-lg font-semibold text-[#0f172a] mb-4">
                  Order Summary
                </h3>

                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <p>
                    <span className="text-[#64748b]">Order ID:</span>{' '}
                    <strong>{orderId}</strong>
                  </p>
                  <p>
                    <span className="text-[#64748b]">Delivery Type:</span>{' '}
                    Same-day
                  </p>
                  <p>
                    <span className="text-[#64748b]">Pickup:</span> Pollachi
                  </p>
                  <p>
                    <span className="text-[#64748b]">Drop:</span> Udumalpet
                  </p>
                </div>
              </div>

              {/* STATUS TIMELINE */}
              <div className="rounded-2xl bg-white p-6 border shadow-sm">
                <h3 className="text-lg font-semibold text-[#0f172a] mb-6">
                  Delivery Status
                </h3>

                <div className="space-y-6">
                  {/* Step 1 */}
                  <div className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <div>
                      <p className="font-semibold">Order Confirmed</p>
                      <p className="text-sm text-[#64748b]">
                        Your order has been successfully placed
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex items-start gap-4">
                    <Truck className="h-6 w-6 text-blue-600" />
                    <div>
                      <p className="font-semibold">Out for Pickup</p>
                      <p className="text-sm text-[#64748b]">
                        Delivery partner is on the way
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex items-start gap-4 opacity-60">
                    <Package className="h-6 w-6 text-gray-500" />
                    <div>
                      <p className="font-semibold">Delivered</p>
                      <p className="text-sm text-[#64748b]">
                        Package will be delivered shortly
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
