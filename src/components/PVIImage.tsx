interface PVIImageProps {
  imageId: string;
  alt: string;
  caption?: string;
  className?: string;
}

export function PVIImage({ imageId, alt, caption, className = '' }: PVIImageProps) {
  return (
    <figure className={`my-8 ${className}`}>
      <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-brand-sage to-petal border border-border aspect-[16/10] flex items-center justify-center">
        <div className="text-center p-6">
          <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-brand-green/10 flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-brand-green">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21,15 16,10 5,21" />
            </svg>
          </div>
          <p className="text-sm font-medium text-brand-green">Image from PVI</p>
          <p className="text-xs text-muted-foreground mt-1 font-mono">{imageId}</p>
        </div>
      </div>
      {caption && (
        <figcaption className="mt-2 text-sm text-muted-foreground text-center italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
