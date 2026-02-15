import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CartDrawer } from './cart/CartDrawer';
import { Outlet, Link } from 'react-router-dom';

export function Layout() {
    const { cartCount, setIsCartOpen } = useCart();

    return (
        <div className="min-h-screen bg-gradient-radial from-cream via-cream to-muted font-sans">
            {/* Announcement Bar */}
            <div className="bg-charcoal text-white py-2 text-center text-xs font-ui tracking-wide">
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ repeat: Infinity, duration: 5, repeatType: "reverse" }}
                >
                    Free Shipping on Orders Over $150 — 30 Day Returns
                </motion.span>
            </div>

            {/* Header */}
            <header className="sticky top-0 z-30 bg-cream/80 backdrop-blur-lg border-b border-sage/20">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="font-display text-3xl font-bold text-charcoal hover:opacity-80 transition-opacity tracking-tight"
                        >
                            Comfit
                        </motion.div>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-8 font-ui text-sm font-medium text-charcoal/80">
                        {['Shop', 'About', 'Journal', 'Contact'].map((item, i) => (
                            <Link key={item} to="#" className="relative group">
                                <motion.span
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    {item}
                                </motion.span>
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-terracotta transition-all duration-300 group-hover:w-full" />
                            </Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <motion.button
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-sm font-ui font-medium text-charcoal/80 hover:text-charcoal hidden sm:block"
                        >
                            Sign In
                        </motion.button>

                        <motion.button
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="relative"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setIsCartOpen(true)}
                        >
                            <ShoppingCart className="w-6 h-6 text-charcoal" />
                            {cartCount > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-2 -right-2 w-5 h-5 bg-terracotta text-white rounded-full flex items-center justify-center text-xs font-ui font-semibold"
                                >
                                    {cartCount}
                                </motion.span>
                            )}
                        </motion.button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main>
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-charcoal text-white py-12 mt-24">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="font-display text-2xl font-bold mb-4">Comfit</div>
                    <p className="font-body text-white/70 mb-6">
                        Redefining orthopedic footwear, one step at a time.
                    </p>
                    <div className="flex justify-center gap-8 font-ui text-sm text-white/70">
                        <Link to="#" className="hover:text-white transition-colors">About</Link>
                        <Link to="#" className="hover:text-white transition-colors">Contact</Link>
                        <Link to="#" className="hover:text-white transition-colors">Shipping</Link>
                        <Link to="#" className="hover:text-white transition-colors">Returns</Link>
                    </div>
                </div>
            </footer>

            {/* Global Elements */}
            <CartDrawer />
        </div>
    );
}
