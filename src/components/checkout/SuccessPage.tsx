import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export function SuccessPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-cream flex items-center justify-center px-6">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl text-center border border-sage/10"
            >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                </div>

                <h1 className="font-display text-3xl font-bold text-charcoal mb-4">Order Confirmed!</h1>
                <p className="font-ui text-charcoal/70 mb-8">
                    Thank you for your purchase. We've sent a confirmation email with your order details.
                </p>

                <div className="bg-muted/30 p-4 rounded-xl mb-8 border border-sage/10">
                    <p className="text-sm font-ui text-charcoal/60 mb-1">Order #</p>
                    <p className="font-mono font-bold text-lg text-charcoal">CMFT-{Math.floor(Math.random() * 100000)}</p>
                </div>

                <Button
                    onClick={() => navigate('/')}
                    className="w-full h-12 bg-charcoal hover:bg-charcoal/90 text-white font-ui font-semibold rounded-xl"
                >
                    Continue Shopping
                </Button>
            </motion.div>
        </div>
    );
}
