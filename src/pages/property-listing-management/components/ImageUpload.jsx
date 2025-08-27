import React, { useState, useRef } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ImageUpload = ({ formData, updateFormData, errors }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);

  // Mock images for demonstration
  const mockImages = [
    {
      id: '1',
      url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
      name: 'living-room.jpg',
      isPrimary: true,
      size: '2.4 MB'
    },
    {
      id: '2',
      url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop',
      name: 'kitchen.jpg',
      isPrimary: false,
      size: '1.8 MB'
    },
    {
      id: '3',
      url: 'https://images.unsplash.com/photo-1540518614846-7eded47ee3b5?w=800&h=600&fit=crop',
      name: 'bedroom.jpg',
      isPrimary: false,
      size: '2.1 MB'
    }
  ];

  const images = formData?.images || mockImages;

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === 'dragenter' || e?.type === 'dragover') {
      setDragActive(true);
    } else if (e?.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFiles(e?.dataTransfer?.files);
    }
  };

  const handleFileSelect = (e) => {
    if (e?.target?.files && e?.target?.files?.[0]) {
      handleFiles(e?.target?.files);
    }
  };

  const handleFiles = (files) => {
    const fileArray = Array.from(files);
    
    fileArray?.forEach((file, index) => {
      if (file?.type?.startsWith('image/')) {
        // Simulate upload progress
        const fileId = `upload-${Date.now()}-${index}`;
        setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));
        
        // Mock upload progress
        const interval = setInterval(() => {
          setUploadProgress(prev => {
            const currentProgress = prev?.[fileId] || 0;
            if (currentProgress >= 100) {
              clearInterval(interval);
              // Add to images after upload complete
              const newImage = {
                id: fileId,
                url: URL.createObjectURL(file),
                name: file?.name,
                isPrimary: images?.length === 0,
                size: `${(file?.size / (1024 * 1024))?.toFixed(1)} MB`
              };
              
              updateFormData('images', [...images, newImage]);
              
              // Remove from progress tracking
              setTimeout(() => {
                setUploadProgress(prev => {
                  const updated = { ...prev };
                  delete updated?.[fileId];
                  return updated;
                });
              }, 1000);
              
              return prev;
            }
            return { ...prev, [fileId]: currentProgress + 10 };
          });
        }, 200);
      }
    });
  };

  const removeImage = (imageId) => {
    const updatedImages = images?.filter(img => img?.id !== imageId);
    
    // If we removed the primary image, make the first remaining image primary
    if (updatedImages?.length > 0 && !updatedImages?.some(img => img?.isPrimary)) {
      updatedImages[0].isPrimary = true;
    }
    
    updateFormData('images', updatedImages);
  };

  const setPrimaryImage = (imageId) => {
    const updatedImages = images?.map(img => ({
      ...img,
      isPrimary: img?.id === imageId
    }));
    updateFormData('images', updatedImages);
  };

  const reorderImages = (dragIndex, hoverIndex) => {
    const draggedImage = images?.[dragIndex];
    const updatedImages = [...images];
    updatedImages?.splice(dragIndex, 1);
    updatedImages?.splice(hoverIndex, 0, draggedImage);
    updateFormData('images', updatedImages);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Property Images</h3>
        <span className="text-sm text-muted-foreground">
          {images?.length}/20 images
        </span>
      </div>
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-smooth ${
          dragActive
            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <div className="space-y-4">
          <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="Upload" size={24} className="text-primary" />
          </div>
          
          <div>
            <p className="text-foreground font-medium mb-2">
              Drag & drop images here, or click to browse
            </p>
            <p className="text-sm text-muted-foreground">
              Support: JPG, PNG, WebP up to 10MB each
            </p>
          </div>
          
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef?.current?.click()}
            iconName="Plus"
            iconPosition="left"
          >
            Add Images
          </Button>
        </div>
      </div>
      {/* Upload Progress */}
      {Object.keys(uploadProgress)?.length > 0 && (
        <div className="mt-6 space-y-3">
          <h4 className="font-medium text-foreground">Uploading...</h4>
          {Object.entries(uploadProgress)?.map(([fileId, progress]) => (
            <div key={fileId} className="flex items-center space-x-3">
              <Icon name="Upload" size={16} className="text-primary" />
              <div className="flex-1">
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
              <span className="text-sm text-muted-foreground">{progress}%</span>
            </div>
          ))}
        </div>
      )}
      {/* Image Gallery */}
      {images?.length > 0 && (
        <div className="mt-6">
          <h4 className="font-medium text-foreground mb-4">Uploaded Images</h4>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {images?.map((image, index) => (
              <div
                key={image?.id}
                className="relative group bg-muted rounded-lg overflow-hidden aspect-square"
              >
                <Image
                  src={image?.url}
                  alt={image?.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Primary Badge */}
                {image?.isPrimary && (
                  <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-md font-medium">
                    Primary
                  </div>
                )}
                
                {/* Image Actions */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
                  <div className="flex space-x-2">
                    {!image?.isPrimary && (
                      <Button
                        type="button"
                        size="icon"
                        variant="secondary"
                        onClick={() => setPrimaryImage(image?.id)}
                        title="Set as primary image"
                      >
                        <Icon name="Star" size={16} />
                      </Button>
                    )}
                    
                    <Button
                      type="button"
                      size="icon"
                      variant="destructive"
                      onClick={() => removeImage(image?.id)}
                      title="Remove image"
                    >
                      <Icon name="Trash2" size={16} />
                    </Button>
                  </div>
                </div>
                
                {/* Image Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                  <p className="text-white text-xs truncate">{image?.name}</p>
                  <p className="text-white/70 text-xs">{image?.size}</p>
                </div>
              </div>
            ))}
          </div>
          
          {errors?.images && (
            <p className="text-sm text-error mt-2">{errors?.images}</p>
          )}
          
          <div className="mt-4 p-3 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">
              <Icon name="Info" size={14} className="inline mr-1" />
              The first image will be used as the main listing photo. You can reorder images by dragging them.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;