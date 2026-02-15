import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Layer {
  id: string;
  name: string;
  description: string;
  features: string[];
  color: string;
}

const layers: Layer[] = [
  {
    id: 'insole',
    name: 'Cloud-Comfort Insole',
    description: 'Adaptive memory foam with arch support',
    features: [
      'Medical-grade memory foam',
      'Anatomical arch support',
      'Moisture-wicking fabric',
      'Anti-bacterial treatment'
    ],
    color: 'from-blue-100 to-blue-50'
  },
  {
    id: 'midsole',
    name: 'Energy-Return Midsole',
    description: 'Responsive cushioning technology',
    features: [
      'EVA foam compound',
      'Energy return system',
      'Shock absorption',
      '30% lighter than standard'
    ],
    color: 'from-purple-100 to-purple-50'
  },
  {
    id: 'outsole',
    name: 'Grip-Flex Outsole',
    description: 'Durable rubber with superior traction',
    features: [
      'Non-slip rubber compound',
      'Multi-directional tread',
      'Flex grooves for natural movement',
      '50,000+ steps durability'
    ],
    color: 'from-amber-100 to-amber-50'
  }
];

export function TechnologyBreakdown() {
  const [expandedLayer, setExpandedLayer] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-5xl font-bold text-charcoal text-center mb-4">
          Cloud-Step Technology
        </h2>
        <p className="font-body text-lg text-charcoal/70 text-center mb-16 max-w-2xl mx-auto">
          Three engineered layers working in harmony to deliver unmatched comfort and support
        </p>

        <div className="relative max-w-6xl mx-auto">
          {/* Exploded Layer View */}
          <div className="grid md:grid-cols-3 gap-8">
            {layers.map((layer, index) => (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                className="relative"
              >
                <motion.div
                  className={`bg-gradient-to-br ${layer.color} rounded-2xl p-8 shadow-xl border border-charcoal/5 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2`}
                  onClick={() => setExpandedLayer(expandedLayer === layer.id ? null : layer.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Layer Number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-terracotta text-white rounded-full flex items-center justify-center font-display font-bold text-xl shadow-lg">
                    {index + 1}
                  </div>

                  {/* Layer Visual */}
                  <div className="mb-6 h-32 flex items-center justify-center">
                    <div
                      className="w-full h-20 bg-gradient-to-br from-charcoal/20 to-charcoal/5 rounded-xl shadow-inner"
                      style={{
                        transform: `perspective(600px) rotateX(${15 + index * 5}deg)`
                      }}
                    />
                  </div>

                  {/* Layer Info */}
                  <h3 className="font-display text-2xl font-bold text-charcoal mb-2">
                    {layer.name}
                  </h3>
                  <p className="font-body text-sm text-charcoal/70 mb-4">
                    {layer.description}
                  </p>

                  {/* Expandable Features */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: expandedLayer === layer.id ? 'auto' : 0,
                      opacity: expandedLayer === layer.id ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 border-t border-charcoal/10 space-y-2">
                      {layer.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm font-ui text-charcoal/80">
                          <span className="text-terracotta mt-0.5">✓</span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Expand Indicator */}
                  <button className="mt-4 text-sm font-ui text-terracotta hover:underline flex items-center gap-1">
                    {expandedLayer === layer.id ? '− Show Less' : '+ Learn More'}
                  </button>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Technical Specs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-16 bg-white rounded-2xl p-8 shadow-lg border border-sage/20"
          >
            <h3 className="font-display text-2xl font-bold text-charcoal mb-6 text-center">
              Technical Specifications
            </h3>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="font-mono text-3xl font-bold text-terracotta mb-2">
                  32mm
                </div>
                <div className="font-ui text-sm text-charcoal/70">
                  Total Stack Height
                </div>
              </div>
              <div className="text-center">
                <div className="font-mono text-3xl font-bold text-terracotta mb-2">
                  8mm
                </div>
                <div className="font-ui text-sm text-charcoal/70">
                  Heel-to-Toe Drop
                </div>
              </div>
              <div className="text-center">
                <div className="font-mono text-3xl font-bold text-terracotta mb-2">
                  285g
                </div>
                <div className="font-ui text-sm text-charcoal/70">
                  Weight (Size 9)
                </div>
              </div>
              <div className="text-center">
                <div className="font-mono text-3xl font-bold text-terracotta mb-2">
                  50K+
                </div>
                <div className="font-ui text-sm text-charcoal/70">
                  Step Durability
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
