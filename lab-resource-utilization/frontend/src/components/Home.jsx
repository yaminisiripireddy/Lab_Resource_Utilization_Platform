import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Icon = ({ d }) => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={d} />
  </svg>
);

const roles = {
  Researcher: {
    blurb: 'Check the availability calendar, book a slot, join a waitlist and share resources.',
    rows: [
      { name: 'Fluorescence Microscope', status: 'Available', use: 20 },
      { name: 'PCR Thermocycler', status: 'In use', use: 85 },
      { name: 'UV-Vis Spectrometer', status: 'Available', use: 35 },
    ],
  },
  'Lab Technician': {
    blurb: 'Work through your maintenance task list and calibration schedule.',
    rows: [
      { name: 'Analytical Balance', status: 'Calibration due', use: 60 },
      { name: 'Centrifuge X200', status: 'Maintenance', use: 10 },
      { name: 'Autoclave 02', status: 'Available', use: 40 },
    ],
  },
  'Lab Manager': {
    blurb: 'Approve booking requests and monitor how busy each instrument is.',
    rows: [
      { name: 'HPLC System', status: 'In use', use: 92 },
      { name: 'Gel Imager', status: 'Approval pending', use: 18 },
      { name: 'Incubator Shaker', status: 'In use', use: 74 },
    ],
  },
  'Department Head': {
    blurb: 'Compare usage across labs and see where new equipment is needed.',
    rows: [
      { name: 'Chemistry Lab', status: 'In use', use: 78 },
      { name: 'Biology Lab', status: 'In use', use: 64 },
      { name: 'Physics Lab', status: 'Available', use: 31 },
    ],
  },
  'Institution Admin': {
    blurb: 'Manage departments, users and equipment records for your institution.',
    rows: [
      { name: 'Departments', status: 'Available', use: 100 },
      { name: 'Equipment records', status: 'Available', use: 82 },
      { name: 'User accounts', status: 'Approval pending', use: 45 },
    ],
  },
  'System Admin': {
    blurb: 'Control roles, security settings and system-wide configuration.',
    rows: [
      { name: 'Role permissions', status: 'Available', use: 100 },
      { name: 'Access policies', status: 'Available', use: 90 },
      { name: 'Audit reports', status: 'Available', use: 55 },
    ],
  },
};

const statusStyle = {
  Available: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'In use': 'bg-violet-50 text-violet-700 border-violet-200',
  'Calibration due': 'bg-amber-50 text-amber-700 border-amber-200',
  Maintenance: 'bg-rose-50 text-rose-700 border-rose-200',
  'Approval pending': 'bg-sky-50 text-sky-700 border-sky-200',
};

const Home = () => {
  const { token, user, getDashboardPath, logout } = useContext(AuthContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeRole, setActiveRole] = useState('Researcher');

  const features = [
    {
      title: 'Equipment Inventory',
      desc: 'Track lab devices, check real-time availability, and coordinate resources efficiently.',
      d: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z',
    },
    {
      title: 'Booking & Scheduling',
      desc: 'Seamless booking and reservations with built-in conflict resolution and rules.',
      d: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
    },
    {
      title: 'Utilization & Analytics',
      desc: 'Monitor equipment duty-cycles, view resource analytics, and export custom reports.',
      d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    },
    {
      title: 'Role-Based Dashboards',
      desc: 'Custom workflows and menus for researchers, technicians, managers, department heads, and administrators.',
      d: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
    },
  ];

  const steps = [
    { title: 'Create your account', desc: 'Sign up and verify your email with a one-time code.' },
    { title: 'Find equipment', desc: 'Browse the inventory and check live availability.' },
    { title: 'Book a time slot', desc: 'Pick a slot. Clashes with other bookings are flagged for you.' },
    { title: 'Track and report', desc: 'Follow usage, calibration and maintenance, then export reports.' },
  ];

  const highlights = [
    'Conflict-free bookings',
    'Calibration reminders',
    'Maintenance tracking',
    'Exportable reports',
    'Role-based access',
  ];

  const current = roles[activeRole];
  const primaryTo = token ? getDashboardPath() || '/' : '/login';

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-hidden relative font-sans">
      <style>{`
        @keyframes lrFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes lrGrow { from { width: 0; } }
        .lr-float { animation: lrFloat 6s ease-in-out infinite; }
        .lr-grow { animation: lrGrow 0.9s ease-out both; }
        .lr-grid { background-image: radial-gradient(#c4b5fd 1px, transparent 1px); background-size: 22px 22px; }
        @media (prefers-reduced-motion: reduce) { .lr-float, .lr-grow { animation: none; } }
      `}</style>

      {/* Background */}
      <div className="absolute inset-x-0 top-0 h-[760px] lr-grid opacity-40 pointer-events-none [mask-image:linear-gradient(to_bottom,black,transparent)]"></div>
      <div className="absolute top-[-12%] left-[-10%] w-[620px] h-[620px] rounded-full bg-purple-300/40 blur-[130px] pointer-events-none"></div>
      <div className="absolute top-[8%] right-[-12%] w-[560px] h-[560px] rounded-full bg-indigo-300/40 blur-[130px] pointer-events-none"></div>

      {/* Navigation Header */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-white/70 border-b border-slate-200/80">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 shadow-md shadow-purple-500/20 text-white">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">Lab Resource Utilization</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-purple-600 transition duration-200">Features</a>
            <a href="#how-it-works" className="hover:text-purple-600 transition duration-200">How it works</a>
            <a href="#roles" className="hover:text-purple-600 transition duration-200">Roles</a>
          </div>

          <div className="flex items-center gap-3">
            {token ? (
              <>
                <Link to={getDashboardPath() || "/"} className="px-4 py-2 rounded-lg bg-slate-100 border border-slate-200 hover:bg-slate-200/70 transition duration-200 text-sm font-medium">
                  Dashboard
                </Link>
                <div className="relative flex items-center shrink-0">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 hover:bg-slate-100 transition duration-200 cursor-pointer"
                  >
                    <div className="w-7 h-7 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <span className="text-sm font-medium text-slate-700">Profile</span>
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden z-50">
                      <div className="p-4 border-b border-slate-200">
                        <p className="text-sm font-bold text-slate-900 truncate">{user?.name}</p>
                        <p className="text-xs text-slate-500 truncate mt-0.5">{user?.email}</p>
                        <div className="mt-2 inline-block px-2 py-1 bg-purple-500/10 border border-purple-500/20 rounded-md">
                          <span className="text-[10px] font-bold text-purple-600 uppercase tracking-wider">{user?.role?.replace('_', ' ')}</span>
                        </div>
                      </div>
                      <div className="p-2">
                        <button
                          onClick={() => {
                            logout();
                            setDropdownOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-500/10 transition duration-200"
                        >
                          Log out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="px-5 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transition duration-200 text-sm font-semibold shadow-md shadow-purple-500/25 text-white">
                  Sign In
                </Link>
                <Link to="/signup" className="px-5 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transition duration-200 text-sm font-semibold shadow-md shadow-purple-500/25 text-white">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-20 grid lg:grid-cols-2 gap-14 items-center relative z-10">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-purple-200 text-xs font-semibold text-purple-700 mb-6 shadow-sm">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-purple-400 opacity-75 animate-ping"></span>
              <span className="relative inline-flex w-2 h-2 rounded-full bg-purple-600"></span>
            </span>
            Research Equipment Management Portal
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-slate-900">
            Know what your lab has, and who is using it.
          </h1>

          <p className="mt-6 text-slate-600 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Lab Resource Utilization Platform helps your department track, schedule, maintain and report laboratory assets, with access set by role.
          </p>

          <div className="mt-9 flex flex-wrap justify-center lg:justify-start gap-4">
            <Link
              to={primaryTo}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold transition-all duration-300 shadow-xl shadow-purple-500/30 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              {token ? 'Go to Dashboard' : 'Access the Platform'}
            </Link>
            <a
              href="#features"
              className="px-8 py-4 rounded-xl bg-white border border-slate-200 hover:border-purple-300 hover:text-purple-700 text-slate-900 font-semibold transition duration-200 shadow-sm"
            >
              Explore Features
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-slate-600">
            {['Free to sign up', 'Email OTP verification', 'Works on any device'].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive preview */}
        <div className="relative lr-float">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-purple-400/30 to-indigo-400/30 blur-2xl"></div>
          <div className="relative bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-purple-900/10 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 bg-slate-50/80">
              <span className="w-3 h-3 rounded-full bg-rose-300"></span>
              <span className="w-3 h-3 rounded-full bg-amber-300"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-300"></span>
              <span className="ml-3 text-xs text-slate-400">Preview dashboard as</span>
            </div>
            <div className="p-5">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Preview dashboard by role">
                {Object.keys(roles).map((r) => (
                  <button
                    key={r}
                    role="tab"
                    aria-selected={activeRole === r}
                    onClick={() => setActiveRole(r)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                      activeRole === r
                        ? 'bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-500/25'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-purple-300 hover:text-purple-700'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <p className="mt-4 text-sm text-slate-500 min-h-[40px]">{current.blurb}</p>

              <div className="mt-3 space-y-3" key={activeRole}>
                {current.rows.map((row) => (
                  <div key={row.name} className="animate-fadeIn rounded-xl border border-slate-200 p-3.5 hover:border-purple-300 transition duration-200">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-slate-800">{row.name}</span>
                      <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${statusStyle[row.status]}`}>{row.status}</span>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div className="lr-grow h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500" style={{ width: `${row.use}%` }}></div>
                      </div>
                      <span className="text-xs text-slate-500 w-20 text-right">{row.use}% booked</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[11px] text-slate-400">Sample data for illustration.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights strip */}
      <section className="relative z-10 border-y border-slate-200 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm font-medium text-slate-600">
          {highlights.map((h) => (
            <span key={h} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
              {h}
            </span>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24 relative z-10 scroll-mt-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Key Modules & Services</h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">Comprehensive suite built for modern scientific and educational labs</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat) => (
            <div key={feat.title} className="bg-white border border-slate-200 rounded-2xl p-6 transition-all duration-300 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-500/10 group hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-indigo-100 text-purple-600 flex items-center justify-center mb-5 group-hover:from-purple-600 group-hover:to-indigo-600 group-hover:text-white transition duration-300">
                <Icon d={feat.d} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{feat.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="relative z-10 bg-slate-50/70 border-y border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">From sign-up to report in four steps</h2>
            <p className="text-slate-500 mt-3 max-w-xl mx-auto">Everything a researcher needs, without the emails and spreadsheets.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.title} className="relative bg-white rounded-2xl border border-slate-200 p-6">
                <div className="w-9 h-9 rounded-full bg-purple-600 text-white text-sm font-bold flex items-center justify-center shadow-md shadow-purple-500/30">{i + 1}</div>
                <h3 className="mt-4 font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="max-w-7xl mx-auto px-6 py-24 relative z-10 scroll-mt-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Built for everyone in the lab</h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">Six roles, each seeing only the tools it needs.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(roles).map(([name, r]) => (
            <button
              key={name}
              onClick={() => {
                setActiveRole(name);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left bg-white border border-slate-200 rounded-2xl p-6 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-500/10 transition duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              <h3 className="font-bold text-lg text-slate-900">{name}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">{r.blurb}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-purple-600">Preview this dashboard</span>
            </button>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="max-w-5xl mx-auto px-6 pb-24 relative z-10">
        <div className="rounded-3xl bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-700 px-8 py-14 text-center text-white shadow-2xl shadow-purple-900/20 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-2xl"></div>
          <h2 className="relative text-3xl sm:text-4xl font-bold tracking-tight">Ready to organise your lab?</h2>
          <p className="relative mt-3 text-purple-100 max-w-xl mx-auto">
            {token ? 'Pick up where you left off in your dashboard.' : 'Create an account in a minute and start booking equipment today.'}
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            <Link to={token ? primaryTo : '/signup'} className="px-8 py-3.5 rounded-xl bg-white text-purple-700 font-semibold hover:bg-purple-50 transition duration-200 shadow-lg active:scale-[0.98]">
              {token ? 'Go to Dashboard' : 'Create a free account'}
            </Link>
            {!token && (
              <Link to="/login" className="px-8 py-3.5 rounded-xl border border-white/40 text-white font-semibold hover:bg-white/10 transition duration-200">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-400 relative z-10 bg-white">
        &copy; {new Date().getFullYear()} Lab Resource Utilization Platform. Built with Spring Boot, React, and TailwindCSS.
      </footer>
    </div>
  );
};

export default Home;