import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react';
import { useMotionPolicy } from '@/application';
import { cn } from '@/lib/cn';

export interface HoverVideoPreviewProps {
  imageSrc: string;
  imageAlt: string;
  videoSrc?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  priority?: boolean;
}

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

export function HoverVideoPreview({
  imageSrc,
  imageAlt,
  videoSrc,
  className,
  imgClassName,
  loading = 'lazy',
  priority = false,
}: HoverVideoPreviewProps) {
  const { prefersReducedMotion } = useMotionPolicy();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [hasHovered, setHasHovered] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia(FINE_POINTER_QUERY);
    const update = () => setIsFinePointer(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    setHasVideoError(false);
    setIsVideoReady(false);
  }, [videoSrc]);

  const videoEnabled =
    Boolean(videoSrc) &&
    isFinePointer &&
    !prefersReducedMotion &&
    !hasVideoError;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isHovering && videoEnabled) {
      void video.play().catch(() => {
        // Autoplay or transient playback rejection; static image stays visible
      });
    } else {
      video.pause();
    }
  }, [isHovering, hasHovered, videoEnabled]);

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (!videoEnabled || event.pointerType === 'touch') return;
    if (!hasHovered) {
      setHasHovered(true);
    }
    setIsHovering(true);
  };

  const handlePointerLeave = () => {
    setIsHovering(false);
  };

  const handleVideoReady = () => {
    setIsVideoReady(true);
  };

  const handleVideoError = () => {
    setHasVideoError(true);
    setIsHovering(false);
  };

  return (
    <div
      className={cn('relative h-full w-full overflow-hidden', className)}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <img
        src={imageSrc}
        alt={imageAlt}
        loading={priority ? 'eager' : loading}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        className={cn('h-full w-full object-cover', imgClassName)}
      />

      {videoEnabled && hasHovered && videoSrc ? (
        <video
          ref={videoRef}
          src={videoSrc}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onLoadedData={handleVideoReady}
          onPlaying={handleVideoReady}
          onError={handleVideoError}
          className={cn(
            'pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
            isHovering && isVideoReady ? 'opacity-100' : 'opacity-0',
          )}
        />
      ) : null}
    </div>
  );
}
