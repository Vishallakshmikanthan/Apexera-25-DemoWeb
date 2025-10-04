import type { FC, SVGProps } from 'react';

export interface SdgColorMap {
  [key: number]: string;
}

export interface Event {
  title: string;
  subtitle: string;
  type: string;
  icon: FC<SVGProps<SVGSVGElement>>;
  description: string;
  outcome: string;
  sdgs: number[];
  color: string;
}

export interface EventsData {
  day1: Event[];
  day2: Event[];
}

export interface SectionVisibility {
    [key: string]: boolean;
}

export interface Contact {
  name: string;
  role: string;
}
