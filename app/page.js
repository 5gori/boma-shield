'use client';

import { useState } from 'react';
import { Shield, Satellite, Radio, Users, Camera, Mic, Map, AlertTriangle, Phone, Mail, MapPin } from 'lucide-react';

export default function Home() {
  const [voiceInput, setVoiceInput] = useState('');
  const [voiceResult, setVoiceResult] = useState(null);
  const [analyzingVoice, setAnalyzingVoice] = useState(false);

  const [movementData, setMovementData] = useState('');
  const [riskScore, setRiskScore] = useState(null);
  const [scoring, setScoring] = useState(false);

  const analyzeVoice = () => {
    if (!voiceInput.trim()) return;
    setAnalyzingVoice(true);
    setTimeout(() => {
      setVoiceResult({
        language: 'Detected: Swahili / Samburu mix',
        summary: 'Community report of armed group moving south of the conservancy boundary near water point.',
        threat: 'ELEVATED — Possible rustling intent',
        action: 'Dispatch nearest ranger team. Cross-check with collar data and recent OSINT. Notify county peace committee.',
        confidence: 91,
      });
      setAnalyzingVoice(false);
    }, 1700);
  };

  const scoreMovement = () => {
    if (!movementData.trim()) return;
    setScoring(true);
    setTimeout(() => {
      setRiskScore({
        score: 78,
        level: 'HIGH',
        factors: ['Unusual night movement cluster', 'Proximity to known corridor', 'Collar acceleration anomaly', 'Recent community reports in area'],
        recommendation: 'Increase drone overflight and place rapid response on standby.',
      });
      setScoring(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass border-b border-boma-sand/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-boma-sand rounded-lg flex items-center justify-center font-bold text-black text-xl">B</div>
            <span className="text-2xl font-display font-bold tracking-tight">BOMA SHIELD</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#network" className="hover:text-boma-sand transition">Network</a>
            <a href="#ai" className="hover:text-boma-sand transition">AI Layer</a>
            <a href="#coverage" className="hover:text-boma-sand transition">Coverage</a>
            <a href="#compliance" className="hover:text-boma-sand transition">Compliance</a>
            <a href="#contact" className="hover:text-boma-sand transition">Pilot</a>
          </div>
          <a href="#contact" className="bg-boma-sand text-black px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-boma-amber transition glow-sand">Start a Pilot</a>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-boma-sand/5 via-transparent to-transparent" />
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-boma-sand/10 border border-boma-sand/30 text-boma-sand px-4 py-2 rounded-full text-sm mb-8">
            <Shield className="w-4 h-4" /> Community-Embedded • State-Coordinated
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">Protecting the ranch,<br /><span className="gradient-sand">the herd, the border.</span></h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">Where the state cannot be everywhere. BOMA SHIELD builds a living defense network of rangers, satellite collars, drone patrols, and AI that understands local languages and movement patterns.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#ai" className="bg-boma-sand text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition glow-sand">Experience the AI Layer</a>
            <a href="#coverage" className="border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/5 transition">See Coverage Areas</a>
          </div>
        </div>
      </section>

      <section id="network" className="py-24 px-6 bg-boma-earth/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">The Defense Network</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{icon:Users,title:'Ranger Franchises',desc:'Trained local and ex-KWS rangers embedded in communities.'},{icon:Satellite,title:'Satellite Collars',desc:'Real-time herd and wildlife movement data.'},{icon:Camera,title:'Drone Patrol',desc:'On-demand aerial surveillance with AI vision analysis.'},{icon:Radio,title:'Informant & Voice Network',desc:'Community reports processed in local languages.'}].map(item => (
              <div key={item.title} className="glass rounded-3xl p-6"><item.icon className="w-10 h-10 text-boma-sand mb-4" /><h3 className="text-xl font-semibold mb-2">{item.title}</h3><p className="text-gray-400 text-sm">{item.desc}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="ai" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-6">Super-Intelligence Layer</h2>
          <p className="text-center text-gray-400 mb-16 max-w-3xl mx-auto">Multi-modal AI that fuses movement data, imagery, voice reports, and open-source intelligence into actionable risk scores.</p>
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="glass rounded-3xl p-8"><Camera className="w-10 h-10 text-boma-sand mb-4" /><h3 className="text-2xl font-semibold mb-3">Grok Vision</h3><p className="text-gray-400">Drone and camera imagery analyzed for armed groups, unusual vehicle movement, and livestock concentrations.</p></div>
            <div className="glass rounded-3xl p-8"><Mic className="w-10 h-10 text-boma-sand mb-4" /><h3 className="text-2xl font-semibold mb-3">Grok Voice</h3><p className="text-gray-400">Community reports in Swahili, Samburu, Turkana, and other local languages transcribed and threat-scored instantly.</p></div>
            <div className="glass rounded-3xl p-8"><Map className="w-10 h-10 text-boma-sand mb-4" /><h3 className="text-2xl font-semibold mb-3">Movement & Collar Intelligence</h3><p className="text-gray-400">BigQuery-powered analysis of satellite collars, climate, and historical corridors to surface emerging risk.</p></div>
            <div className="glass rounded-3xl p-8"><AlertTriangle className="w-10 h-10 text-boma-sand mb-4" /><h3 className="text-2xl font-semibold mb-3">OSINT & Dispatch</h3><p className="text-gray-400">Incident monitoring fused with Teams/Linear dispatch for rapid, coordinated response with police and county structures.</p></div>
          </div>

          <div className="glass rounded-3xl p-8 md:p-12 max-w-4xl mx-auto mb-12">
            <h3 className="text-3xl font-display font-bold mb-2 flex items-center gap-3"><Mic className="text-boma-sand" /> Community Voice Intelligence</h3>
            <p className="text-gray-400 mb-6">Paste a community report (any language). AI extracts threat meaning and recommended action.</p>
            <textarea value={voiceInput} onChange={(e) => setVoiceInput(e.target.value)} placeholder="e.g. Watu wenye silaha wameonekana kusini ya boma karibu na kisima..." className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-sm h-28 focus:outline-none focus:border-boma-sand/50 mb-4" />
            <button onClick={analyzeVoice} disabled={analyzingVoice} className="bg-boma-sand text-black px-6 py-3 rounded-full font-semibold hover:bg-boma-amber transition disabled:opacity-50">{analyzingVoice ? 'Analyzing...' : 'Process Report'}</button>
            {voiceResult && (
              <div className="mt-8 bg-black/40 rounded-2xl p-6 border border-boma-sand/20">
                <div className="text-boma-sand font-semibold mb-2">{voiceResult.language} • {voiceResult.confidence}% confidence</div>
                <p className="text-gray-300 mb-3">{voiceResult.summary}</p>
                <div className="text-sm text-amber-400 mb-3">{voiceResult.threat}</div>
                <p className="text-gray-400 text-sm">{voiceResult.action}</p>
              </div>
            )}
          </div>

          <div className="glass rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-display font-bold mb-2 flex items-center gap-3"><Map className="text-boma-sand" /> Movement Risk Scoring</h3>
            <p className="text-gray-400 mb-6">Describe collar or movement observations. AI generates a risk score and factors.</p>
            <textarea value={movementData} onChange={(e) => setMovementData(e.target.value)} placeholder="e.g. Three collars showing night-time clustering 4km south of known corridor, one animal accelerating..." className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-sm h-28 focus:outline-none focus:border-boma-sand/50 mb-4" />
            <button onClick={scoreMovement} disabled={scoring} className="bg-boma-sand text-black px-6 py-3 rounded-full font-semibold hover:bg-boma-amber transition disabled:opacity-50">{scoring ? 'Scoring...' : 'Generate Risk Score'}</button>
            {riskScore && (
              <div className="mt-8 bg-black/40 rounded-2xl p-6 border border-boma-sand/20">
                <div className="flex items-center justify-between mb-4"><span className="text-4xl font-bold text-boma-amber">{riskScore.score}</span><span className="text-xs bg-red-500/20 text-red-400 px-3 py-1 rounded-full">{riskScore.level} RISK</span></div>
                <ul className="text-sm space-y-1 mb-4">{riskScore.factors.map(f => <li key={f} className="flex items-center gap-2 text-gray-400"><span className="w-1.5 h-1.5 bg-boma-sand rounded-full" /> {f}</li>)}</ul>
                <p className="text-gray-300 text-sm">{riskScore.recommendation}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="coverage" className="py-24 px-6 bg-boma-earth/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">Operational Areas</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Laikipia Ranches & Conservancies','Isiolo Corridor','Marsabit & Northern Frontier','Turkana West','Lamu & Coastal Border','North Rift (Baringo, Elgeyo Marakwet)'].map(area => (
              <div key={area} className="glass rounded-2xl p-6 text-center"><h3 className="text-lg font-semibold text-boma-sand">{area}</h3></div>
            ))}
          </div>
          <p className="text-center text-gray-500 mt-12 text-sm">Focused on ASAL regions where community trust and rapid local response matter most.</p>
        </div>
      </section>

      <section id="compliance" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-display font-bold mb-6">Compliance & Partnership</h2>
            <ul className="space-y-4 text-gray-300">
              <li className="flex gap-3"><Shield className="w-6 h-6 text-boma-sand flex-shrink-0" /> KCAA-compliant drone operations.</li>
              <li className="flex gap-3"><Users className="w-6 h-6 text-boma-sand flex-shrink-0" /> PSRA-licensed security personnel. Coordination with police and county peace structures.</li>
              <li className="flex gap-3"><AlertTriangle className="w-6 h-6 text-boma-sand flex-shrink-0" /> No armed vigilante operations. Community consent required.</li>
              <li className="flex gap-3"><Map className="w-6 h-6 text-boma-sand flex-shrink-0" /> All response coordinated with official channels.</li>
            </ul>
          </div>
          <div className="glass rounded-3xl p-8"><h3 className="text-2xl font-semibold mb-4 text-boma-sand">Lean Entry</h3><p className="text-gray-400">Start with a small number of ranches and one NGO. Hire experienced ex-KWS rangers, lease drones, and partner with existing county peace committees. Build the data and trust layer first.</p></div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 bg-boma-earth/30">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Start a Pilot</h2>
          <p className="text-xl text-gray-400 mb-10">Ranches, conservancies, NGOs, or county partners. Community consent and official coordination from day one.</p>
          <div className="glass rounded-3xl p-8 md:p-12">
            <form className="space-y-4 text-left max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input placeholder="Organisation / Ranch / NGO" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-boma-sand/50" />
              <input placeholder="Your Name & Role" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-boma-sand/50" />
              <input placeholder="Email" type="email" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-boma-sand/50" />
              <select className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-boma-sand/50 text-gray-300"><option>Partner Type</option><option>Ranch / Conservancy</option><option>NGO</option><option>County Government</option><option>Mining / Corporate</option><option>Other</option></select>
              <textarea placeholder="Brief description of the security challenge" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 h-24 focus:outline-none focus:border-boma-sand/50" />
              <button type="submit" className="w-full bg-boma-sand text-black py-4 rounded-full font-bold text-lg hover:bg-boma-amber transition glow-sand">Request Confidential Discussion</button>
            </form>
          </div>
          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center text-sm text-gray-400">
            <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> pilots@bomashield.ke</div>
            <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> +254 700 000 000</div>
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Nairobi & Field Bases</div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-12 px-6 text-center text-sm text-gray-500">
        <div className="max-w-6xl mx-auto"><div className="text-2xl font-display font-bold text-white mb-2">BOMA SHIELD</div><p>ASAL Banditry, Rustling & Kidnap Defense Network</p><p className="mt-4">© {new Date().getFullYear()} BOMA SHIELD. Community consent. Official coordination.</p></div>
      </footer>
    </div>
  );
}
