export type HeroIcon = 'Award' | 'Users' | 'Network' | 'Star';

interface BaseSlide {
  id: number;
  background: string;
  badge: {
    icon?: HeroIcon;
    text: string;
  };
  title: string;
  subtitle?: string;
  description?: string;
  content: string;
  hasDownload: boolean;
}

export interface LaunchSlide extends BaseSlide {
  type: 'launch';
  description: string;
  highlight: string;
  image: string;
  imageAlt: string;
}

export interface PartnerSlide extends BaseSlide {
  type: 'partner';
  logo: {
    image: string;
    imageAlt: string;
    backshape: string;
    backcolor?: string;
  };
}

export interface NetworkSlide extends BaseSlide {
  type: 'network';
  secondaryContent?: string;
  icon?: HeroIcon;
}

export type HeroSlide =
  | LaunchSlide
  | PartnerSlide
  | NetworkSlide;