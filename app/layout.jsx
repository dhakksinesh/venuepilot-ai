import './globals.css';
import Providers from './providers';
import ThemeToggle from './components/UI/ThemeToggle';

export const metadata = {
  title: 'VenuePilot AI',
  description: 'Smart Physical Event Experience Assistant',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🏟️</text></svg>" />
        <script async src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_MAPS_API_KEY}&libraries=places,geometry`}></script>
      </head>
      <body className="min-h-screen">
        <Providers>
          <header className="bg-black py-10 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex items-center justify-center">
              <div className="inline-block px-10 py-5 bg-[#ff90e8] border-[3px] border-white shadow-[6px_6px_0_0_#ffffff] brutal-hover transform -rotate-1 cursor-pointer">
                <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-black">
                  VenuePilot AI
                </h1>
              </div>

              <div className="absolute right-4 sm:right-6 lg:right-8">
                <ThemeToggle />
              </div>
            </div>
          </header>
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {children}
          </main>
          <footer className="py-24 text-center flex flex-col items-center gap-4">
            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-black dark:text-white opacity-40">powered by</span>
            <div className="bg-[#ff90e8] text-black px-8 py-3 border-[3px] border-black shadow-[6px_6px_0_0_#000000] brutal-hover hover:shadow-[10px_10px_0_0_#000000] transform -rotate-1 font-black text-xl uppercase italic tracking-tighter">
              VENUEPILOT AI
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
