import React, { useState, useEffect } from 'react';
import { ShieldCheck, Lock } from 'lucide-react';
import { DomainId } from './types/domain';
import { DomainSection } from './components/DomainSection';
import { ContactSection } from './components/ContactSection';
import { dataService } from './services/dataService';

export const App: React.FC = () => {
  const [domains, setDomains] = useState(dataService.getDomains());
  const [contactInfo, setContactInfo] = useState(dataService.getContactInfo());
  const [activeTab, setActiveTab] = useState<DomainId>('logistics');
  const [quoteDomain, setQuoteDomain] = useState<string | undefined>(undefined);

  useEffect(() => {
    setDomains(dataService.getDomains());
    setContactInfo(dataService.getContactInfo());
  }, []);

  const currentDomain = domains.find((d) => d.id === activeTab) || domains[0];

  const handleRequestQuote = (domainTitle: string) => {
    setQuoteDomain(domainTitle);
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <header className="sticky top-0 z-30 bg-blue-900 text-white border-b border-blue-800 shadow-sm">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-400 text-white flex items-center justify-center font-black">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold tracking-tight">
                  {contactInfo.companyName}
                </h1>
                <p className="text-xs text-blue-200 hidden sm:block">{contactInfo.tagline}</p>
              </div>
            </div>
            <a
              href="/admin/login"
              className="p-2 rounded-lg text-blue-200 hover:bg-blue-700/50 hover:text-white transition"
              title="Admin Portal"
              aria-label="Go to admin portal"
            >
              <Lock className="w-5 h-5" />
            </a>
            <button
              onClick={() => handleRequestQuote(currentDomain.title)}
              className="rounded-lg bg-blue-400 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-300 transition"
            >
              Get a Quote
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row w-full overflow-hidden">
        <nav
          aria-label="Service domains"
          className="w-full lg:w-64 flex-shrink-0 bg-blue-50 border-b lg:border-b-0 lg:border-r border-blue-200 px-4 sm:px-6 lg:px-6 py-6 lg:py-8 overflow-y-auto"
        >
          <div className="space-y-2">
            {domains.map((domain) => {
              const isActive = domain.id === activeTab;
              return (
                <button
                  key={domain.id}
                  onClick={() => setActiveTab(domain.id)}
                  className={`w-full text-left rounded-lg px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-blue-900 text-white shadow-sm'
                      : 'text-gray-700 hover:bg-blue-100 hover:text-blue-900'
                  }`}
                >
                  {domain.tabLabel}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'contact' ? (
            <ContactSection defaultDomain={quoteDomain} />
          ) : (
            <DomainSection domain={currentDomain} onRequestQuote={handleRequestQuote} />
          )}
        </div>
      </main>

      <footer className="bg-blue-50 border-t border-blue-200 mt-12 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-600">
          <span>© {new Date().getFullYear()} {contactInfo.companyName}. All rights reserved.</span>
          <span>{contactInfo.email} · {contactInfo.phone}</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
