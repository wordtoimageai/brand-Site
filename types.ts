export interface BrandProfile {
  name: string;
  tagline: string;
  colors: string[];
  vibe: string;
  targetAudience: string;
  keyFeatures: string[];
  description: string;
}

export enum AdFormat {
  INSTAGRAM_POST = "1:1",
  INSTAGRAM_STORY = "9:16",
  FACEBOOK_AD = "1.91:1",
  LINKEDIN_BANNER = "4:1",
  TWITTER_POST = "16:9",
  PINTEREST_PIN = "2:3",
  TUMBLR_POST = "5:4",
  WEBSITE_MOCKUP = "4:3",
  WEBSITE_MOCKUP_MOBILE = "3:4",
  WEBSITE_SCREENSHOT = "16:10",
  BRANDING_KIT = "1:1",
  STARTUP_COVER = "16:9",
  CUSTOM = "custom"
}

export interface GeneratedAsset {
  id: string;
  imageUrl: string;
  format: AdFormat;
  timestamp: number;
  prompt: string;
  type: 'ad' | 'mockup' | 'screenshot' | 'mobile_mockup' | 'social' | 'branding';
}

export type Language = 'en' | 'bn' | 'es' | 'fr' | 'de';