import Image from 'next/image';
import { cn } from '@/lib/utils';

type BrandLogoSize = 'xs' | 'sm' | 'md' | 'lg';

interface BrandLogoProps {
  size?: BrandLogoSize;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

const LOGO_SIZES: Record<BrandLogoSize, { className: string; pixels: number }> = {
  xs: { className: 'size-7', pixels: 28 },
  sm: { className: 'size-9', pixels: 36 },
  md: { className: 'size-11', pixels: 44 },
  lg: { className: 'size-14', pixels: 56 },
};

export function BrandLogo({
  size = 'sm',
  className,
  imageClassName,
  priority = false,
}: BrandLogoProps) {
  const logoSize = LOGO_SIZES[size];

  return (
    <span
      className={cn(
        'inline-flex shrink-0 overflow-hidden rounded-full bg-white shadow-2xs',
        logoSize.className,
        className,
      )}
    >
      <Image
        src="/khotta-logo.png"
        alt="شعار منصة خطة"
        width={logoSize.pixels}
        height={logoSize.pixels}
        priority={priority}
        className={cn('block size-full object-cover', imageClassName)}
      />
    </span>
  );
}

