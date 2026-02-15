import { motion } from 'framer-motion';
import { ProductGallery } from './ProductGallery';
import { AddToCartBar } from './AddToCartBar';
import { TechnologyBreakdown } from './TechnologyBreakdown';
import { CustomerReviews } from './CustomerReviews';
import { UpsellDrawer } from './UpsellDrawer';


// Sample product images (360-degree views)
const productImages = [
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
  'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&q=80',
  'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&q=80',
  'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80',
  'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80',
  'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80'
];

const availableSizes = ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '12.5'];

export function ProductDetailPage() {
  return (
    <div className="min-h-screen bg-gradient-radial from-cream via-cream to-muted">

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section - Product Gallery & Add to Cart */}
        <div className="grid lg:grid-cols-[60%_40%] gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ProductGallery images={productImages} />
          </motion.div>

          <div>
            <AddToCartBar
              productName="CloudWalk Pro"
              price={159}
              sizes={availableSizes}
              inStock={true}
              productImage={productImages[0]}
            />
          </div>
        </div>

        {/* Product Description */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-24 max-w-4xl mx-auto"
        >
          <h2 className="font-display text-4xl font-bold text-charcoal mb-6 text-center">
            Where Orthopedic Meets High-Street Fashion
          </h2>
          <div className="font-body text-lg text-charcoal/80 leading-relaxed space-y-4">
            <p>
              The CloudWalk Pro represents a revolutionary approach to orthopedic footwear.
              We've taken decades of podiatric research and combined it with contemporary design
              sensibilities to create shoes that you'll actually want to wear.
            </p>
            <p>
              Whether you're managing plantar fasciitis, seeking all-day comfort for your
              profession, or simply refuse to compromise between support and style, the CloudWalk
              Pro delivers on every front. Our proprietary Cloud-Step Technology adapts to your
              unique foot shape while maintaining the sleek silhouette of premium lifestyle footwear.
            </p>
            <p>
              Each pair is crafted with sustainably sourced materials, proving that the future of
              footwear can be both comfortable and conscious.
            </p>
          </div>
        </motion.section>

        {/* Technology Breakdown */}
        <TechnologyBreakdown />

        {/* Customer Reviews */}
        <CustomerReviews />

        {/* Key Features Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="py-24"
        >
          <h2 className="font-display text-4xl font-bold text-charcoal text-center mb-16">
            Designed for Your Lifestyle
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: '🏃',
                title: 'All-Day Energy',
                description: 'Energy-return midsole keeps you feeling fresh from morning coffee to evening walks'
              },
              {
                icon: '💼',
                title: 'Professional Ready',
                description: 'Sophisticated design that transitions seamlessly from office to after-work events'
              },
              {
                icon: '🌧️',
                title: 'Weather Resistant',
                description: 'Water-repellent upper and slip-resistant outsole for confidence in any conditions'
              },
              {
                icon: '🧘',
                title: 'Pressure Relief',
                description: 'Strategic cushioning zones reduce pressure points and alleviate common foot pain'
              },
              {
                icon: '♻️',
                title: 'Earth Conscious',
                description: '30% recycled materials with carbon-neutral shipping and biodegradable packaging'
              },
              {
                icon: '🔄',
                title: 'Easy Returns',
                description: '30-day trial period with free returns. We want you to love every step'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-sage/10 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                  {feature.title}
                </h3>
                <p className="font-body text-charcoal/70 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>

      {/* Upsell Drawer */}
      <UpsellDrawer />
    </div>
  );
}
