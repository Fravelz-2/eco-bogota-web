import type { SVGProps } from 'react';
import { ICONS, type IconName } from './icons';

type Props = SVGProps<SVGSVGElement> & {
  name: IconName;
};

export function Icon({ name, className, ...props }: Props) {
  const Component = ICONS[name];
  return <Component className={className} aria-hidden {...props} />;
}

export type { IconName };
