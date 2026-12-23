import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LogOut,
  Menu,
  X,
  Settings,
  FileText,
  MessageSquare,
  Home,
  ChevronRight,
} from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';
import { DomainEditor } from '../components/admin/DomainEditor';
import { ContactInfoEditor } from '../components/admin/ContactInfoEditor';
import { CompanyInfoEditor } from '../components/admin/CompanyInfoEditor';

type AdminTab = 'overview' | 'domains' | 'contact' | 'company';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { logout, adminName } = useAdmin();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const menuItems: Array<{ id: AdminTab; label: string; icon: React.ReactNode; badge?: string }> = [
    { id: 'overview', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: 'domains', label: 'Manage Domains', icon: <FileText className="w-5 h-5" /> },
    { id: 'contact', label: 'Contact Info', icon: <MessageSquare className="w-5 h-5" /> },
    { id: 'company', label: 'Company Info', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition"
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome, {adminName}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition font-medium"
            aria-label="Logout from admin portal"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-5rem)]">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'w-64' : 'w-0'
          } lg:w-64 bg-white border-r border-gray-200 transition-all duration-300 overflow-hidden`}
        >
          <nav className="p-4 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg font-medium transition ${
                  activeTab === item.id
                    ? 'bg-blue-100 text-blue-900'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                aria-current={activeTab === item.id ? 'page' : undefined}
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  {item.label}
                </span>
                {activeTab === item.id && <ChevronRight className="w-5 h-5" />}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-6">
            {activeTab === 'overview' && <OverviewTab />}
            {activeTab === 'domains' && <DomainEditor />}
            {activeTab === 'contact' && <ContactInfoEditor />}
            {activeTab === 'company' && <CompanyInfoEditor />}
          </div>
        </main>
      </div>
    </div>
  );
};

const OverviewTab: React.FC = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Admin Dashboard</h2>
      <p className="text-gray-600">Manage all aspects of your Peace Consultancy website from here.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition">
        <FileText className="w-8 h-8 text-blue-600 mb-3" />
        <h3 className="font-semibold text-gray-900 mb-2">Manage Domains</h3>
        <p className="text-sm text-gray-600">Edit, add, or remove service domains and their details.</p>
      </div>

      <div className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition">
        <MessageSquare className="w-8 h-8 text-blue-600 mb-3" />
        <h3 className="font-semibold text-gray-900 mb-2">Contact Information</h3>
        <p className="text-sm text-gray-600">Update contact details, email, phone, and social links.</p>
      </div>

      <div className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition">
        <Settings className="w-8 h-8 text-blue-600 mb-3" />
        <h3 className="font-semibold text-gray-900 mb-2">Company Settings</h3>
        <p className="text-sm text-gray-600">Configure company name, tagline, and branding details.</p>
      </div>
    </div>

    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
      <h3 className="font-semibold text-blue-900 mb-2">Admin Tips</h3>
      <ul className="text-sm text-blue-800 space-y-1">
        <li>• All changes are saved automatically to your browser storage</li>
        <li>• Use the sidebar navigation to access different sections</li>
        <li>• Your changes are reflected on the public website immediately</li>
        <li>• Only you can access this portal with your admin password</li>
      </ul>
    </div>
  </div>
);
