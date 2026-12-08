import rogFrame from "../../assets/rog_frame.webp";
import laptopFrame from "../../assets/laptop_frame.webp";

// A screenshot or GIF shown "inside" a device. The frame image has a transparent screen,
// so the content sits underneath it and the bezel and buttons stay on top.
type Screen = { x: number; y: number; w: number; h: number };
export const ROG = { frame: rogFrame, w: 1280, h: 535, screen: { x: 285, y: 60, w: 710, h: 402 } as Screen };
export const LAPTOP = { frame: laptopFrame, w: 633, h: 350, screen: { x: 100, y: 40, w: 409, h: 253 } as Screen };

export function DeviceShot({ device, src, alt, width, height, lazy = true, position = 'center', video = false, poster }: {
  device: typeof ROG;
  src: string;
  alt: string;
  width: number;
  height: number;
  lazy?: boolean;
  position?: string;
  video?: boolean;
  poster?: string;
}) {
  const { frame, w, h, screen } = device;
  const pad = 2; // tuck the content slightly under the bezel so no gap shows at the edges
  const pct = (v: number, total: number) => `${(v / total) * 100}%`;
  return (
    <div
      className="relative w-full rounded-[12px] sm:rounded-[16px] md:rounded-[20px] bg-[#f6f6f6] p-[16px] sm:p-[28px] md:p-[40px] box-border"
    >
      <div className="relative w-full mx-auto max-w-[900px]" style={{ aspectRatio: `${w} / ${h}` }}>
        {video ? (
          <video
            src={src}
            poster={poster}
            aria-label={alt}
            width={width}
            height={height}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute pointer-events-none"
            style={{
              left: pct(screen.x - pad, w),
              top: pct(screen.y - pad, h),
              width: pct(screen.w + pad * 2, w),
              height: pct(screen.h + pad * 2, h),
              objectFit: 'cover',
              objectPosition: position,
            }}
          />
        ) : (
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={lazy ? 'lazy' : undefined}
            decoding="async"
            className="absolute pointer-events-none"
            style={{
              left: pct(screen.x - pad, w),
              top: pct(screen.y - pad, h),
              width: pct(screen.w + pad * 2, w),
              height: pct(screen.h + pad * 2, h),
              objectFit: 'cover',
              objectPosition: position,
            }}
          />
        )}
        <img
          src={frame}
          alt=""
          aria-hidden="true"
          width={w}
          height={h}
          decoding="async"
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
        />
      </div>
    </div>
  );
}
