import Link from 'next/link';
import { ArrowLeft, Shield, Users, AlertTriangle } from 'lucide-react';

export default function CompliancePage() {
  return (
    <div className="min-h-screen bg-asal-deep text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-asal-ochre hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to BOMA SHIELD
        </Link>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-8">Compliance & Operating Rules</h1>
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 flex gap-4">
            <Shield className="w-8 h-8 text-asal-ochre flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold mb-2">Aviation & Drones</h3>
              <p className="text-gray-300">All drone operations comply with KCAA regulations. Flights are logged and coordinated where required.</p>
            </div>
          </div>
          <div className="glass rounded-2xl p-6 flex gap-4">
            <Users className="w-8 h-8 text-asal-ochre flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold mb-2">Licensing & Coordination</h3>
              <p className="text-gray-300">Personnel operate under PSRA frameworks. All response is coordinated with the National Police Service and county peace structures. Community consent is required before deployment.</p>
            </div>
          </div>
          <div className="glass rounded-2xl p-6 flex gap-4">
            <AlertTriangle className="w-8 h-8 text-asal-ochre flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold mb-2">What We Do Not Do</h3>
              <p className="text-gray-300">No armed vigilante operations. No independent kinetic action. No data collection without consent. We provide intelligence and coordination support only.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
