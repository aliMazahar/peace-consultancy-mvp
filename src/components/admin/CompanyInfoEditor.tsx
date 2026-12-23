import React, { useState } from 'react';
import { Check, AlertCircle } from 'lucide-react';
import { dataService } from '../../services/dataService';

interface CompanyInfo {
  website?: string;
  supportHours?: string;
  timezone?: string;
  year?: number;
}

export const CompanyInfoEditor: React.FC = () => {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>(dataService.getCompanyInfo());
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const handleSave = async () => {
    setIsSaving(true);
    dataService.updateCompanyInfo(companyInfo);
    setSaveMessage('Company information saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
    setIsSaving(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Company Settings</h2>
        <p className="text-gray-600 mt-1">Configure company-wide settings and information</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
        {/* Basic Information */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Basic Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Website URL
              </label>
              <input
                type="url"
                value={companyInfo.website || ''}
                onChange={(e) => setCompanyInfo({ ...companyInfo, website: e.target.value })}
                placeholder="https://peaceconsultancy.in"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Support Hours
              </label>
              <input
                type="text"
                value={companyInfo.supportHours || ''}
                onChange={(e) => setCompanyInfo({ ...companyInfo, supportHours: e.target.value })}
                placeholder="Mon–Sat, 9–7 IST"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Timezone
                </label>
                <input
                  type="text"
                  value={companyInfo.timezone || ''}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, timezone: e.target.value })}
                  placeholder="IST / UTC+5:30"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Founding Year
                </label>
                <input
                  type="number"
                  value={companyInfo.year || new Date().getFullYear()}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, year: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Additional Options */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="font-semibold text-gray-900 mb-4">Admin Options</h3>
          <div className="space-y-3">
            <button
              onClick={() => {
                if (confirm('Reset all website content to defaults? This cannot be undone.')) {
                  dataService.resetToDefaults();
                  window.location.reload();
                }
              }}
              className="w-full px-4 py-3 rounded-lg border border-red-300 text-red-600 hover:bg-red-50 transition font-medium flex items-center justify-center gap-2"
            >
              <AlertCircle className="w-5 h-5" />
              Reset All Content to Defaults
            </button>
          </div>
        </div>

        {/* Save Message */}
        {saveMessage && (
          <div className="p-4 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm flex items-center gap-2">
            <Check className="w-5 h-5" />
            {saveMessage}
          </div>
        )}

        {/* Save Button */}
        <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 transition font-medium"
          >
            <Check className="w-5 h-5" />
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Information Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-2">About Data Storage</h3>
        <p className="text-sm text-blue-800">
          All changes are stored securely in your browser's local storage. For a production environment,
          consider using a backend database for better data persistence and backup capabilities.
        </p>
      </div>
    </div>
  );
};
