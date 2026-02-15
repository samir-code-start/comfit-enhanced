import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface UpsellProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  discount?: number;
}

const upsellProducts: UpsellProduct[] = [
  {
    id: 'socks',
    name: 'Premium Cushioned Socks',
    price: 18,
    image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=400&q=80',
    discount: 20
  },
  {
    id: 'insoles',
    name: 'Orthopedic Insole Set',
    price: 35,
    image: 'https://images.unsplash.com/photo-1605408499391-6368c628ef42?w=400&q=80',
    discount: 15
  },
  {
    id: 'cleaner',
    name: 'Shoe Care Kit',
    price: 22,
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&q=80'
  }
];

export function UpsellDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [timeOnPage, setTimeOnPage] = useState(0);
  const [addedProducts, setAddedProducts] = useState<Set<string>>(new Set());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeOnPage(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (timeOnPage === 10 && !isOpen) {
      setIsOpen(true);
    }
  }, [timeOnPage, isOpen]);

  const handleQuickAdd = (productId: string) => {
    setAddedProducts(prev => new Set(prev).add(productId));
    setTimeout(() => {
      setAddedProducts(prev => {
        const next = new Set(prev);
        next.delete(productId);
        return next;
      });
    }, 2000);
  };

  const bundleDiscount = 15;
  const totalBundlePrice = upsellProducts.reduce((sum, p) => sum + p.price, 0);
  const bundlePrice = totalBundlePrice * (1 - bundleDiscount / 100);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm z-40"
            />

            {/* Drawer */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 md:left-auto md:right-0 md:top-0 md:bottom-0 md:w-[480px] bg-cream z-50 shadow-2xl rounded-t-3xl md:rounded-none overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-terracotta to-sage p-6 relative">
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>

                <h3 className="font-display text-3xl font-bold text-white mb-2">
                  Complete Your Order
                </h3>
                <p className="font-body text-white/90 text-sm">
                  Customers who bought this also loved:
                </p>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(100vh-240px)] md:max-h-[calc(100vh-180px)]">
                {/* Bundle Deal Banner */}
                <div className="bg-gradient-to-br from-terracotta/10 to-sage/10 rounded-2xl p-6 mb-6 border-2 border-terracotta/20">
                  <div className="flex items-center justify-between mb-3">
                    <Badge className="bg-terracotta text-white hover:bg-terracotta font-ui">
                      Bundle & Save {bundleDiscount}%
                    </Badge>
                    <div className="text-right">
                      <div className="text-xs font-ui text-charcoal/60 line-through">
                        ${totalBundlePrice.toFixed(2)}
                      </div>
                      <div className="font-display text-2xl font-bold text-terracotta">
                        ${bundlePrice.toFixed(2)}
                      </div>
                    </div>
                  </div>
                  <Button
                    className="w-full h-12 bg-terracotta hover:bg-terracotta/90 text-white font-ui font-semibold rounded-xl shadow-lg"
                  >
                    Add Complete Bundle
                  </Button>
                </div>

                {/* Individual Products */}
                <div className="space-y-4">
                  <h4 className="font-ui font-semibold text-charcoal text-sm uppercase tracking-wide">
                    Or choose individual items
                  </h4>
                  
                  {upsellProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white rounded-2xl p-4 shadow-lg border border-sage/10 hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex gap-4">
                        {/* Product Image */}
                        <div className="w-24 h-24 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="flex-1">
                          <h5 className="font-display text-lg font-semibold text-charcoal mb-1">
                            {product.name}
                          </h5>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="font-ui font-semibold text-terracotta">
                              ${product.price}
                            </span>
                            {product.discount && (
                              <Badge className="bg-sage/20 text-sage hover:bg-sage/30 font-ui text-xs">
                                {product.discount}% off
                              </Badge>
                            )}
                          </div>
                          
                          <Button
                            onClick={() => handleQuickAdd(product.id)}
                            disabled={addedProducts.has(product.id)}
                            size="sm"
                            className="h-9 bg-sage hover:bg-sage/90 text-white font-ui rounded-lg"
                          >
                            <AnimatePresence mode="wait">
                              {addedProducts.has(product.id) ? (
                                <motion.span
                                  key="added"
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  exit={{ scale: 0 }}
                                  className="flex items-center gap-1"
                                >
                                  ✓ Added
                                </motion.span>
                              ) : (
                                <motion.span
                                  key="add"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  className="flex items-center gap-1"
                                >
                                  <Plus className="w-4 h-4" />
                                  Quick Add
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-sage/20 p-6">
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center font-ui text-sm text-charcoal/70 hover:text-charcoal"
                >
                  No thanks, continue shopping
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
