import React from 'react';
import {
  Truck,
  GraduationCap,
  Award,
  UtensilsCrossed,
  HardHat,
  Users,
  FileSpreadsheet,
  Building2,
  PhoneCall,
  CheckCircle2,
  Clock,
  ArrowRight,
  Briefcase,
} from 'lucide-react';
import { DomainConfig } from '../types/domain';

const ICON_MAP: Record<string, React.ElementType> = {
  Truck,
  GraduationCap,
  Award,
  UtensilsCrossed,
  HardHat,
  Users,
  FileSpreadsheet,
  Building2,
  PhoneCall,
  Briefcase,
};

interface Props {
  domain: DomainConfig;
  onRequestQuote: (domainTitle: string) => void;
}

export const DomainSection: React.FC<Props> = ({ domain, onRequestQuote }) => {
  const Icon = ICON_MAP[domain.iconName] || Building2;

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="rounded-2xl bg-white p-6 md:p-8 shadow-sm border border-blue-200">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className={`${domain.accentColor} text-white p-3.5 rounded-xl shrink-0`}>
              <Icon className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{domain.title}</h2>
              <p className="text-base font-medium text-blue-600 mt-1">{domain.tagline}</p>
              <p className="text-gray-600 mt-3 leading-relaxed">{domain.description}</p>
            </div>
          </div>
          <button
            onClick={() => onRequestQuote(domain.title)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition shrink-0"
          >
            Request a Quote <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-blue-100">
          {domain.metrics.map((m) => (
            <div key={m.label} className="rounded-xl bg-blue-50 p-4 border border-blue-100">
              <div className="text-2xl font-bold text-gray-900">{m.value}</div>
              <div className="text-xs font-medium uppercase tracking-wider text-blue-600 mt-1">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {domain.offerings.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm border border-blue-200 hover:border-blue-300 transition"
          >
            <div>
              <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">{item.summary}</p>
              <ul className="mt-4 space-y-2">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-blue-100 flex items-center justify-between text-xs text-gray-600">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Clock className="w-3.5 h-3.5" /> {item.typicalTurnaround}
              </span>
              <button
                onClick={() => onRequestQuote(`${domain.title} - ${item.title}`)}
                className="font-semibold text-blue-600 hover:text-blue-800 transition"
              >
                Inquire
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-blue-900 text-white p-6 md:p-8">
        <h3 className="text-lg font-bold mb-4">How We Execute</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {domain.processSteps.map((step, idx) => (
            <div key={step} className="rounded-xl bg-blue-700/40 p-4 border border-blue-700/60">
              <span className="text-xs font-bold text-blue-200">STEP 0{idx + 1}</span>
              <p className="text-sm font-medium mt-1">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
