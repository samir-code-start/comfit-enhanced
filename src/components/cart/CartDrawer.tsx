import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useNavigate } from 'react-router-dom';

export function CartDrawer() {
    const { cart, removeFromCart, updateQuantity, cartTotal, isCartOpen, setIsCartOpen } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        setIsCartOpen(false);
        navigate('/checkout');
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm z-40"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                        className="fixed inset-y-0 right-0 w-full sm:w-[450px] bg-white z-50 shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-sage/10">
                            <h2 className="font-display text-2xl font-bold text-charcoal">Your Cart</h2>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="w-10 h-10 hover:bg-muted rounded-full flex items-center justify-center transition-colors"
                            >
                                <X className="w-5 h-5 text-charcoal" />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-hidden">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center p-6 text-center">
                                    <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
                                        <ShoppingBag className="w-10 h-10 text-sage" />
                                    </div>
                                    <h3 className="font-display text-lg font-semibold text-charcoal mb-2">
                                        Your cart is empty
                                    </h3>
                                    <p className="font-body text-charcoal/60 mb-6">
                                        Looks like you haven't added any shoes to your cart yet.
                                    </p>
                                    <Button
                                        onClick={() => setIsCartOpen(false)}
                                        variant="outline"
                                        className="font-ui"
                                    >
                                        Continue Shopping
                                    </Button>
                                </div>
                            ) : (
                                <ScrollArea className="h-full">
                                    <div className="p-6 space-y-6">
                                        {cart.map((item) => (
                                            <motion.div
                                                key={`${item.id}-${item.size}`}
                                                layout
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, x: -100 }}
                                                className="flex gap-4"
                                            >
                                                {/* Image */}
                                                <div className="w-24 h-24 rounded-xl bg-muted overflow-hidden flex-shrink-0">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>

                                                {/* Details */}
                                                <div className="flex-1">
                                                    <div className="flex justify-between items-start mb-1">
                                                        <h3 className="font-display font-semibold text-charcoal">
                                                            {item.name}
                                                        </h3>
                                                        <span className="font-ui font-semibold text-charcoal">
                                                            ${item.price * item.quantity}
                                                        </span>
                                                    </div>

                                                    <p className="font-ui text-sm text-charcoal/60 mb-3">
                                                        Size: {item.size}
                                                    </p>

                                                    <div className="flex items-center gap-3">
                                                        <div className="flex items-center border border-sage/20 rounded-lg">
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                                                                className="w-8 h-8 flex items-center justify-center hover:bg-muted/50 rounded-l-lg transition-colors"
                                                            >
                                                                <Minus className="w-3 h-3 text-charcoal" />
                                                            </button>
                                                            <span className="w-8 text-center font-ui text-sm font-medium">
                                                                {item.quantity}
                                                            </span>
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                                                                className="w-8 h-8 flex items-center justify-center hover:bg-muted/50 rounded-r-lg transition-colors"
                                                            >
                                                                <Plus className="w-3 h-3 text-charcoal" />
                                                            </button>
                                                        </div>
                                                        <button
                                                            onClick={() => removeFromCart(item.id, item.size)}
                                                            className="text-xs font-ui text-destructive hover:underline"
                                                        >
                                                            Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </ScrollArea>
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-6 bg-muted/30 border-t border-sage/10 space-y-4">
                                <div className="flex items-center justify-between font-display text-lg font-bold text-charcoal">
                                    <span>Subtotal</span>
                                    <span>${cartTotal}</span>
                                </div>
                                <p className="text-xs font-ui text-charcoal/60 text-center">
                                    Shipping and taxes calculated at checkout
                                </p>
                                <Button
                                    onClick={handleCheckout}
                                    className="w-full h-12 bg-terracotta hover:bg-terracotta/90 text-white font-ui font-semibold text-base rounded-xl shadow-lg shadow-terracotta/20"
                                >
                                    Proceed to Checkout
                                </Button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
