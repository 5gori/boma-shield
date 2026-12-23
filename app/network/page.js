import Link from 'next/link';
import { ArrowLeft, Users, Satellite, Camera, Radio } from 'lucide-react';

export default function Network() {
  return (
    <div className="min-h-screen bg-asal-deep text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-asal-ochre hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to BOMA SHIELD
        </Link>
      </nav>
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-6">The Defense Network</h1>
        <p className="text-gray-400 mb-12 text-lg">Four interlocking layers that operate where formal state presence is thin.</p>
        <div className="space-y-8">
          {[{icon:Users,title:'Ranger Franchises',desc:'Local and ex-KWS rangers trained, equipped, and embedded. They know the terrain, the corridors, and the communities. Franchise model keeps them accountable and sustainable.'},{icon:Satellite,title:'Satellite Collars & Movement Data',desc:'Herds and key wildlife carry collars. Movement patterns, clustering, and acceleration anomalies feed the AI risk engine in near real time.'},{icon:Camera,title:'Drone Patrol',desc:'On-demand and scheduled flights. Imagery is processed by Grok Vision for armed groups, unusual vehicles, or livestock concentrations.'},{icon:Radio,title:'Informant & Voice Network',desc:'Community members report via voice or text. Grok Voice handles Swahili, Samburu, Turkana and other languages, turning raw reports into structured alerts.'}].map(item => (
            <div key={item.title} className="glass rounded-3xl p-8 card-hover">
              <item.icon className="w-10 h-10 text-asal-ochre mb-4" />
              <h2 className="text-2xl font-semibold mb-3">{item.title}</h2>
              <p className="text-gray-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
