import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, ThumbsUp, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ComfortScale } from './ComfortScale';

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  verified: boolean;
  comfortScore: number;
  title: string;
  content: string;
  helpful: number;
  images?: string[];
}

const sampleReviews: Review[] = [
  {
    id: '1',
    author: 'Sarah M.',
    rating: 5,
    date: '2024-01-15',
    verified: true,
    comfortScore: 85,
    title: 'Best orthopedic shoes I\'ve ever owned',
    content: 'I have plantar fasciitis and these shoes are a game-changer. The arch support is excellent, and they look stylish enough to wear to work. After a full day on my feet, I feel significantly less pain.',
    helpful: 24,
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80']
  },
  {
    id: '2',
    author: 'Michael R.',
    rating: 4,
    date: '2024-01-10',
    verified: true,
    comfortScore: 70,
    title: 'Great comfort, runs slightly large',
    content: 'Very comfortable shoes with excellent cushioning. I would recommend ordering half a size down. The quality is top-notch and they\'re worth the investment.',
    helpful: 18
  },
  {
    id: '3',
    author: 'Jennifer K.',
    rating: 5,
    date: '2024-01-05',
    verified: true,
    comfortScore: 90,
    title: 'Finally, stylish orthopedic footwear!',
    content: 'As a nurse who\'s on her feet 12 hours a day, these are perfect. They don\'t look like traditional orthopedic shoes, and my feet feel great even after long shifts.',
    helpful: 31
  },
  {
    id: '4',
    author: 'David L.',
    rating: 5,
    date: '2023-12-28',
    verified: true,
    comfortScore: 75,
    title: 'Excellent for walking',
    content: 'I walk 5-6 miles daily and these shoes provide perfect support. The cushioning is responsive and the grip is excellent even on wet surfaces.',
    helpful: 12
  }
];

type FilterType = 'all' | 5 | 4 | 3 | 2 | 1;
type ComfortFilter = 'all' | 'firm' | 'plush';

export function CustomerReviews() {
  const [reviews, setReviews] = useState<Review[]>(sampleReviews);
  const [starFilter, setStarFilter] = useState<FilterType>('all');
  const [comfortFilter, setComfortFilter] = useState<ComfortFilter>('all');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let filtered = [...sampleReviews];

    if (starFilter !== 'all') {
      filtered = filtered.filter(r => r.rating === starFilter);
    }

    if (comfortFilter === 'firm') {
      filtered = filtered.filter(r => r.comfortScore < 50);
    } else if (comfortFilter === 'plush') {
      filtered = filtered.filter(r => r.comfortScore >= 50);
    }

    setReviews(filtered);
  }, [starFilter, comfortFilter]);

  const averageRating = 4.8;
  const totalReviews = 247;
  const ratingDistribution = [
    { stars: 5, count: 198, percentage: 80 },
    { stars: 4, count: 37, percentage: 15 },
    { stars: 3, count: 7, percentage: 3 },
    { stars: 2, count: 3, percentage: 1 },
    { stars: 1, count: 2, percentage: 1 }
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-cream to-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-5xl font-bold text-charcoal text-center mb-4">
            Customer Reviews
          </h2>
          <p className="font-body text-lg text-charcoal/70 text-center mb-16">
            Real feedback from real customers
          </p>

          <div className="grid lg:grid-cols-3 gap-12 mb-16">
            {/* Rating Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-sage/10 sticky top-6">
                <div className="text-center mb-8">
                  <div className="text-6xl font-display font-bold text-charcoal mb-2">
                    {averageRating}
                  </div>
                  <div className="flex justify-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-6 h-6 ${
                          i < Math.floor(averageRating)
                            ? 'fill-terracotta text-terracotta'
                            : 'text-muted'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="font-ui text-sm text-charcoal/70">
                    Based on {totalReviews} reviews
                  </p>
                </div>

                {/* Rating Distribution */}
                <div className="space-y-3 mb-8">
                  {ratingDistribution.map((item) => (
                    <button
                      key={item.stars}
                      onClick={() => setStarFilter(starFilter === item.stars ? 'all' : item.stars as FilterType)}
                      className={`w-full flex items-center gap-3 text-sm transition-all duration-200 p-2 rounded-lg ${
                        starFilter === item.stars ? 'bg-terracotta/10' : 'hover:bg-muted'
                      }`}
                    >
                      <span className="font-ui font-medium text-charcoal w-8">
                        {item.stars}★
                      </span>
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-terracotta transition-all duration-300"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                      <span className="font-ui text-charcoal/70 w-12 text-right">
                        {item.count}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Comfort Filter */}
                <div className="border-t border-sage/20 pt-6">
                  <h4 className="font-ui font-semibold text-charcoal mb-4">
                    Filter by Comfort
                  </h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => setComfortFilter('all')}
                      className={`w-full px-4 py-2 rounded-xl font-ui text-sm transition-all duration-200 ${
                        comfortFilter === 'all'
                          ? 'bg-terracotta text-white'
                          : 'bg-muted text-charcoal hover:bg-muted/80'
                      }`}
                    >
                      All Reviews
                    </button>
                    <button
                      onClick={() => setComfortFilter('firm')}
                      className={`w-full px-4 py-2 rounded-xl font-ui text-sm transition-all duration-200 ${
                        comfortFilter === 'firm'
                          ? 'bg-sage text-white'
                          : 'bg-muted text-charcoal hover:bg-muted/80'
                      }`}
                    >
                      Firm Support
                    </button>
                    <button
                      onClick={() => setComfortFilter('plush')}
                      className={`w-full px-4 py-2 rounded-xl font-ui text-sm transition-all duration-200 ${
                        comfortFilter === 'plush'
                          ? 'bg-sage text-white'
                          : 'bg-muted text-charcoal hover:bg-muted/80'
                      }`}
                    >
                      Plush Comfort
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews List */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div layout className="space-y-6">
                {reviews.map((review, index) => (
                  <motion.div
                    key={review.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl p-8 shadow-lg border border-sage/10 hover:shadow-xl transition-shadow duration-300"
                  >
                    {/* Review Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-ui font-semibold text-charcoal">
                            {review.author}
                          </span>
                          {review.verified && (
                            <Badge className="bg-sage/20 text-sage hover:bg-sage/30 font-ui text-xs">
                              <Check className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? 'fill-terracotta text-terracotta'
                                    : 'text-muted'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs font-ui text-charcoal/60">
                            {new Date(review.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Review Title */}
                    <h4 className="font-display text-xl font-semibold text-charcoal mb-3">
                      {review.title}
                    </h4>

                    {/* Review Content */}
                    <p className="font-body text-charcoal/80 mb-4 leading-relaxed">
                      {review.content}
                    </p>

                    {/* Comfort Scale */}
                    <div className="mb-4 p-4 bg-muted/30 rounded-xl">
                      <ComfortScale value={review.comfortScore} readonly />
                    </div>

                    {/* Review Images */}
                    {review.images && review.images.length > 0 && (
                      <div className="flex gap-3 mb-4">
                        {review.images.map((img, idx) => (
                          <img
                            key={idx}
                            src={img}
                            alt={`Review ${idx + 1}`}
                            className="w-24 h-24 object-cover rounded-xl border border-sage/20"
                          />
                        ))}
                      </div>
                    )}

                    {/* Helpful Button */}
                    <div className="flex items-center gap-4 pt-4 border-t border-sage/10">
                      <button className="flex items-center gap-2 text-sm font-ui text-charcoal/70 hover:text-terracotta transition-colors">
                        <ThumbsUp className="w-4 h-4" />
                        Helpful ({review.helpful})
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {reviews.length === 0 && (
                <div className="text-center py-12">
                  <p className="font-body text-charcoal/60">
                    No reviews match your selected filters.
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
