import { auth as getServerSession } from "@/auth";
import LoginButton from "./components/Auth/LoginButton";
import Dashboard from "./components/Dashboard/Dashboard";
import { EventProvider } from "./context/EventContext";

export default async function Home() {
  const session = await getServerSession();

  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-12 text-center py-10">
        <div className="relative group">
          {/* Decorative elements */}
          <div className="absolute -top-16 -left-16 transform -rotate-12 brutal-badge bg-[#23a094] text-white px-6 py-3 text-xl border-[4px] border-black shadow-[8px_8px_0_0_#000000] z-20 hidden md:block">
            V1.0 LIVE
          </div>

          <div className="relative z-10">
            <h2 className="text-7xl md:text-9xl font-black uppercase tracking-tighter leading-none mb-2">
              <span className="bg-[#ffc900] px-6 py-2 border-[4px] border-black shadow-[10px_10px_0_0_#000000] inline-block">VENUE</span>
              <br />
              <span className="bg-white dark:bg-[#1e1e2e] dark:text-white px-6 py-2 border-[4px] border-black shadow-[10px_10px_0_0_#000000] relative -top-3 inline-block">PILOT AI</span>
            </h2>
          </div>

          <div className="absolute -bottom-10 -right-10 transform rotate-6 brutal-badge bg-[#ff90e8] text-black px-6 py-3 text-xl border-[4px] border-black shadow-[8px_8px_0_0_#000000] z-20 hidden md:block">
            SMART ASSISTANT
          </div>
        </div>

        <div className="max-w-3xl w-full px-8 py-10 brutal-card bg-white dark:bg-[#23a094] border-[4px] border-black relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-black opacity-10"></div>

          <p className="text-3xl md:text-4xl font-black uppercase italic tracking-tight mb-6 text-black dark:text-white">
            Your Smart Physical Event Experience Assistant.
          </p>

          <div className="flex flex-col justify-center items-center gap-4">
            <LoginButton />
            <div className="text-sm font-black uppercase tracking-widest opacity-60 text-center">
              No account needed. Just sign in.
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-8">
          {[
            { label: 'VENUE NAV', color: '#ffc900', desc: 'Find venue in seconds' },
            { label: 'NEARBY PLACES', color: '#ff90e8', desc: 'Find nearby places' },
            { label: 'AI SUMMARY', color: '#23a094', desc: 'Get AI summary of the event' }
          ].map((item, i) => (
            <div key={i} className="brutal-card p-6 bg-white dark:bg-gray-800 border-[3px] border-black text-left" style={{ transform: `rotate(${i % 2 === 0 ? '-1' : '1'}deg)` }}>
              <div className="w-12 h-12 border-2 border-black mb-4 flex items-center justify-center font-black text-2xl" style={{ backgroundColor: item.color }}>
                {i + 1}
              </div>
              <h3 className="text-xl font-black uppercase mb-1">{item.label}</h3>
              <p className="text-sm font-bold opacity-70">{item.desc}</p>
            </div>
          ))}
        </div>
        <a href="/privacy-policy" className="brutal-card px-6 py-3 bg-[#ff90e8] border-[3px] border-black shadow-[4px_4px_0_0_#000000] brutal-hover font-black text-xs uppercase tracking-widest text-black">
          Privacy Policy
        </a>
      </div>
    );
  }

  return (
    <EventProvider>
      <Dashboard />
    </EventProvider>
  );
}

