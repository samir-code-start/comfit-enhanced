import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';

interface ProductGalleryProps {
  images: string[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showEcoBadge, setShowEcoBadge] = useState(false);
  const startX = useRef(0);
  const currentRotation = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - startX.current;
    const rotationStep = Math.floor(Math.abs(deltaX) / 30);
    
    if (rotationStep > 0) {
      const direction = deltaX > 0 ? 1 : -1;
      const newIndex = (currentImage + direction * rotationStep + images.length) % images.length;
      setCurrentImage(newIndex);
      startX.current = e.clientX;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.body.style.cursor = 'grabbing';
    } else {
      document.body.style.cursor = 'default';
    }
    
    return () => {
      document.body.style.cursor = 'default';
    };
  }, [isDragging]);

  return (
    <div className="relative">
      {/* Sustainability Badge */}
      <motion.div
        className="absolute top-6 right-6 z-10"
        onHoverStart={() => setShowEcoBadge(true)}
        onHoverEnd={() => setShowEcoBadge(false)}
      >
        <Badge className="bg-sage text-charcoal hover:bg-sage/90 cursor-pointer shadow-lg font-ui text-sm px-4 py-2 rounded-lg">
          🌱 Eco-Friendly
        </Badge>
        
        <AnimatePresence>
          {showEcoBadge && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-12 right-0 w-64 bg-white rounded-2xl shadow-2xl p-6 border border-sage/20"
            >
              <h4 className="font-display font-semibold text-charcoal mb-3 text-base">
                Sustainability Impact
              </h4>
              <div className="space-y-2 text-sm font-body text-charcoal/80">
                <p>• 30% recycled materials</p>
                <p>• Carbon-neutral shipping</p>
                <p>• Water-based adhesives</p>
                <p>• Biodegradable packaging</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Main Product Image */}
      <motion.div
        className="relative aspect-square w-full rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing select-none"
        style={{ 
          background: 'linear-gradient(135deg, hsl(var(--cream)) 0%, hsl(var(--muted)) 100%)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.06)'
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <img
          src={images[currentImage]}
          alt="Product view"
          className="w-full h-full object-contain p-12 pointer-events-none"
          draggable={false}
        />
        
        {/* Rotation hint */}
        {!isDragging && (
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-charcoal/80 text-white px-4 py-2 rounded-full text-xs font-ui backdrop-blur-sm"
            >
              ↔ Drag to rotate 360°
            </motion.div>
          </div>
        )}
      </motion.div>

      {/* Thumbnail Navigation */}
      <div className="flex gap-3 mt-6 justify-center">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentImage(idx)}
            className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
              currentImage === idx
                ? 'border-terracotta shadow-lg scale-105'
                : 'border-transparent hover:border-sage/50 opacity-60 hover:opacity-100'
            }`}
          >
            <img
              src={img}
              alt={`View ${idx + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
