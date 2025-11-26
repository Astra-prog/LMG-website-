import React, { useState, useRef, useEffect } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface Props {
  before: string;
  after: string;
  className?: string;
}

const BeforeAfterSlider: React.FC<Props> = ({ before, after, className = '' }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [containerWidth, setContainerWidth] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Robustly track container width to ensure the overlay image maintains aspect ratio
  useEffect(() => {
    if (!containerRef.current) return;

    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };

    // Initial measurement
    updateWidth();

    const resizeObserver = new ResizeObserver(() => {
      updateWidth();
    });

    resizeObserver.observe(containerRef.current);

    return () => resizeObserver.disconnect();
  }, []);

  const handleMove = (event: MouseEvent | TouchEvent) => {
    if (!isDragging || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
    
    let position = ((clientX - containerRect.left) / containerRect.width) * 100;
    position = Math.max(0, Math.min(100, position));
    
    setSliderPosition(position);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  // Accessibility: Keyboard Control
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      setSliderPosition(prev => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      setSliderPosition(prev => Math.min(100, prev + 5));
    }
  };

  // Attach global event listeners only while dragging for better performance
  useEffect(() => {
    const handleWindowMove = (e: MouseEvent | TouchEvent) => handleMove(e);
    const handleWindowUp = () => handleMouseUp();

    if (isDragging) {
        document.addEventListener('mousemove', handleWindowMove);
        document.addEventListener('mouseup', handleWindowUp);
        document.addEventListener('touchmove', handleWindowMove, { passive: false });
        document.addEventListener('touchend', handleWindowUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleWindowMove);
      document.removeEventListener('mouseup', handleWindowUp);
      document.removeEventListener('touchmove', handleWindowMove);
      document.removeEventListener('touchend', handleWindowUp);
    };
  }, [isDragging]);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-2xl select-none cursor-ew-resize group touch-none focus:outline-none focus:ring-4 focus:ring-brand-500/50 ${className}`}
      onMouseDown={handleMouseDown}
      onTouchStart={handleMouseDown}
      onKeyDown={handleKeyDown}
      tabIndex={0} // Make focusable
      role="slider"
      aria-label="Before and after comparison slider"
      aria-valuenow={sliderPosition}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {/* Base Layer: The AFTER image (Right side/Background) */}
      {/* We use object-top to ensure faces align if images have different aspect ratios */}
      <img 
        src={after} 
        alt="After Enhancement" 
        className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none"
        draggable={false}
      />

      {/* Overlay Layer: The BEFORE image (Left side/Foreground) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none border-r-2 border-white/50 shadow-[0_0_20px_rgba(0,0,0,0.3)] select-none"
        style={{ width: `${sliderPosition}%` }}
      >
        <img 
          src={before} 
          alt="Before Enhancement" 
          className="absolute inset-0 h-full object-cover object-top max-w-none select-none"
          // CRITICAL FIX: Explicitly set width to container width to prevent squashing inside the clipped div.
          // Fallback to 100vw ensures it's large enough on first render before JS hydration.
          style={{ width: containerWidth ? `${containerWidth}px` : '100vw' }} 
          draggable={false}
        />
      </div>

      {/* Labels - Fixed positions outside the clipping container */}
      <div className="absolute top-4 left-4 bg-black/40 text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest backdrop-blur-md z-10 select-none pointer-events-none border border-white/10">
        BEFORE
      </div>
      <div className="absolute top-4 right-4 bg-brand-500/90 text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest backdrop-blur-md z-10 select-none pointer-events-none shadow-lg border border-white/10">
        AFTER
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white/50 cursor-ew-resize z-20 group-hover:w-1.5 transition-all backdrop-blur-sm"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-[0_0_20px_rgba(0,0,0,0.2)] flex items-center justify-center text-brand-600 hover:scale-110 hover:shadow-[0_0_25px_rgba(220,38,38,0.4)] transition-all border-4 border-white/20 backdrop-blur-md">
          <MoveHorizontal size={24} strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;