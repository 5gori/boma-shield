import Link from 'next/link';
import { ArrowLeft, Camera, Mic, Map, AlertTriangle } from 'lucide-react';

export default function Technology() {
  return (
    <div className="min-h-screen bg-asal-deep text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-asal-ochre hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to BOMA SHIELD
        </Link>
      </nav>
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-6">Technology Layer</h1>
        <p className="text-gray-400 mb-12 text-lg">Multi-modal intelligence that turns raw field signals into actionable risk scores.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {[{icon:Camera,title:'Grok Vision',desc:'Drone and fixed-camera imagery classified for human groups, vehicles, and livestock density. Runs on edge or cloud.'},{icon:Mic,title:'Grok Voice',desc:'Community voice notes transcribed and threat-scored in local languages. Reduces reliance on formal written reports.'},{icon:Map,title:'Movement Intelligence',desc:'Collar, climate, and historical corridor data fused in BigQuery to surface emerging risk before incidents occur.'},{icon:AlertTriangle,title:'OSINT & Dispatch',desc:'Open-source incident monitoring combined with structured escalation to police, county peace committees, and internal teams.'}].map(item => (
            <div key={item.title} className="glass rounded-3xl p-8 card-hover">
              <item.icon className="w-10 h-10 text-asal-ochre mb-4" />
              <h2 className="text-2xl font-semibold mb-3">{item.title}</h2>
              <p className="text-gray-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
