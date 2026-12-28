import Image from 'next/image';
import { ComponentProps } from 'react';

import { cn } from 'src/utils/utils';

function CardRoot({ className, ...props }: ComponentProps<'article'>) {
  return <article className={cn('flex flex-col', className)} {...props} />;
}

function CardImage({
  className,
  src = '',
  alt = '',
  width,
  height,
  fill,
  quality,
  ...props
}: ComponentProps<'img'> & {
  className?: string;
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  quality?: number | `${number}` | undefined;
}) {
  return (
    <div className={cn('relative', className)}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        fill={fill}
        className={cn('object-cover', className)}
        quality={quality}
        {...props}
      />
    </div>
  );
}

function CardTitle({ className, ...props }: ComponentProps<'h3'>) {
  return <h3 className={cn('font-bold', className)} {...props} />;
}

function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn(className)} {...props} />;
}

export const Card = Object.assign(CardRoot, {
  Image: CardImage,
  Title: CardTitle,
  Content: CardContent
});
