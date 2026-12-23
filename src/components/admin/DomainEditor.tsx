import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Check, X, ChevronDown, ChevronUp } from 'lucide-react';
import { DomainConfig } from '../../types/domain';
import { dataService } from '../../services/dataService';

export const DomainEditor: React.FC = () => {
  const [domains, setDomains] = useState<DomainConfig[]>(dataService.getDomains());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<DomainConfig>>({});
  const [showAddForm, setShowAddForm] = useState(false);

  const handleSave = () => {
    if (editingId && editForm) {
      const updated = domains.map((d) => (d.id === editingId ? { ...d, ...editForm } : d));
      setDomains(updated);
      dataService.saveDomains(updated);
      setEditingId(null);
      setEditForm({});
    }
  };

  const handleDelete = (id: string) => {
    const updated = domains.filter((d) => d.id !== id);
    setDomains(updated);
    dataService.saveDomains(updated);
  };

  const handleEdit = (domain: DomainConfig) => {
    setEditingId(domain.id);
    setEditForm(domain);
    setExpandedId(domain.id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Manage Domains</h2>
          <p className="text-gray-600 mt-1">Add, edit, or remove service offerings</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition font-medium"
        >
          <Plus className="w-5 h-5" />
          Add Domain
        </button>
      </div>

      {/* Domains List */}
      <div className="space-y-3">
        {domains
          .filter((d) => d.id !== 'contact')
          .map((domain) => (
            <div
              key={domain.id}
              className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition"
            >
              {/* Header */}
              <div
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition"
                onClick={() => setExpandedId(expandedId === domain.id ? null : domain.id)}
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900">{domain.title}</h3>
                  <p className="text-sm text-gray-600 truncate">{domain.tagline}</p>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEdit(domain);
                    }}
                    className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition"
                    aria-label={`Edit ${domain.title}`}
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm(`Delete "${domain.title}"?`)) {
                        handleDelete(domain.id);
                      }
                    }}
                    className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition"
                    aria-label={`Delete ${domain.title}`}
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  {expandedId === domain.id ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </div>

              {/* Expanded Content */}
              {expandedId === domain.id && editingId === domain.id && (
                <div className="border-t border-gray-200 p-4 bg-gray-50 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Tab Label
                      </label>
                      <input
                        type="text"
                        value={editForm.tabLabel || ''}
                        onChange={(e) => setEditForm({ ...editForm, tabLabel: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Title
                      </label>
                      <input
                        type="text"
                        value={editForm.title || ''}
                        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tagline
                    </label>
                    <input
                      type="text"
                      value={editForm.tagline || ''}
                      onChange={(e) => setEditForm({ ...editForm, tagline: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      value={editForm.description || ''}
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => {
                        setEditingId(null);
                        setEditForm({});
                      }}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
                    >
                      <Check className="w-4 h-4" />
                      Save Changes
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
      </div>

      {/* Add New Domain Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Add New Domain</h3>
          <p className="text-sm text-gray-600 mb-4">
            Coming soon: Full domain creation interface. For now, please contact support.
          </p>
          <button
            onClick={() => setShowAddForm(false)}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
};
