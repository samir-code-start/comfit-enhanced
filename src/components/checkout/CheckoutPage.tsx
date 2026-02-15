import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { motion } from 'framer-motion';
import { ArrowLeft, CreditCard, Truck } from 'lucide-react';

const checkoutSchema = z.object({
    email: z.string().email('Invalid email address'),
    firstName: z.string().min(2, 'First name is required'),
    lastName: z.string().min(2, 'Last name is required'),
    address: z.string().min(5, 'Address is required'),
    city: z.string().min(2, 'City is required'),
    zip: z.string().min(5, 'ZIP code is required'),
    country: z.string().min(2, 'Country is required'),
    paymentMethod: z.enum(['card', 'paypal']),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export function CheckoutPage() {
    const { cart, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CheckoutFormData>({
        resolver: zodResolver(checkoutSchema),
        defaultValues: {
            paymentMethod: 'card',
        },
    });

    const onSubmit = async (data: CheckoutFormData) => {
        setIsProcessing(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        console.log('Order placed:', data, cart);
        clearCart();
        navigate('/success');
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-cream">
                <div className="text-center font-display">
                    <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
                    <Button onClick={() => navigate('/')}>Return to Shop</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-cream py-12 px-6">
            <div className="max-w-6xl mx-auto">
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-charcoal/60 hover:text-charcoal mb-8 font-ui"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Shopping
                </button>

                <h1 className="font-display text-4xl font-bold text-charcoal mb-12">Checkout</h1>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Order Summary */}
                    <div className="lg:order-2">
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-sage/10 sticky top-24">
                            <h2 className="font-display text-xl font-bold text-charcoal mb-6">Order Summary</h2>
                            <div className="space-y-4 mb-6">
                                {cart.map((item) => (
                                    <div key={`${item.id}-${item.size}`} className="flex gap-4">
                                        <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between font-ui font-medium">
                                                <span>{item.name} <span className="text-charcoal/60">x {item.quantity}</span></span>
                                                <span>${item.price * item.quantity}</span>
                                            </div>
                                            <p className="text-sm text-charcoal/60">Size: {item.size}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-sage/10 pt-4 space-y-2 font-ui">
                                <div className="flex justify-between text-charcoal/70">
                                    <span>Subtotal</span>
                                    <span>${cartTotal}</span>
                                </div>
                                <div className="flex justify-between text-charcoal/70">
                                    <span>Shipping</span>
                                    <span>Free</span>
                                </div>
                                <div className="flex justify-between font-bold text-lg text-charcoal pt-2 border-t border-sage/10 mt-2">
                                    <span>Total</span>
                                    <span>${cartTotal}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Checkout Form */}
                    <div className="lg:order-1">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                            {/* Shipping Details */}
                            <section className="bg-white p-8 rounded-2xl shadow-md border border-sage/10">
                                <h2 className="font-display text-xl font-bold text-charcoal mb-6 flex items-center gap-2">
                                    <Truck className="w-5 h-5" />
                                    Shipping Information
                                </h2>

                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="firstName">First Name</Label>
                                            <Input id="firstName" {...register('firstName')} />
                                            {errors.firstName && <p className="text-sm text-destructive">{errors.firstName.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="lastName">Last Name</Label>
                                            <Input id="lastName" {...register('lastName')} />
                                            {errors.lastName && <p className="text-sm text-destructive">{errors.lastName.message}</p>}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input id="email" type="email" {...register('email')} />
                                        {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="address">Address</Label>
                                        <Input id="address" {...register('address')} />
                                        {errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="city">City</Label>
                                            <Input id="city" {...register('city')} />
                                            {errors.city && <p className="text-sm text-destructive">{errors.city.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="zip">ZIP Code</Label>
                                            <Input id="zip" {...register('zip')} />
                                            {errors.zip && <p className="text-sm text-destructive">{errors.zip.message}</p>}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="country">Country</Label>
                                        <Input id="country" {...register('country')} />
                                        {errors.country && <p className="text-sm text-destructive">{errors.country.message}</p>}
                                    </div>
                                </div>
                            </section>

                            {/* Payment Method */}
                            <section className="bg-white p-8 rounded-2xl shadow-md border border-sage/10">
                                <h2 className="font-display text-xl font-bold text-charcoal mb-6 flex items-center gap-2">
                                    <CreditCard className="w-5 h-5" />
                                    Payment Details
                                </h2>

                                <RadioGroup defaultValue="card" onValueChange={(val) => register('paymentMethod').onChange({ target: { value: val, name: 'paymentMethod' } })}>
                                    <div className="flex items-center space-x-2 border p-4 rounded-xl mb-4 cursor-pointer hover:bg-muted/30">
                                        <RadioGroupItem value="card" id="card" />
                                        <Label htmlFor="card" className="flex-1 cursor-pointer">Credit Card</Label>
                                    </div>
                                    <div className="flex items-center space-x-2 border p-4 rounded-xl cursor-pointer hover:bg-muted/30">
                                        <RadioGroupItem value="paypal" id="paypal" />
                                        <Label htmlFor="paypal" className="flex-1 cursor-pointer">PayPal</Label>
                                    </div>
                                </RadioGroup>
                            </section>

                            <Button type="submit" disabled={isProcessing} className="w-full h-14 bg-terracotta hover:bg-terracotta/90 text-white font-ui font-bold text-lg rounded-xl shadow-lg">
                                {isProcessing ? 'Processing Order...' : `Pay $${cartTotal}`}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
