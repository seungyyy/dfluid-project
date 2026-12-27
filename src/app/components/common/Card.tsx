import Image from 'next/image';
import { ComponentProps } from 'react';

import { cn } from '~lib/utils';

function CardRoot({ className, ...props }: ComponentProps<'article'>) {
  return <article className={cn('flex flex-col', className)} {...props} />;
}

function CardImage({
  className,
  src = '',
  alt = '',
  width,
  height,
  ...props
}: ComponentProps<'img'> & {
  className?: string;
  src: string;
  alt?: string;
  width: number;
  height: number;
}) {
  return (
    <div className={cn('relative w-full h-auto', className)}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={cn('object-cover', className)}
        {...props}
      />
    </div>
  );
}

function CardTitle({ className, ...props }: ComponentProps<'h3'>) {
  return <h3 className={cn('font-bold', className)} {...props} />;
}

function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('text-neutral-700', className)} {...props} />;
}

export const Card = Object.assign(CardRoot, {
  Image: CardImage,
  Title: CardTitle,
  Content: CardContent
});
