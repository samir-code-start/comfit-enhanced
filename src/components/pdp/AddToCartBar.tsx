import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

interface AddToCartBarProps {
  productName: string;
  price: number;
  sizes: string[];
  inStock: boolean;
  productImage: string;
}

export function AddToCartBar({ productName, price, sizes, inStock, productImage }: AddToCartBarProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (!selectedSize || !inStock) return;

    addToCart({
      id: productName.toLowerCase().replace(/\s/g, '-'),
      name: productName,
      price,
      size: selectedSize,
      quantity,
      image: productImage
    });

    setIsAdded(true);

    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <div className="sticky top-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-3xl p-8 shadow-xl border border-sage/10"
      >
        {/* Product Name */}
        <motion.h1
          className="font-display text-4xl font-bold text-charcoal mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {productName}
        </motion.h1>

        {/* Price */}
        <motion.div
          className="flex items-baseline gap-3 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <span className="font-display text-3xl font-semibold text-terracotta">
            ${price}
          </span>
          <span className="text-sm font-ui text-muted-foreground line-through">
            ${Math.round(price * 1.3)}
          </span>
          <Badge className="bg-terracotta/10 text-terracotta hover:bg-terracotta/20 font-ui">
            25% OFF
          </Badge>
        </motion.div>

        {/* Stock Indicator */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {inStock ? (
            <div className="flex items-center gap-2 text-sm font-ui text-sage">
              <div className="w-2 h-2 bg-sage rounded-full animate-pulse" />
              In Stock • Ships in 2-3 days
            </div>
          ) : (
            <div className="flex items-center gap-2 text-sm font-ui text-destructive">
              <div className="w-2 h-2 bg-destructive rounded-full" />
              Out of Stock
            </div>
          )}
        </motion.div>

        {/* Size Selector */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-ui font-medium text-charcoal">
              Select Size
            </label>
            <button className="text-sm font-ui text-terracotta hover:underline">
              Find My Size
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`py-3 rounded-xl text-sm font-ui font-medium transition-all duration-200 ${selectedSize === size
                    ? 'bg-terracotta text-white shadow-md shadow-terracotta/30 scale-98'
                    : 'bg-muted hover:bg-muted/80 text-charcoal'
                  }`}
                style={{
                  boxShadow: selectedSize === size ? 'inset 0 2px 4px rgba(0,0,0,0.1)' : 'none'
                }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="mb-6">
          <label className="text-sm font-ui font-medium text-charcoal mb-3 block">
            Quantity
          </label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 rounded-xl bg-muted hover:bg-muted/80 flex items-center justify-center font-ui font-medium text-charcoal transition-colors"
            >
              −
            </button>
            <span className="font-ui font-medium text-lg text-charcoal w-8 text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(Math.min(10, quantity + 1))}
              className="w-10 h-10 rounded-xl bg-muted hover:bg-muted/80 flex items-center justify-center font-ui font-medium text-charcoal transition-colors"
            >
              +
            </button>
          </div>
        </div>

        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          disabled={!selectedSize || !inStock || isAdded}
          className="w-full h-14 rounded-xl bg-terracotta hover:bg-terracotta/90 text-white font-ui font-semibold text-base shadow-lg shadow-terracotta/30 transition-all duration-200 active:scale-98"
        >
          <AnimatePresence mode="wait">
            {isAdded ? (
              <motion.span
                key="added"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="flex items-center gap-2"
              >
                <Check className="w-5 h-5" />
                Added to Cart
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </motion.span>
            )}
          </AnimatePresence>
        </Button>

        {/* Additional Info */}
        <div className="mt-6 pt-6 border-t border-sage/20 space-y-3 text-sm font-ui text-charcoal/70">
          <div className="flex items-center gap-2">
            <span>🚚</span> Free shipping on orders over $75
          </div>
          <div className="flex items-center gap-2">
            <span>↩️</span> 30-day hassle-free returns
          </div>
          <div className="flex items-center gap-2">
            <span>🔒</span> Secure checkout guaranteed
          </div>
        </div>
      </motion.div>
    </div>
  );
}
