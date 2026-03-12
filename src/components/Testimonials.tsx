import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, useRef, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

interface GoogleReview {
  name: string;
  photoUrl: string | null;
  rating: number;
  text: string;
  relativeTime: string;
}

interface PlaceData {
  rating: number;
  totalReviews: number;
  reviews: GoogleReview[];
}

const fallbackTestimonials: GoogleReview[] = [
  {
    name: "Ana M.",
    photoUrl: null,
    rating: 5,
    text: "După ani de anxietate, am găsit în sfâșit pe cineva care m-a înțeles cu adevărat. Abordarea caldă și profesionistă a doamnei doctor mi-a schimbat viața.",
    relativeTime: "",
  },
  {
    name: "Alexandru și Elena",
    photoUrl: null,
    rating: 5,
    text: "Am reușit să ne reconstruim relația după ce credeam că totul este pierdut. Sesiunile de terapie ne-au ajutat să comunicăm și să ne înțelegem din nou.",
    relativeTime: "",
  },
  {
    name: "Cristina D.",
    photoUrl: null,
    rating: 5,
    text: "Sfaturile primite m-au ajutat să devin o mamă mai bună și să înțeleg mai bine nevoile copilului meu. Recomand cu căldură!",
    relativeTime: "",
  },
];

const Testimonials = () => {
  const [reviews, setReviews] = useState<GoogleReview[]>([]);
  const [placeData, setPlaceData] = useState<PlaceData | null>(null);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data, error } = await supabase.functions.invoke('get-google-reviews');
        if (error || !data?.success) {
          setReviews(fallbackTestimonials);
        } else {
          setPlaceData({
            rating: data.rating,
            totalReviews: data.totalReviews,
            reviews: data.reviews,
          });
          setReviews(data.reviews.length > 0 ? data.reviews : fallbackTestimonials);
        }
      } catch {
        setReviews(fallbackTestimonials);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  const scrollMetrics = useRef({ scrollWidth: 0, clientWidth: 0 });

  const cacheMetrics = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    scrollMetrics.current.scrollWidth = el.scrollWidth;
    scrollMetrics.current.clientWidth = el.clientWidth;
  }, []);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const sl = el.scrollLeft;
    const { scrollWidth, clientWidth } = scrollMetrics.current;
    setCanScrollLeft(sl > 5);
    setCanScrollRight(sl < scrollWidth - clientWidth - 5);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    cacheMetrics();
    const ro = new ResizeObserver(() => cacheMetrics());
    ro.observe(el);
    el.addEventListener("scroll", updateScrollButtons, { passive: true });
    updateScrollButtons();
    return () => {
      el.removeEventListener("scroll", updateScrollButtons);
      ro.disconnect();
    };
  }, [reviews, updateScrollButtons, cacheMetrics]);

  // Duplicate reviews for seamless infinite loop
  const displayReviews = reviews.length > 0 ? [...reviews, ...reviews] : [];

  // Continuous auto-scroll with seamless loop
  useEffect(() => {
    if (loading || isPaused || reviews.length === 0) return;
    const el = scrollRef.current;
    if (!el) return;

    let animationId: number;
    const speed = 0.5;
    let cachedHalf = scrollMetrics.current.scrollWidth / 2;

    // Refresh cached half on resize
    const refreshHalf = () => {
      cachedHalf = scrollMetrics.current.scrollWidth / 2;
    };
    const ro = new ResizeObserver(refreshHalf);
    ro.observe(el);

    const animate = () => {
      const el = scrollRef.current;
      if (!el) return;
      if (el.scrollLeft >= cachedHalf) {
        el.scrollLeft -= cachedHalf;
      }
      el.scrollLeft += speed;
      animationId = requestAnimationFrame(animate);
    };
    animationId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animationId);
      ro.disconnect();
    };
  }, [loading, isPaused, reviews]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === "left" ? -340 : 340, behavior: "smooth" });
  };

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-accent-foreground mb-4">
            Testimoniale
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">
            Ce spun clienții
          </h2>
          {placeData && (
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.round(placeData.rating)
                        ? "fill-[hsl(var(--star-gold))] text-[hsl(var(--star-gold))]"
                        : "text-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>
              <span className="font-body text-muted-foreground">
                {placeData.rating.toFixed(1)} — Cele mai recente 5 recenzii pe Google
              </span>
            </div>
          )}
          <p className="font-body text-muted-foreground leading-relaxed">
            Fiecare poveste de transformare ne inspiră să continuăm această muncă.
          </p>
        </div>

        {/* Slider */}
        <div className="relative group">
          {/* Left arrow */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card border border-border/50 shadow-soft flex items-center justify-center text-muted-foreground hover:text-foreground hover:shadow-card transition-all opacity-0 group-hover:opacity-100 -translate-x-1/2"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Right arrow */}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-card border border-border/50 shadow-soft flex items-center justify-center text-muted-foreground hover:text-foreground hover:shadow-card transition-all opacity-0 group-hover:opacity-100 translate-x-1/2"
              aria-label="Următor"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          <div
            ref={scrollRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-2 px-1"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {loading
              ? [...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-card p-6 sm:p-8 rounded-xl border border-border/50 min-w-[280px] max-w-[calc(100vw-4rem)] sm:min-w-[320px] sm:max-w-[380px] flex-shrink-0"
                  >
                    <Skeleton className="w-10 h-10 mb-4" />
                    <Skeleton className="h-4 w-24 mb-4" />
                    <Skeleton className="h-20 w-full mb-6" />
                    <Skeleton className="h-5 w-32 mb-1" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                ))
              : displayReviews.map((review, index) => (
                  <div
                    key={index}
                    className="bg-card p-6 sm:p-8 rounded-xl border border-border/50 shadow-soft hover:shadow-card transition-all duration-500 min-w-[280px] max-w-[calc(100vw-4rem)] sm:min-w-[320px] sm:max-w-[380px] flex-shrink-0"
                  >
                    <Quote className="w-10 h-10 text-primary/20 mb-4" />

                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[hsl(var(--star-gold))] text-[hsl(var(--star-gold))]"
                        />
                      ))}
                    </div>

                    <p className="font-body text-muted-foreground leading-relaxed mb-6 italic">
                      "{review.text}"
                    </p>

                    <div className="flex items-center gap-3">
                      {review.photoUrl && (
                        <img
                          src={review.photoUrl.replace(/=s\d+/, '=s70')}
                          alt={review.name}
                          className="w-10 h-10 rounded-full object-cover"
                          referrerPolicy="no-referrer"
                          width="40"
                          height="40"
                          loading="lazy"
                        />
                      )}
                      <div>
                        <p className="font-display text-lg font-medium text-foreground">
                          {review.name}
                        </p>
                        {review.relativeTime && (
                          <p className="font-body text-sm text-primary">
                            {review.relativeTime}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
