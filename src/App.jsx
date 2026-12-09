import { useState } from 'react';
import EventForm from './components/EventForm';
import MastermindCard from './components/MastermindCard';
import ExecutionHubCard from './components/ExecutionHubCard';
import RiskAnalysisCard from './components/RiskAnalysisCard';
import {
  generateMastermindPlan,
  generateExecutionPlan,
  generateRiskAnalysis,
} from './services/geminiService';

const PLACEHOLDER_RECENT_PLANS = [
  {
    id: 'demo-1',
    title: 'Annual Tech Summit 2026',
    city: 'Bengaluru',
    date: '2026-11-14',
    guests: '450',
    budget: '15,00,000',
    blueprint: `Event Overview
- Flagship 1-day developer and AI leadership summit in Bengaluru
- Hosted for 450 attendees across main keynote hall and 2 breakout tracks
- Budget optimized at ₹15,00,000 with 35% allocated to AV and venue

Planning Timeline
- 8 Weeks Out: Lock convention center, keynote speakers, and sponsor tiers
- 4 Weeks Out: Launch attendee registration portal and finalize catering menu
- 1 Week Out: Complete stage run-of-show, badge printing, and AV dry runs
- Event Day: Doors open 8:00 AM, keynotes at 9:30 AM, networking mixer at 6:00 PM

Major Tasks
- Venue & AV: Book auditorium with dual LED walls and redundant fiber internet
- Catering: Arrange continental breakfast, plated lunch, and evening refreshments
- Guest Ops: Deploy QR check-in desks and automated speaker green-room schedules

Key Dependencies
- Final venue floorplan required before sponsor booth allocation
- Speaker confirmation needed prior to publishing agenda and opening ticket sales`,
    executionPlan: `Budget Allocation
- Venue & Stage Production: 35% (₹5,25,000)
- Food & Beverage (450 Guests): 30% (₹4,50,000)
- Marketing & Branding: 15% (₹2,25,000)
- Speakers, Logistics & Contingency: 20% (₹3,00,000)

Resource Requirements
- Core Team: 1 Event Director, 2 Stage Managers, 6 Registration Coordinators
- Tech Stack: 4 QR check-in tablets, wireless lapel mics, live Q&A moderation screen

Execution Checklist
- Confirm municipal noise and assembly permits 21 days prior
- Test live-stream encoder and backup 5G bonding router on-site
- Distribute laminated crew walkie-talkie channel cards at morning briefing

Event Day Operations
- 07:30 AM: Vendor load-in, lighting focus, and microphone soundcheck
- 09:30 AM: Opening keynote followed by mid-morning coffee transition
- 05:30 PM: Closing remarks, feedback QR scan, and vendor teardown`,
    riskAnalysis: `Budget Risks
- Last-minute AV or LED screen upgrades exceeding the 35% production cap
- Unconfirmed sponsor pledges creating a cash-flow gap before vendor deposits

Logistics Risks
- Peak-hour Bengaluru traffic delaying speaker arrivals and catering trucks
- Registration bottleneck during the 8:30 AM–9:15 AM arrival surge

Scheduling Risks
- Keynote speakers running over allotted 30-minute slots and compressing panels

Weather Risks
- Northeast monsoon showers impacting outdoor networking terrace and valet flow

Mitigation Strategies
- Hold a 10% contingency reserve and mandate fixed-price vendor contracts
- Pre-book hotel rooms within 1 km of venue for keynote speakers and stage crew
- Prepare covered indoor foyer backup for evening networking reception`,
  },
  {
    id: 'demo-2',
    title: 'Luxury Destination Wedding',
    city: 'Udaipur',
    date: '2026-12-20',
    guests: '200',
    budget: '40,00,000',
    blueprint: `Event Overview
- 2-day lakeside heritage palace wedding celebration in Udaipur for 200 guests
- Curated multi-event hospitality covering Sangeet, Wedding Ceremony, and Reception
- Total budget of ₹40,00,000 prioritizing guest stay, floral decor, and culinary craft

Planning Timeline
- 12 Weeks Out: Secure heritage resort buyout and lock lead decor and photography teams
- 6 Weeks Out: Send digital invites, collect flight manifests, and finalize menus
- 2 Weeks Out: Confirm rooming lists, folk artists, and boat transfer logistics
- Event Day: Morning Haldi courtyard setup, sunset pheras, and gala dinner

Major Tasks
- Hospitality: Manage airport pickups, welcome hampers, and 90-room palace check-in
- Production: Design custom floral mandap and lakeside acoustic sound system
- Culinary: Coordinate 4 live regional tasting counters and dietary preference tags

Key Dependencies
- Final RSVP headcount required 3 weeks out to lock room inventory and per-plate counts
- Heritage property sound curfew rules dictate Sangeet and DJ scheduling`,
    executionPlan: `Budget Allocation
- Palace Venue & Guest Accommodation: 45% (₹18,00,000)
- Decor, Florals & Lighting: 25% (₹10,00,000)
- Catering & Bar Service: 20% (₹8,00,000)
- Entertainment, Transfers & Contingency: 10% (₹4,00,000)

Resource Requirements
- Crew: 1 Lead Planner, 4 Hospitality Desk Managers, 12 Shadow Coordinators
- Transport: 8 tempo travellers and 4 luxury sedans on standby at Udaipur airport

Execution Checklist
- Submit guest ID proofs to palace security 7 days before arrival
- Conduct full floral and lighting walkthrough 12 hours prior to Sangeet
- Verify lake jetty safety marshals for evening boat transfers

Event Day Operations
- 10:00 AM: Courtyard Haldi setup and acoustic folk welcome
- 04:30 PM: Baraat procession and sunset lakeside ceremony
- 08:30 PM: Reception gala dinner, speeches, and midnight snack lounge`,
    riskAnalysis: `Budget Risks
- Additional last-minute room nights for extended family guests
- Custom imported floral surcharges during peak December wedding season

Logistics Risks
- Flight delays into Udaipur disrupting synchronized airport shuttle batches
- Narrow palace access roads slowing heavy decor truck unloading

Scheduling Risks
- Bridal makeup and Baraat procession delays pushing pheras past sunset

Weather Risks
- Chilly December evening temperatures (10°C–12°C) along the open lakeside lawn

Mitigation Strategies
- Block 10 buffer rooms at a nearby partner hotel until 14 days prior
- Schedule heavy decor load-in overnight between 1:00 AM and 6:00 AM
- Deploy patio heaters and pashmina shawl stations across all evening outdoor decks`,
  },
  {
    id: 'demo-3',
    title: 'AI Startup Product Launch',
    city: 'Mumbai',
    date: '2026-10-18',
    guests: '120',
    budget: '6,00,000',
    blueprint: `Event Overview
- High-impact evening product reveal in Bandra-Kurla Complex, Mumbai for 120 VIPs
- Tailored for tech press, angel investors, and enterprise design partners
- Lean ₹6,00,000 budget focused on live demo reliability and press kit impact

Planning Timeline
- 4 Weeks Out: Book boutique loft venue and dispatch embargoed press invites
- 2 Weeks Out: Lock live product demo script, fallback video, and moderator questions
- 3 Days Out: Run full stage rehearsal with founder demo and lighting cues
- Event Day: Media check-in at 6:00 PM, live reveal at 7:00 PM, cocktails at 8:00 PM

Major Tasks
- Demo Engineering: Set up dedicated low-latency Wi-Fi and wired HDMI stage backup
- Media Ops: Prepare NFC-enabled press kits and 1-on-1 founder interview slots
- Hospitality: Curate gourmet passed hors d'oeuvres and signature mocktail bar

Key Dependencies
- Product build freeze required 72 hours before doors open for stage rehearsal
- Confirmed press RSVP list needed to schedule post-keynote interview blocks`,
    executionPlan: `Budget Allocation
- Venue Rental & Lounge Furniture: 35% (₹2,10,000)
- AV, Stage Screen & High-Speed Internet: 25% (₹1,50,000)
- Catering & Cocktail Bar: 25% (₹1,50,000)
- Press Kits, Photography & Buffer: 15% (₹90,000)

Resource Requirements
- Staff: 1 Show Caller, 2 AV Technicians, 3 Press & VIP Concierges
- Hardware: Dual MacBook Pro demo rigs on hardware switcher, 4K laser projector

Execution Checklist
- Test live AI API latency on venue network under simulated load
- Confirm photographer shot list for founder keynote and product hands-on zones
- Pre-load embargoed press release emails for 7:45 PM scheduled send

Event Day Operations
- 04:00 PM: Stage tech check and demo failover switch verification
- 06:00 PM: VIP arrival, welcome drinks, and interactive demo pods open
- 07:00 PM: 35-minute live keynote reveal followed by investor networking`,
    riskAnalysis: `Budget Risks
- Rush printing or overnight shipping fees for last-minute swag and press kits

Logistics Risks
- Evening BKC traffic congestion delaying media and investor arrival times
- Limited elevator freight capacity during afternoon AV load-in

Scheduling Risks
- Live Q&A session running long and cutting into hands-on product demo time

Weather Risks
- Sudden October post-monsoon showers affecting valet drop-off zone

Mitigation Strategies
- Buffer agenda start by 20 minutes with curated pre-show networking drinks
- Record a seamless 60fps screen-capture video of the live demo as instant failover
- Coordinate covered basement valet drop-off with building security in advance`,
  },
];

export default function App() {
  const [activeNav, setActiveNav] = useState('new-event');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeEventMeta, setActiveEventMeta] = useState(null);
  const [blueprint, setBlueprint] = useState('');
  const [executionPlan, setExecutionPlan] = useState('');
  const [riskAnalysis, setRiskAnalysis] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  // Workspace Settings State (UI-only)
  const [settings, setSettings] = useState({
    currency: 'INR (₹)',
    detailLevel: 'Executive Concise',
    autoRiskGuard: true,
    includeContingency: true,
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3200);
  };

  const handleFormSubmit = async (formData) => {
    setIsLoading(true);
    setError('');
    setBlueprint('');
    setExecutionPlan('');
    setRiskAnalysis('');
    setActiveEventMeta({
      title: formData.eventType,
      city: formData.eventCity,
      date: formData.eventDate,
      guests: formData.numberOfGuests,
      budget: formData.budget,
    });

    try {
      const [blueprintRes, executionRes, riskRes] = await Promise.all([
        generateMastermindPlan(formData),
        generateExecutionPlan(formData),
        generateRiskAnalysis(formData),
      ]);

      setBlueprint(blueprintRes);
      setExecutionPlan(executionRes);
      setRiskAnalysis(riskRes);
      setActiveNav('workspace-output');
    } catch (err) {
      setError(err?.message || 'Failed to generate event plan. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadRecentPlan = (plan) => {
    setError('');
    setActiveEventMeta({
      title: plan.title,
      city: plan.city,
      date: plan.date,
      guests: plan.guests,
      budget: plan.budget,
    });
    setBlueprint(plan.blueprint);
    setExecutionPlan(plan.executionPlan);
    setRiskAnalysis(plan.riskAnalysis);
    setActiveNav('workspace-output');
    setMobileMenuOpen(false);
  };

  const handleExportPdf = () => {
    setMobileMenuOpen(false);
    if (!blueprint && !executionPlan && !riskAnalysis) {
      showToast('Generate or open an event plan first to export PDF.');
      return;
    }
    window.print();
  };

  const navItems = [
    {
      id: 'new-event',
      label: 'New Event',
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      ),
    },
    {
      id: 'recent-plans',
      label: 'Recent Plans',
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      id: 'export-pdf',
      label: 'Export PDF',
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  const handleNavClick = (id) => {
    if (id === 'export-pdf') {
      handleExportPdf();
      return;
    }
    setActiveNav(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col lg:flex-row">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/75 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900/95 backdrop-blur-xl border-r border-slate-800/80 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 print:hidden ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 space-y-6">
          {/* Sidebar Brand Logo */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/25">
                <span className="text-white text-base font-bold">✦</span>
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-purple-200 bg-clip-text text-transparent">
                  Planova
                </span>
                <p className="text-[11px] text-slate-400 font-medium">
                  AI Event Workspace
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              ✕
            </button>
          </div>

          {/* Primary Navigation */}
          <nav className="space-y-1.5">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Workspace
            </p>
            {navItems.map((item) => {
              const isActive =
                activeNav === item.id ||
                (item.id === 'new-event' && activeNav === 'workspace-output');

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    activeNav === item.id
                      ? 'bg-gradient-to-r from-blue-600/20 via-indigo-600/20 to-purple-600/20 text-white border border-indigo-500/30 shadow-sm'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent'
                  }`}
                >
                  <span
                    className={
                      isActive ? 'text-indigo-400' : 'text-slate-500'
                    }
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Quick Recent Plans Shortcut List */}
          <div className="pt-2 border-t border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between px-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Recent Blueprints
              </p>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                {PLACEHOLDER_RECENT_PLANS.length}
              </span>
            </div>

            <div className="space-y-1">
              {PLACEHOLDER_RECENT_PLANS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLoadRecentPlan(item)}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-800/60 transition-colors group cursor-pointer"
                >
                  <p className="text-xs font-medium text-slate-300 group-hover:text-white truncate">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {item.city} • {item.guests} guests
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Footer Status */}
        <div className="p-4 border-t border-slate-800/80">
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-200 truncate">
                Planova Engine Ready
              </p>
              <p className="text-[11px] text-slate-500 truncate">
                Multi-module synthesis active
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Right Column: Top Header + Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
        {/* Top Branding Header */}
        <header className="sticky top-0 z-30 h-16 bg-slate-950/75 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Open sidebar"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <div className="flex items-center gap-2.5">
              <span className="text-sm sm:text-base font-semibold text-white tracking-tight">
                Planova Command Center
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                AI Copilot
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {activeEventMeta && activeNav === 'workspace-output' && (
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="font-medium text-white truncate max-w-[160px]">
                  {activeEventMeta.title}
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400">{activeEventMeta.city}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setActiveNav('new-event')}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              + New Event
            </button>
          </div>
        </header>

        {/* Notification Toast */}
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-slate-900 border border-indigo-500/40 text-xs sm:text-sm text-indigo-200 shadow-2xl">
            {toastMessage}
          </div>
        )}

        {/* Main Workspace Area */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 overflow-y-auto">
          {/* VIEW 1: NEW EVENT FORM */}
          {activeNav === 'new-event' && (
            <div className="max-w-4xl mx-auto">
              <EventForm onSubmit={handleFormSubmit} />

              {isLoading && (
                <div className="max-w-2xl mx-auto mt-4">
                  <div className="bg-slate-900/85 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-8 shadow-2xl flex flex-col items-center justify-center space-y-4">
                    <div className="h-9 w-9 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
                    <p className="text-sm font-medium text-indigo-300 animate-pulse">
                      🚀 Planova is building your event command center...
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div className="max-w-2xl mx-auto mt-4">
                  <div className="bg-rose-950/50 border border-rose-500/30 rounded-2xl p-6 text-rose-200 text-sm shadow-xl">
                    {error}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* VIEW 2: GENERATED WORKSPACE OUTPUT */}
          {activeNav === 'workspace-output' && (
            <div className="space-y-6">
              {/* Workspace Context Bar */}
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                        Active Event Plan
                      </span>
                      {activeEventMeta?.date && (
                        <span className="text-xs text-slate-500">
                          • {activeEventMeta.date}
                        </span>
                      )}
                    </div>
                    <h1 className="text-lg sm:text-xl font-bold text-white">
                      {activeEventMeta?.title || 'Event Strategy'}
                    </h1>
                    {activeEventMeta && (
                      <p className="text-xs text-slate-400">
                        {activeEventMeta.city} • {activeEventMeta.guests} Guests • Budget: {activeEventMeta.budget}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5 print:hidden">
                    <button
                      type="button"
                      onClick={handleExportPdf}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium transition-colors cursor-pointer"
                    >
                      Export PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveNav('new-event')}
                      className="px-3.5 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 text-xs font-medium transition-colors cursor-pointer"
                    >
                      ← Plan Another
                    </button>
                  </div>
                </div>
              </div>

              {blueprint && <MastermindCard generatedText={blueprint} />}
              {executionPlan && <ExecutionHubCard generatedText={executionPlan} />}
              {riskAnalysis && <RiskAnalysisCard generatedText={riskAnalysis} />}
            </div>
          )}

          {/* VIEW 3: RECENT PLANS */}
          {activeNav === 'recent-plans' && (
            <div className="max-w-5xl mx-auto space-y-6">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  Recent Plans
                </h2>
                <p className="text-sm text-slate-400">
                  Select any saved workspace template to inspect its full blueprint, execution hub, and risk analysis.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {PLACEHOLDER_RECENT_PLANS.map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 hover:border-indigo-500/40 rounded-2xl p-6 shadow-xl flex flex-col justify-between space-y-5 transition-all"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                          {item.city}
                        </span>
                        <span className="text-xs text-slate-500">
                          {item.date}
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold text-white">
                        {item.title}
                      </h3>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                          <p className="text-[10px] uppercase tracking-wider text-slate-500">
                            Guests
                          </p>
                          <p className="text-sm font-semibold text-slate-200">
                            {item.guests}
                          </p>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                          <p className="text-[10px] uppercase tracking-wider text-slate-500">
                            Budget
                          </p>
                          <p className="text-sm font-semibold text-slate-200">
                            ₹{item.budget}
                          </p>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleLoadRecentPlan(item)}
                      className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Open in Workspace →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 4: SETTINGS */}
          {activeNav === 'settings' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  Workspace Settings
                </h2>
                <p className="text-sm text-slate-400">
                  Configure your default Planova planning preferences.
                </p>
              </div>

              <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-6 shadow-2xl space-y-6">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Default Budget Currency
                  </label>
                  <select
                    value={settings.currency}
                    onChange={(e) =>
                      setSettings((prev) => ({ ...prev, currency: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  >
                    <option value="INR (₹)">INR (₹) — Indian Rupee</option>
                    <option value="USD ($)">USD ($) — US Dollar</option>
                    <option value="EUR (€)">EUR (€) — Euro</option>
                    <option value="GBP (£)">GBP (£) — British Pound</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Output Density
                  </label>
                  <select
                    value={settings.detailLevel}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        detailLevel: e.target.value,
                      }))
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  >
                    <option value="Executive Concise">
                      Executive Concise (Dashboard Cards)
                    </option>
                    <option value="Operational Standard">
                      Operational Standard
                    </option>
                  </select>
                </div>

                <div className="pt-2 border-t border-slate-800/80 space-y-4">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm font-medium text-slate-200">
                        Automatic Risk Matrix Synthesis
                      </p>
                      <p className="text-xs text-slate-400">
                        Always generate weather, budget, and logistics safeguards
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.autoRiskGuard}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          autoRiskGuard: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 accent-indigo-500 rounded"
                    />
                  </label>

                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <p className="text-sm font-medium text-slate-200">
                        Include 10% Contingency Buffer
                      </p>
                      <p className="text-xs text-slate-400">
                        Reserve emergency budget buffer inside Execution Hub
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.includeContingency}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          includeContingency: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 accent-indigo-500 rounded"
                    />
                  </label>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => showToast('Workspace preferences saved.')}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
                  >
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}