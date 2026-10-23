import Image, { type ImageProps } from 'next/image';

type Props = Omit<ImageProps, 'alt'> & {
  alt: string;
};

/** Static assets from /public with next/image defaults. */
export function StaticImage({ alt, priority, ...props }: Props) {
  return (
    <Image
      alt={alt}
      priority={priority}
      sizes={props.sizes ?? '(max-width: 768px) 100vw, 50vw'}
      {...props}
    />
  );
}
