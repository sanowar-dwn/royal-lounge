import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DEFAULT_SLIDES = [
  {
    id: 1,
    tag: "Welcome to Royal Lounge Noakhali",
    title: "Indulge in Royal Artistry & Exquisite Flavors",
    subtitle: "Slow-cooked aromatic Dum Kacchi Biryani, smoking charcoal sizzlers, artisan smash burgers, and handcrafted mocktails in Maijdee Court.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop",
    primaryCta: { text: "Explore Food Menu", link: "/menu" },
    secondaryCta: { text: "View Shopping Cart", link: "/cart" }
  },
  {
    id: 2,
    tag: "Signature Mughlai Delicacy",
    title: "Authentic Dum Kacchi & Charcoal Kebabs",
    subtitle: "Prepared with aged dairy ghee, saffron-infused long grain basmati, and succulent tender baby mutton slow-cooked in sealed pots.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1920&auto=format&fit=crop",
    primaryCta: { text: "Order Dum Kacchi", link: "/menu?category=royal-biryani-kacchi" },
    secondaryCta: { text: "Browse All Items", link: "/menu" }
  },
  {
    id: 3,
    tag: "Chef's Sizzling Specials",
    title: "Smoking Hot Sizzlers & Master Steaks",
    subtitle: "Sizzling iron platters straight from the flames with wild mushroom reduction, sautéed butter vegetables, and garlic herb roasted baby potatoes.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920&auto=format&fit=crop",
    primaryCta: { text: "Discover Sizzlers", link: "/menu?category=sizzlers-steaks" },
    secondaryCta: { text: "Table Reservation", link: "/contact" }
  },
  {
    id: 4,
    tag: "Artisan Gourmet Comfort",
    title: "Charbroiled Smash Burgers & Prawn Tempura",
    subtitle: "Double-smashed beef patties with molten cheddar, smoked chipotle glaze, and golden crispy tiger prawn tempura served piping hot.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1920&auto=format&fit=crop",
    primaryCta: { text: "Order Burgers & Starters", link: "/menu?category=burgers-sandwiches" },
    secondaryCta: { text: "Track Order Status", link: "/order-track" }
  }
];

const HeroSlider = ({
  slides = DEFAULT_SLIDES,
  autoPlayInterval = 5500,
  heightClass = "h-[50vh] sm:h-64 md:h-72 lg:h-[55vh]"
}) => {
  const slideList = slides && slides.length > 0 ? slides : DEFAULT_SLIDES;
  const count = slideList.length;

  // Extended slides with clones on either side for seamless infinite wrapping
  const extendedSlides = useMemo(() => {
    if (count <= 1) return slideList;
    return [slideList[count - 1], ...slideList, slideList[0]];
  }, [slideList, count]);

  // trackIndex starts at 1 (first real slide)
  const [trackIndex, setTrackIndex] = useState(1);
  const [withAnimation, setWithAnimation] = useState(true);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const timerRef = useRef(null);

  // Drag tracking refs
  const dragStartXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const dragStartTimeRef = useRef(0);
  const isDraggingRef = useRef(false);
  const hasMovedRef = useRef(false);
  const isTransitioningRef = useRef(false);

  // Active slide index (0 to count - 1)
  const activeSlide = count > 0 ? (trackIndex - 1 + count) % count : 0;

  // Next Slide Action
  const nextSlide = useCallback(() => {
    if (count <= 1 || isDraggingRef.current) return;
    if (trackIndex >= extendedSlides.length - 1) return;
    setWithAnimation(true);
    isTransitioningRef.current = true;
    setTrackIndex((prev) => prev + 1);
  }, [count, extendedSlides.length, trackIndex]);

  // Prev Slide Action
  const prevSlide = useCallback(() => {
    if (count <= 1 || isDraggingRef.current) return;
    if (trackIndex <= 0) return;
    setWithAnimation(true);
    isTransitioningRef.current = true;
    setTrackIndex((prev) => prev - 1);
  }, [count, trackIndex]);

  // Go to direct slide index
  const goToSlide = useCallback((idx) => {
    if (isDraggingRef.current) return;
    setWithAnimation(true);
    isTransitioningRef.current = true;
    setTrackIndex(idx + 1);
  }, []);

  // Handle clone boundary wrap after transition finishes
  const handleTransitionEnd = (e) => {
    if (e.target !== trackRef.current) return;
    isTransitioningRef.current = false;

    if (trackIndex === 0) {
      // Reached clone of last slide -> jump to last real slide
      setWithAnimation(false);
      setTrackIndex(count);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setWithAnimation(true);
        });
      });
    } else if (trackIndex === count + 1) {
      // Reached clone of first slide -> jump to first real slide
      setWithAnimation(false);
      setTrackIndex(1);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setWithAnimation(true);
        });
      });
    }
  };

  // Safety timer to prevent getting stuck if onTransitionEnd does not fire (e.g. background tab)
  useEffect(() => {
    if (count <= 1) return;
    if (trackIndex === 0 || trackIndex === count + 1) {
      const fallback = setTimeout(() => {
        if (trackIndex === 0) {
          setWithAnimation(false);
          setTrackIndex(count);
        } else if (trackIndex === count + 1) {
          setWithAnimation(false);
          setTrackIndex(1);
        }
        isTransitioningRef.current = false;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setWithAnimation(true);
          });
        });
      }, 550);
      return () => clearTimeout(fallback);
    }
  }, [trackIndex, count]);

  // Auto-advance timer
  useEffect(() => {
    if (isHovered || isDragging || count <= 1) return;

    timerRef.current = setInterval(() => {
      nextSlide();
    }, autoPlayInterval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, isDragging, count, autoPlayInterval, nextSlide, trackIndex]);

  // Drag: Pointer Down
  const handlePointerDown = (e) => {
    if (count <= 1) return;
    // Allow primary click only for mouse
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    // Boundary check before drag starts
    if (trackIndex === 0) {
      setWithAnimation(false);
      setTrackIndex(count);
    } else if (trackIndex === count + 1) {
      setWithAnimation(false);
      setTrackIndex(1);
    }

    isDraggingRef.current = true;
    setIsDragging(true);
    setWithAnimation(false);
    isTransitioningRef.current = false;

    dragStartXRef.current = e.clientX;
    dragStartYRef.current = e.clientY;
    dragStartTimeRef.current = Date.now();
    hasMovedRef.current = false;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {}
  };

  // Drag: Pointer Move
  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;

    const deltaX = e.clientX - dragStartXRef.current;
    const deltaY = e.clientY - dragStartYRef.current;

    if (!hasMovedRef.current) {
      // If user is scrolling vertically on touch, cancel horizontal drag so vertical scroll works smoothly
      if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 8) {
        isDraggingRef.current = false;
        setIsDragging(false);
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch (err) {}
        return;
      }
      if (Math.abs(deltaX) > 4) {
        hasMovedRef.current = true;
      }
    }

    if (hasMovedRef.current) {
      e.preventDefault();
      // Apply slight resistance if dragging past boundaries
      const containerWidth = containerRef.current?.offsetWidth || window.innerWidth;
      let offset = deltaX;
      if (Math.abs(offset) > containerWidth) {
        offset = Math.sign(offset) * (containerWidth + (Math.abs(offset) - containerWidth) * 0.3);
      }
      setDragOffset(offset);
    }
  };

  // Drag: Pointer Up & Cancel
  const handlePointerEnd = (e) => {
    if (!isDraggingRef.current) return;

    isDraggingRef.current = false;
    setIsDragging(false);

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch (err) {}

    const deltaX = e.clientX - dragStartXRef.current;
    const deltaTime = Date.now() - dragStartTimeRef.current;
    const containerWidth = containerRef.current?.offsetWidth || window.innerWidth;
    const threshold = Math.min(containerWidth * 0.15, 60);
    const isQuickSwipe = deltaTime < 300 && Math.abs(deltaX) > 25;

    setWithAnimation(true);
    setDragOffset(0);

    if (deltaX < -threshold || (isQuickSwipe && deltaX < 0)) {
      // Swiped Left -> Next slide
      isTransitioningRef.current = true;
      setTrackIndex((prev) => prev + 1);
    } else if (deltaX > threshold || (isQuickSwipe && deltaX > 0)) {
      // Swiped Right -> Prev slide
      isTransitioningRef.current = true;
      setTrackIndex((prev) => prev - 1);
    }
    // Else, dragOffset resets to 0 with transition so it snaps back elastically
  };

  // Suppress clicks on child elements if a drag occurred
  const handleClickCapture = (e) => {
    if (hasMovedRef.current) {
      e.stopPropagation();
      e.preventDefault();
    }
  };

  // Keyboard navigation when focused
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      prevSlide();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
    }
  };

  return (
    <section
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onClickCapture={handleClickCapture}
      role="region"
      aria-roledescription="carousel"
      aria-label="Hero Banner Slider"
      className={`relative ${heightClass} flex items-center justify-center overflow-hidden select-none touch-pan-y outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50 ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Horizontal Sliding Track */}
      <div
        ref={trackRef}
        onTransitionEnd={handleTransitionEnd}
        style={{
          transform: `translate3d(calc(-${trackIndex * 100}% + ${dragOffset}px), 0, 0)`,
          transition: withAnimation ? 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
        }}
        className={`flex w-full h-full ${heightClass} will-change-transform`}
      >
        {extendedSlides.map((slide, idx) => {
          const originalIdx = count <= 1 ? 0 : (idx - 1 + count) % count;
          const isCurrent = originalIdx === activeSlide;

          return (
            <div
              key={`${slide.id || originalIdx}-${idx}`}
              className={`w-full shrink-0 h-full ${heightClass} relative overflow-hidden select-none`}
            >
              <img
                src={slide.image}
                alt={slide.title || `Hero banner ${originalIdx + 1}`}
                draggable={false}
                className={`w-full h-full object-cover object-center select-none pointer-events-none transition-transform duration-7000 ease-out ${
                  isCurrent ? 'scale-105' : 'scale-100'
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Left Arrow Controller */}
      <button
        type="button"
        onClick={prevSlide}
        onPointerDown={(e) => e.stopPropagation()}
        aria-label="Previous Slide"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-gray-300 hover:text-amber-400 border border-gray-800/80 hover:border-amber-400/50 backdrop-blur-md transition-all group shadow-lg cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
      </button>

      {/* Right Arrow Controller */}
      <button
        type="button"
        onClick={nextSlide}
        onPointerDown={(e) => e.stopPropagation()}
        aria-label="Next Slide"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-gray-300 hover:text-amber-400 border border-gray-800/80 hover:border-amber-400/50 backdrop-blur-md transition-all group shadow-lg cursor-pointer"
      >
        <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
      </button>

      {/* Bottom Slide Indicators */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-black/50 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-gray-800/80"
      >
        {slideList.map((slide, idx) => (
          <button
            key={slide.id || idx}
            type="button"
            onClick={() => goToSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              idx === activeSlide
                ? 'w-8 h-2 bg-gradient-to-r from-amber-400 to-yellow-300'
                : 'w-2 h-2 bg-gray-600 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
