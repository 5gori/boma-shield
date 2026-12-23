import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function Operations() {
  const areas = [
    { name: 'Laikipia', focus: 'Ranch and conservancy protection, corridor monitoring' },
    { name: 'Isiolo', focus: 'Livestock movement and water-point security' },
    { name: 'Marsabit', focus: 'Northern frontier early warning' },
    { name: 'Turkana West', focus: 'Border and grazing corridor awareness' },
    { name: 'Lamu', focus: 'Coastal and island approaches' },
    { name: 'North Rift', focus: 'Baringo, Elgeyo Marakwet rapid response support' },
  ];
  return (
    <div className="min-h-screen bg-asal-deep text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-asal-ochre hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to BOMA SHIELD
        </Link>
      </nav>
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-6">Operational Areas</h1>
        <p className="text-gray-400 mb-12">Focused on ASAL regions where community trust and local knowledge are decisive.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {areas.map((a) => (
            <div key={a.name} className="glass rounded-2xl p-6 card-hover">
              <h3 className="text-xl font-semibold text-asal-ochre mb-2">{a.name}</h3>
              <p className="text-gray-300">{a.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
