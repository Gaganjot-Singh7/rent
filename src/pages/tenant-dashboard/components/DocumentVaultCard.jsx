import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DocumentVaultCard = ({ documents }) => {
  const [showAll, setShowAll] = useState(false);
  const displayedDocuments = showAll ? documents : documents?.slice(0, 4);

  const getDocumentIcon = (type) => {
    switch (type) {
      case 'lease':
        return 'FileText';
      case 'receipt':
        return 'Receipt';
      case 'notice':
        return 'Bell';
      case 'inspection':
        return 'Search';
      case 'insurance':
        return 'Shield';
      default:
        return 'File';
    }
  };

  const getDocumentTypeColor = (type) => {
    switch (type) {
      case 'lease':
        return 'text-primary bg-primary/10';
      case 'receipt':
        return 'text-success bg-success/10';
      case 'notice':
        return 'text-warning bg-warning/10';
      case 'inspection':
        return 'text-secondary bg-secondary/10';
      case 'insurance':
        return 'text-accent bg-accent/10';
      default:
        return 'text-muted-foreground bg-muted/10';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-AU', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-card p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Document Vault</h3>
        <Button
          variant="outline"
          size="sm"
          iconName="Upload"
          iconPosition="left"
        >
          Upload
        </Button>
      </div>
      {displayedDocuments?.length > 0 ? (
        <div className="space-y-3">
          {displayedDocuments?.map((document) => (
            <div
              key={document?.id}
              className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-smooth"
            >
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getDocumentTypeColor(document?.type)}`}>
                  <Icon name={getDocumentIcon(document?.type)} size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground text-sm truncate">
                    {document?.name}
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <span className="capitalize">{document?.type}</span>
                    <span>•</span>
                    <span>{formatFileSize(document?.size)}</span>
                    <span>•</span>
                    <span>{formatDate(document?.uploadedAt)}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2 ml-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8"
                  title="Download"
                >
                  <Icon name="Download" size={14} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8"
                  title="View"
                >
                  <Icon name="Eye" size={14} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8"
                  title="More options"
                >
                  <Icon name="MoreVertical" size={14} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <Icon name="FileText" size={32} className="mx-auto text-muted-foreground mb-3" />
          <p className="text-muted-foreground mb-4">No documents uploaded</p>
          <Button
            variant="outline"
            iconName="Upload"
            iconPosition="left"
          >
            Upload First Document
          </Button>
        </div>
      )}
      {documents?.length > 4 && (
        <div className="mt-4 pt-4 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAll(!showAll)}
            iconName={showAll ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            fullWidth
          >
            {showAll ? 'Show Less' : `View All ${documents?.length} Documents`}
          </Button>
        </div>
      )}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-lg font-bold text-foreground">
              {documents?.length}
            </p>
            <p className="text-xs text-muted-foreground">Total Files</p>
          </div>
          <div>
            <p className="text-lg font-bold text-foreground">
              {formatFileSize(documents?.reduce((sum, doc) => sum + doc?.size, 0))}
            </p>
            <p className="text-xs text-muted-foreground">Storage Used</p>
          </div>
          <div>
            <p className="text-lg font-bold text-foreground">
              {documents?.filter(doc => doc?.type === 'lease')?.length}
            </p>
            <p className="text-xs text-muted-foreground">Lease Docs</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentVaultCard;