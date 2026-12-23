import { DomainConfig } from '../types/domain';
import { DOMAINS as DEFAULT_DOMAINS, CONTACT_INFO as DEFAULT_CONTACT_INFO } from '../data/domains';

const DOMAINS_KEY = 'peace_domains';
const CONTACT_INFO_KEY = 'peace_contact_info';
const COMPANY_INFO_KEY = 'peace_company_info';

export const dataService = {
  // Domain operations
  getDomains: (): DomainConfig[] => {
    const stored = localStorage.getItem(DOMAINS_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_DOMAINS;
  },

  saveDomains: (domains: DomainConfig[]): void => {
    localStorage.setItem(DOMAINS_KEY, JSON.stringify(domains));
  },

  getDomain: (id: string): DomainConfig | undefined => {
    const domains = dataService.getDomains();
    return domains.find((d) => d.id === id);
  },

  updateDomain: (id: string, updates: Partial<DomainConfig>): void => {
    const domains = dataService.getDomains();
    const index = domains.findIndex((d) => d.id === id);
    if (index !== -1) {
      domains[index] = { ...domains[index], ...updates };
      dataService.saveDomains(domains);
    }
  },

  addDomain: (domain: DomainConfig): void => {
    const domains = dataService.getDomains();
    domains.push(domain);
    dataService.saveDomains(domains);
  },

  deleteDomain: (id: string): void => {
    const domains = dataService.getDomains().filter((d) => d.id !== id);
    dataService.saveDomains(domains);
  },

  // Contact info operations
  getContactInfo: () => {
    const stored = localStorage.getItem(CONTACT_INFO_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_CONTACT_INFO;
  },

  updateContactInfo: (updates: any): void => {
    const current = dataService.getContactInfo();
    localStorage.setItem(CONTACT_INFO_KEY, JSON.stringify({ ...current, ...updates }));
  },

  // Company info operations
  getCompanyInfo: () => {
    const info = localStorage.getItem(COMPANY_INFO_KEY);
    return info ? JSON.parse(info) : {};
  },

  updateCompanyInfo: (updates: any): void => {
    const current = dataService.getCompanyInfo();
    localStorage.setItem(COMPANY_INFO_KEY, JSON.stringify({ ...current, ...updates }));
  },

  // Reset to defaults
  resetToDefaults: (): void => {
    localStorage.removeItem(DOMAINS_KEY);
    localStorage.removeItem(CONTACT_INFO_KEY);
    localStorage.removeItem(COMPANY_INFO_KEY);
  },
};
