import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const SavedSearches = ({ onCreateAlert, className = '' }) => {
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [searchName, setSearchName] = useState('');
  const [alertFrequency, setAlertFrequency] = useState('daily');

  const savedSearches = [
    {
      id: 1,
      name: "2BR Apartments in Melbourne CBD",
      criteria: "Melbourne CBD • 2+ bedrooms • $400-800/week",
      alertsEnabled: true,
      lastAlert: "2 hours ago",
      newResults: 3
    },
    {
      id: 2,
      name: "Pet-friendly Houses in Richmond",
      criteria: "Richmond • House • Pet friendly • $500-1000/week",
      alertsEnabled: false,
      lastAlert: "1 day ago",
      newResults: 0
    },
    {
      id: 3,
      name: "Studio Apartments near University",
      criteria: "Carlton • Studio • Within 2km of Melbourne Uni",
      alertsEnabled: true,
      lastAlert: "6 hours ago",
      newResults: 1
    }
  ];

  const handleSaveSearch = () => {
    if (searchName?.trim()) {
      onCreateAlert?.({
        name: searchName,
        frequency: alertFrequency
      });
      setSearchName('');
      setShowSaveModal(false);
    }
  };

  const toggleAlert = (searchId) => {
    console.log('Toggle alert for search:', searchId);
  };

  const deleteSearch = (searchId) => {
    console.log('Delete search:', searchId);
  };

  const runSearch = (searchId) => {
    console.log('Run search:', searchId);
  };

  return (
    <div className={className}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Saved Searches</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowSaveModal(true)}
          iconName="Plus"
          iconPosition="left"
        >
          Save Current Search
        </Button>
      </div>
      {/* Saved Searches List */}
      <div className="space-y-3">
        {savedSearches?.map((search) => (
          <div
            key={search?.id}
            className="bg-card border border-border rounded-lg p-4 hover:shadow-card transition-smooth"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-foreground">{search?.name}</h4>
                  {search?.newResults > 0 && (
                    <span className="bg-primary text-primary-foreground px-2 py-0.5 rounded-full text-xs font-medium">
                      {search?.newResults} new
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  {search?.criteria}
                </p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>Last alert: {search?.lastAlert}</span>
                  <span className={`flex items-center space-x-1 ${
                    search?.alertsEnabled ? 'text-success' : 'text-muted-foreground'
                  }`}>
                    <Icon 
                      name={search?.alertsEnabled ? "Bell" : "BellOff"} 
                      size={12} 
                    />
                    <span>{search?.alertsEnabled ? 'Alerts on' : 'Alerts off'}</span>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 ml-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => runSearch(search?.id)}
                  title="Run search"
                >
                  <Icon name="Search" size={16} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => toggleAlert(search?.id)}
                  title={search?.alertsEnabled ? 'Disable alerts' : 'Enable alerts'}
                >
                  <Icon 
                    name={search?.alertsEnabled ? "Bell" : "BellOff"} 
                    size={16} 
                  />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteSearch(search?.id)}
                  title="Delete search"
                >
                  <Icon name="Trash2" size={16} />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Empty State */}
      {savedSearches?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h4 className="font-medium text-foreground mb-2">No saved searches</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Save your current search to get notified about new properties
          </p>
          <Button
            variant="outline"
            onClick={() => setShowSaveModal(true)}
            iconName="Plus"
            iconPosition="left"
          >
            Save Current Search
          </Button>
        </div>
      )}
      {/* Save Search Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg shadow-modal border border-border w-full max-w-md">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Save Search</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowSaveModal(false)}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>

            <div className="p-4 space-y-4">
              <Input
                label="Search Name"
                type="text"
                placeholder="e.g., 2BR Apartments in Melbourne CBD"
                value={searchName}
                onChange={(e) => setSearchName(e?.target?.value)}
                required
              />

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Alert Frequency
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['daily', 'weekly', 'instant']?.map(freq => (
                    <Button
                      key={freq}
                      variant={alertFrequency === freq ? "default" : "outline"}
                      size="sm"
                      onClick={() => setAlertFrequency(freq)}
                    >
                      {freq?.charAt(0)?.toUpperCase() + freq?.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="bg-muted rounded-lg p-3">
                <h4 className="font-medium text-foreground mb-2">Current Search Criteria</h4>
                <p className="text-sm text-muted-foreground">
                  Melbourne CBD • 2+ bedrooms • $400-800/week • Pet friendly
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-4 border-t border-border">
              <Button
                variant="outline"
                onClick={() => setShowSaveModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="default"
                onClick={handleSaveSearch}
                className="flex-1"
                disabled={!searchName?.trim()}
              >
                Save Search
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavedSearches;