import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { DOMAINS, CONTACT_INFO } from './data/domains';
import { DomainId } from './types/domain';
import { DomainSection } from './components/DomainSection';
import { ContactSection } from './components/ContactSection';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DomainId>('logistics');
  const [quoteDomain, setQuoteDomain] = useState<string | undefined>(undefined);

  const currentDomain = DOMAINS.find((d) => d.id === activeTab) || DOMAINS[0];

  const handleRequestQuote = (domainTitle: string) => {
    setQuoteDomain(domainTitle);
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 bg-slate-900 text-white border-b border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold tracking-tight">
                  {CONTACT_INFO.companyName}
                </h1>
                <p className="text-xs text-slate-300 hidden sm:block">{CONTACT_INFO.tagline}</p>
              </div>
            </div>
            <button
              onClick={() => handleRequestQuote(currentDomain.title)}
              className="rounded-lg bg-amber-500 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 hover:bg-amber-400 transition"
            >
              Get a Quote
            </button>
          </div>

          <nav
            aria-label="Service domains"
            className="flex gap-1.5 overflow-x-auto pb-3 no-scrollbar"
          >
            {DOMAINS.map((domain) => {
              const isActive = domain.id === activeTab;
              return (
                <button
                  key={domain.id}
                  onClick={() => setActiveTab(domain.id)}
                  className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {domain.tabLabel}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'contact' ? (
          <ContactSection defaultDomain={quoteDomain} />
        ) : (
          <DomainSection domain={currentDomain} onRequestQuote={handleRequestQuote} />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} {CONTACT_INFO.companyName}. All rights reserved.</span>
          <span>{CONTACT_INFO.email} · {CONTACT_INFO.phone}</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
