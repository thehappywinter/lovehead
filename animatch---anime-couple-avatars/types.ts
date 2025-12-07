export enum AvatarStyle {
  STANDARD = 'Standard Anime',
  CHIBI = 'Chibi / Cute',
  RETRO = 'Retro 90s Anime',
  CYBERPUNK = 'Cyberpunk / Sci-Fi',
  DARK = 'Dark / Gothic',
  WATERCOLOR = 'Soft Watercolor',
  PIXEL = 'Pixel Art'
}

export enum CoupleType {
  MF = 'Boy & Girl',
  MM = 'Boy & Boy',
  FF = 'Girl & Girl',
  ANIMAL = 'Pets / Animals'
}

export interface GeneratedImage {
  id: string;
  url: string;
  timestamp: number;
}

export interface GenerationRequest {
  prompt: string;
  style: AvatarStyle;
  coupleType: CoupleType;
}

export interface AvatarState {
  left: string | null;
  right: string | null;
  loading: boolean;
  error: string | null;
}
