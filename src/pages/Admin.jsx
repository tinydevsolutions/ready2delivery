import { useState } from 'react';
import Container from '../components/main_components/Container';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Package, Truck, CheckCircle, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminOrderStatus() {
  const [orderId, setOrderId] = useState('');
  const [status, setStatus] = useState('');
  const [updated, setUpdated] = useState(false);

  const handleUpdate = () => {
    if (!orderId || !status) {
      alert('Please enter Order ID and select status');
      return;
    }
    setUpdated(true);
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
              Admin – Order Status
            </h1>
            <p className="mt-3 text-[#64748b]">
              Update delivery status for customer tracking
            </p>
          </div>

          {/* Admin Form */}
          <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm border space-y-6">
            {/* Order ID */}
            <div>
              <label className="text-sm font-medium text-[#475569]">
                Order ID
              </label>
              <Input
                placeholder="R2D12345"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="mt-2"
              />
            </div>

            {/* Status */}
            <div>
              <label className="text-sm font-medium text-[#475569]">
                Order Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-2 h-[44px] w-full rounded-md border border-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select status</option>
                <option value="confirmed">Order Confirmed</option>
                <option value="pickup">Out for Pickup</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>

            {/* Button */}
            <Button
              onClick={handleUpdate}
              className="w-full bg-orange-500 hover:bg-orange-600"
            >
              Update Status
            </Button>
          </div>

          {/* PREVIEW */}
          {updated && (
            <div className="mt-10 rounded-2xl bg-white p-6 border shadow-sm">
              <h3 className="text-lg font-semibold text-[#0f172a] mb-6">
                Status Preview (Customer View)
              </h3>

              <div className="space-y-5">
                <StatusItem
                  active={true}
                  icon={ClipboardList}
                  title="Order Confirmed"
                />

                <StatusItem
                  active={status !== 'confirmed'}
                  icon={Truck}
                  title="Out for Pickup"
                />

                <StatusItem
                  active={status === 'delivered'}
                  icon={Package}
                  title="Delivered"
                />
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

function StatusItem({ active, icon: Icon, title }) {
  return (
    <div className={`flex items-start gap-4 ${!active && 'opacity-40'}`}>
      <Icon
        className={`h-6 w-6 ${active ? 'text-green-600' : 'text-gray-400'}`}
      />
      <p className="font-medium">{title}</p>
    </div>
  );
}
