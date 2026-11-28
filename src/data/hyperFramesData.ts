/**
 * HYPER FRAMES STUDIO — CENTRALIZED ASSET & CATALOG DATA
 * ---------------------------------------------------------------------------
 * Bulk Update Guide:
 * 1. Find the category you want to update in `CATEGORIES` or add entries to its `items` array.
 * 2. Both local paths (`/assets/...`) and external / Google Drive direct links are supported.
 *    Use `resolveDriveUrl(url)` if pasting a standard Google Drive share link (`/file/d/<ID>/view`),
 *    or pass a direct CDN / `drive.google.com/uc?export=view&id=...` URL.
 * 3. Item codes are auto-numbered sequentially (`#CAR-01`, `#CAR-02`, ... `#CAR-200`) unless
 *    an explicit `code` override is provided.
 * 4. Add `isBestWork: true` to any item you want featured in the "🔥 Best Works" showcase.
 */

export type QuickFilterTag =
  | 'All Vaults'
  | 'Best Works'
  | 'Video Edits'
  | 'PNG Packs'
  | 'Text & Overlays'
  | 'Apps';

export type MediaKind = 'video' | 'image' | 'audio' | 'template' | 'app';

export type ArtworkTheme =
  | 'wedding'
  | 'car'
  | 'bike'
  | 'birthday-bg'
  | 'apps'
  | 'hbd-text'
  | 'vfx'
  | 'mass-text'
  | 'slowmo'
  | 'love-text'
  | 'sfx'
  | 'color'
  | 'overlay';

export interface RawStudioItem {
  /** Optional custom ID; auto-generated from category prefix if omitted */
  code?: string;
  title: string;
  subtitle?: string;
  mediaKind: MediaKind;
  /** Optional local path (`/src/assets/...`) or external / Google Drive URL */
  thumbnailUrl?: string;
  /** Optional playable video/audio URL shown ONLY when user opens Preview */
  previewMediaUrl?: string;
  /** File format / resolution / duration label (e.g., "4K 60fps · MP4") */
  specs: string;
  /** Short typographic tagline rendered inside procedural artwork or preview */
  sampleText?: string;
  /** Accent palette hint for procedural artwork */
  accent?: 'indigo' | 'violet' | 'cyan' | 'rose' | 'amber';
  isBestWork?: boolean;
}

export interface StudioItem extends RawStudioItem {
  code: string;
  categoryId: string;
  categoryName: string;
  artworkTheme: ArtworkTheme;
  index: number;
}

export interface CategoryDefinition {
  id: string;
  name: string;
  shortLabel: string;
  codePrefix: string;
  capacity: number;
  filterGroups: Exclude<QuickFilterTag, 'All Vaults' | 'Best Works'>[];
  bentoSize: 'hero' | 'wide' | 'medium';
  artworkTheme: ArtworkTheme;
  coverImage?: string;
  description: string;
  accent: 'indigo' | 'violet' | 'cyan' | 'rose' | 'amber';
  rawItems: RawStudioItem[];
}

export interface StudioCategory extends Omit<CategoryDefinition, 'rawItems'> {
  items: StudioItem[];
}

export interface EditingAppPack {
  id: string;
  name: string;
  packLabel: string;
  highlights: string;
  badgeCode: string;
  accent: 'indigo' | 'violet' | 'cyan' | 'rose';
}

export const STUDIO_CONFIG = {
  brandName: 'HYPER FRAMES',
  tagline: 'HYPER FRAMES',
  emblemUrl: '/src/assets/images/emblem_hyper_studio_1795881430786.jpg',
  whatsappNumber: '919542573725',
  displayPhone: '9542573725',
  instagramHandles: [
    {
      handle: '@mr_hyper_x9',
      url: 'https://www.instagram.com/mr_hyper_x9',
      role: 'Founder & Lead Editor',
    },
    {
      handle: '@hyper_frames_x9',
      url: 'https://www.instagram.com/hyper_frames_x9?hvrq=dXIzMndtb3BjOHhh',
      role: 'Official Studio Feed',
    },
  ],
  vipBookingUrl:
    'https://wa.me/919542573725?text=Hey%20Hyper%20Frames!%20I%20visited%20your%20website%20and%20want%20to%20book%20a%20paid%20edit.',
};

/**
 * Converts standard Google Drive share links into direct media URLs when needed.
 * Local `/src/assets/...` or direct CDN links are returned untouched.
 */
export function resolveMediaUrl(url?: string): string | undefined {
  if (!url) return undefined;
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveMatch?.[1]) {
    return `https://drive.google.com/uc?export=view&id=${driveMatch[1]}`;
  }
  return url;
}

export function buildWhatsAppItemQuoteUrl(categoryName: string, itemCode: string): string {
  const message = `Hey Hyper Frames! I'm interested in ${categoryName} - ${itemCode}. Can you share details?`;
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppAppQuoteUrl(appName: string): string {
  const message = `Hey Hyper Frames! I'm interested in the ${appName} pack. Can you share details?`;
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatItemCode(prefix: string, indexOneBased: number): string {
  return `${prefix}-${String(indexOneBased).padStart(2, '0')}`;
}

/**
 * Helper to bulk-append items cleanly from a concise array of titles/links.
 * Example usage for adding 100 items in seconds:
 *   ...createBulkItems('4K PNG Cutout', 'image', '4K Transparent PNG', ['/assets/car1.png', ...])
 */
export function createBulkItems(
  titlePrefix: string,
  mediaKind: MediaKind,
  specs: string,
  urls: string[]
): RawStudioItem[] {
  return urls.map((url, idx) => ({
    title: `${titlePrefix} Vol. ${idx + 1}`,
    mediaKind,
    specs,
    thumbnailUrl: resolveMediaUrl(url),
    previewMediaUrl: resolveMediaUrl(url),
  }));
}

const RAW_CATEGORIES: CategoryDefinition[] = [
  {
    id: 'marriage-invitation-videos',
    name: 'Marriage Invitation Videos',
    shortLabel: 'Wedding Invites',
    codePrefix: '#MAR',
    capacity: 200,
    filterGroups: ['Video Edits', 'Text & Overlays'],
    bentoSize: 'hero',
    artworkTheme: 'wedding',
    coverImage: '/src/assets/images/thumb_marriage_invite_1795881430817.jpg',
    description: 'Royal 3D save-the-date reels, traditional palace invites & custom couple typography motion.',
    accent: 'amber',
    rawItems: [
      {
        title: 'Royal Gold Archway Save The Date',
        subtitle: '3D camera pan with gold foil calligraphy & ceremonial bells',
        mediaKind: 'video',
        thumbnailUrl: '/src/assets/images/thumb_marriage_invite_1795881430817.jpg',
        specs: '4K Vertical · 35s Reel',
        accent: 'amber',
        isBestWork: true,
      },
      {
        title: 'Velvet Palace Haldi & Sangeet Teaser',
        subtitle: 'Split-screen floral motion with synced dhol beat cuts',
        mediaKind: 'video',
        thumbnailUrl: '/src/assets/images/thumb_marriage_invite_1795881430817.jpg',
        specs: '1080p 60fps · 28s',
        accent: 'amber',
      },
      {
        title: 'Minimalist Obsidian Couple Monogram',
        subtitle: 'Modern luxury crest reveal with warm bokeh particles',
        mediaKind: 'video',
        specs: '4K 60fps · 20s',
        sampleText: 'SAVE THE DATE',
        accent: 'indigo',
      },
      {
        title: 'South Indian Temple Heritage Invite',
        subtitle: 'Traditional brass lamp lighting transition with custom date card',
        mediaKind: 'video',
        specs: '4K Vertical · 45s',
        sampleText: 'MUHURTHAM INVITE',
        accent: 'amber',
      },
      {
        title: 'Midnight Reception RSVP Motion Card',
        subtitle: 'Clean serif title sequence with venue map card slide',
        mediaKind: 'template',
        specs: '1080x1920 · 24s',
        sampleText: 'THE RECEPTION',
        accent: 'rose',
      },
      {
        title: 'Destination Palace Countdown Reel',
        subtitle: 'Multi-day itinerary reveal for Mehndi, Baraat & Reception',
        mediaKind: 'video',
        specs: '4K 60fps · 40s',
        sampleText: 'THREE DAYS OF CELEBRATION',
        accent: 'amber',
      },
    ],
  },
  {
    id: 'car-edits-pngs',
    name: 'Car Edits & Car PNGs',
    shortLabel: 'Car Edits & PNGs',
    codePrefix: '#CAR',
    capacity: 100,
    filterGroups: ['Video Edits', 'PNG Packs'],
    bentoSize: 'wide',
    artworkTheme: 'car',
    coverImage: '/src/assets/images/thumb_car_edits_1795881431756.jpg',
    description: 'High-octane speed-ramp car reels, bass-synced headlight flashes & 4K isolated car cutouts.',
    accent: 'cyan',
    rawItems: [
      {
        title: 'Obsidian Supercar Night Velocity Cut',
        subtitle: 'Beat-synced speed ramp with wet asphalt reflections & glow trails',
        mediaKind: 'video',
        thumbnailUrl: '/src/assets/images/thumb_car_edits_1795881431756.jpg',
        specs: '4K 60fps · Reel Edit',
        accent: 'cyan',
        isBestWork: true,
      },
      {
        title: 'JDM Coupe 4K Studio Cutout Pack',
        subtitle: 'Clean alpha-channel transparent PNG angles ready for thumbnails',
        mediaKind: 'image',
        thumbnailUrl: '/src/assets/images/thumb_car_edits_1795881431756.jpg',
        specs: '4K Alpha PNG · 12 Angles',
        accent: 'indigo',
      },
      {
        title: 'GT3 Rolling Shot Motion Blur',
        subtitle: 'Dynamic wheel spin blur + camera shake XML preset',
        mediaKind: 'video',
        specs: '1080p 60fps · 15s',
        sampleText: 'ROLLING SPEC',
        accent: 'cyan',
      },
      {
        title: 'Blacked-Out SUV Entry Slow-Mo',
        subtitle: 'Bass-drop door slam transition with cyan rim highlight',
        mediaKind: 'video',
        specs: '4K Vertical · 18s',
        sampleText: 'MIDNIGHT CONVOY',
        accent: 'violet',
      },
      {
        title: 'Taillight Streak Isolated PNG Set',
        subtitle: 'Transparent red & prism light bar overlays for night shots',
        mediaKind: 'image',
        specs: '3840x2160 · PNG Pack',
        sampleText: 'TAILLIGHT FX',
        accent: 'rose',
      },
    ],
  },
  {
    id: 'bike-edits-pngs',
    name: 'Bike Edits & Bike PNGs',
    shortLabel: 'Bike Edits & PNGs',
    codePrefix: '#BIK',
    capacity: 100,
    filterGroups: ['Video Edits', 'PNG Packs'],
    bentoSize: 'medium',
    artworkTheme: 'bike',
    coverImage: '/src/assets/images/thumb_bike_edits_1795881432395.jpg',
    description: 'Superbike exhaust sync reels, lean-angle transitions & crisp carbon-detail PNG cutouts.',
    accent: 'violet',
    rawItems: [
      {
        title: 'Carbon Sportbike Dark Studio Reel',
        subtitle: 'Aggressive rim-lit reveal synced to exhaust rev & bass drop',
        mediaKind: 'video',
        thumbnailUrl: '/src/assets/images/thumb_bike_edits_1795881432395.jpg',
        specs: '4K 60fps · 16s',
        accent: 'violet',
        isBestWork: true,
      },
      {
        title: 'Superbike Side-Profile PNG Cutouts',
        subtitle: 'Razor-sharp masked cutouts with separated shadow layer',
        mediaKind: 'image',
        thumbnailUrl: '/src/assets/images/thumb_bike_edits_1795881432395.jpg',
        specs: '4K Alpha PNG · 10 Bikes',
        accent: 'cyan',
      },
      {
        title: 'Highway Canyon Lean Velocity Cut',
        subtitle: 'Optical flow speed ramp with subtle helmet visor glint',
        mediaKind: 'video',
        specs: '1080p 60fps · 14s',
        sampleText: 'APEX RIDER',
        accent: 'indigo',
      },
      {
        title: 'Streetfighter Wheelie Beat Sync',
        subtitle: 'Hard-cut strobe impact with kinetic speed lines',
        mediaKind: 'video',
        specs: '4K Vertical · 12s',
        sampleText: 'TORQUE CUT',
        accent: 'rose',
      },
    ],
  },
  {
    id: 'birthday-backgrounds',
    name: 'Birthday Backgrounds',
    shortLabel: 'Birthday BGs',
    codePrefix: '#BKG',
    capacity: 100,
    filterGroups: ['PNG Packs', 'Text & Overlays'],
    bentoSize: 'medium',
    artworkTheme: 'birthday-bg',
    description: 'Studio bokeh backdrops, luxury dark gold stages & neon celebration canvases for posters & reels.',
    accent: 'rose',
    rawItems: [
      {
        title: 'Aurora Prism Celebration Stage',
        subtitle: 'Soft multi-tone volumetric backdrop engineered for portrait cutouts',
        mediaKind: 'image',
        specs: '4K Portrait · 9:16',
        sampleText: 'STAGE BACKDROP',
        accent: 'rose',
      },
      {
        title: 'Champagne Gold Bokeh Studio Wall',
        subtitle: 'Warm depth-of-field light orbs on brushed dark velvet',
        mediaKind: 'image',
        specs: '4K Ultra HD · JPG/PNG',
        sampleText: 'GOLD BOKEH',
        accent: 'amber',
      },
      {
        title: 'Indigo Spotlight Smoke Canvas',
        subtitle: 'Atmospheric floor mist with top-down editorial rim light',
        mediaKind: 'image',
        specs: '3000x4000 · Poster Ready',
        sampleText: 'SPOTLIGHT MIST',
        accent: 'indigo',
      },
      {
        title: 'Minimalist Monochrome Paper Texture',
        subtitle: 'Editorial matte grain canvas with subtle corner light leak',
        mediaKind: 'image',
        specs: '4K Portrait · 9:16',
        sampleText: 'EDITORIAL MATTE',
        accent: 'cyan',
      },
    ],
  },
  {
    id: 'trending-editing-apps-tools',
    name: 'Trending Editing Apps & Tools',
    shortLabel: 'Editing Apps & Tools',
    codePrefix: '#APP',
    capacity: 100,
    filterGroups: ['Apps', 'Text & Overlays'],
    bentoSize: 'wide',
    artworkTheme: 'apps',
    description: 'Pro preset bundles, XML shake rigs, custom fonts & workflow utilities for mobile creators.',
    accent: 'indigo',
    rawItems: [
      {
        title: 'Alight Motion Pro Shake & Pan XML Bundle',
        subtitle: '25 calibrated null-object camera rigs with smooth graph curves',
        mediaKind: 'app',
        specs: 'XML + Project · Mobile Ready',
        sampleText: 'AM XML SUITE',
        accent: 'indigo',
        isBestWork: true,
      },
      {
        title: 'CapCut Velocity & Beat-Marker Pack',
        subtitle: 'Drag-and-drop speed curves + flash exposure presets',
        mediaKind: 'app',
        specs: 'Preset Pack · iOS & Android',
        sampleText: 'CAPCUT PRO PACK',
        accent: 'cyan',
      },
      {
        title: 'Picsart Gold Typography & Cutout Kit',
        subtitle: 'Chrome bevel styles, halftone brushes & shadow PNGs',
        mediaKind: 'app',
        specs: 'Asset Kit · 80+ Elements',
        sampleText: 'PICSART STUDIO',
        accent: 'violet',
      },
      {
        title: 'VN Editor Cinematic Film Curve Pack',
        subtitle: 'One-tap .cube LUTs & custom letterbox aspect frames',
        mediaKind: 'app',
        specs: 'VN Project + LUTs',
        sampleText: 'VN CINEMA',
        accent: 'rose',
      },
      {
        title: 'Hyper Creator Font Vault (45+ Display)',
        subtitle: 'Curated bold condensed, brush & luxury serif typefaces',
        mediaKind: 'app',
        specs: 'OTF / TTF Bundle',
        sampleText: 'TYPE VAULT',
        accent: 'indigo',
      },
    ],
  },
  {
    id: 'light-effects-vfx',
    name: 'Light Effects & VFX',
    shortLabel: 'Light & VFX',
    codePrefix: '#LGT',
    capacity: 50,
    filterGroups: ['Video Edits', 'Text & Overlays'],
    bentoSize: 'medium',
    artworkTheme: 'vfx',
    coverImage: '/src/assets/images/thumb_light_vfx_1795881430844.jpg',
    description: 'Anamorphic lens flares, prism light leaks, ember sparks & optical flash transitions.',
    accent: 'cyan',
    rawItems: [
      {
        title: 'Anamorphic Prism Streak Pack',
        subtitle: 'Real optical glass refractions shot on pure black for Screen blend',
        mediaKind: 'video',
        thumbnailUrl: '/src/assets/images/thumb_light_vfx_1795881430844.jpg',
        specs: '4K ProRes / MP4 · Blend Ready',
        accent: 'cyan',
        isBestWork: true,
      },
      {
        title: 'Warm 35mm Film Burn Transition',
        subtitle: 'Organic celluloid edge burns for seamless reel cuts',
        mediaKind: 'video',
        thumbnailUrl: '/src/assets/images/thumb_light_vfx_1795881430844.jpg',
        specs: '4K 60fps · 10 Transitions',
        accent: 'amber',
      },
      {
        title: 'Violet Volumetric Light Sweep',
        subtitle: 'Slow-moving studio beam pass for title reveals',
        mediaKind: 'video',
        specs: '1080p 60fps · Screen Blend',
        sampleText: 'OPTICAL SWEEP',
        accent: 'violet',
      },
      {
        title: 'Floating Ember & Spark Particles',
        subtitle: 'High-contrast atmospheric embers for mass entry edits',
        mediaKind: 'video',
        specs: '4K Loop · Alpha / Black BG',
        sampleText: 'EMBER PARTICLES',
        accent: 'rose',
      },
    ],
  },
  {
    id: 'colour-grading-templates',
    name: 'Colour Grading Templates',
    shortLabel: 'Color Grading',
    codePrefix: '#CLR',
    capacity: 50,
    filterGroups: ['Text & Overlays'],
    bentoSize: 'medium',
    artworkTheme: 'color',
    coverImage: '/src/assets/images/thumb_color_grading_1795881432615.jpg',
    description: 'Teal-and-magenta dusk LUTs, crushed obsidian dark grades & moody portrait colour presets.',
    accent: 'rose',
    rawItems: [
      {
        title: 'Tokyo Dusk Teal & Magenta LUT',
        subtitle: 'Deep crushed shadows with rich cyan & rose-magenta neon separation',
        mediaKind: 'template',
        thumbnailUrl: '/src/assets/images/thumb_color_grading_1795881432615.jpg',
        specs: '.CUBE + VN / CapCut Preset',
        accent: 'rose',
        isBestWork: true,
      },
      {
        title: 'Obsidian Matte Automotive Grade',
        subtitle: 'Desaturated street concrete with crisp specular metallic pop',
        mediaKind: 'template',
        thumbnailUrl: '/src/assets/images/thumb_color_grading_1795881432615.jpg',
        specs: '.CUBE + Alight XML',
        accent: 'cyan',
      },
      {
        title: 'Warm Royal Wedding Film Emulation',
        subtitle: 'Soft golden skin tones with gentle highlight roll-off',
        mediaKind: 'template',
        specs: '3D LUT · 16-Bit',
        sampleText: 'KODAK GOLD GRADE',
        accent: 'amber',
      },
      {
        title: 'Monochrome Silver Halide Contrast',
        subtitle: 'Punchy black-and-white editorial tone curve with fine grain',
        mediaKind: 'template',
        specs: '.CUBE + Lightroom DNG',
        sampleText: 'SILVER NOIR',
        accent: 'indigo',
      },
    ],
  },
  {
    id: 'happy-birthday-text-edits',
    name: 'Happy Birthday Text Edits',
    shortLabel: 'Birthday Text',
    codePrefix: '#HBD',
    capacity: 50,
    filterGroups: ['Text & Overlays'],
    bentoSize: 'medium',
    artworkTheme: 'hbd-text',
    description: 'Kinetic birthday typography reels, 3D chrome name reveals & celebratory lyric templates.',
    accent: 'amber',
    rawItems: [
      {
        title: 'Chrome 3D "Happy Birthday" Title Reveal',
        subtitle: 'Smooth metallic bevel sweep with customizable friend name layer',
        mediaKind: 'video',
        specs: '4K Vertical · Editable Text',
        sampleText: 'HAPPY BIRTHDAY',
        accent: 'amber',
      },
      {
        title: 'Minimal Editorial Birthday Card Motion',
        subtitle: 'Clean serif date stamp with subtle typewriter wishes',
        mediaKind: 'template',
        specs: '1080x1920 · 15s',
        sampleText: 'ANOTHER YEAR WISER',
        accent: 'rose',
      },
      {
        title: 'Neon Prism Birthday Pop Beat-Sync',
        subtitle: 'High-energy kinetic bounce synced to upbeat drop',
        mediaKind: 'video',
        specs: '1080p 60fps · 18s',
        sampleText: 'LEVEL UP DAY',
        accent: 'cyan',
      },
      {
        title: 'Gold Foil Monogram Birthday Poster',
        subtitle: 'Transparent PNG typography pack for custom photo edits',
        mediaKind: 'image',
        specs: '4K Alpha PNG · 15 Styles',
        sampleText: 'BORN TO SHINE',
        accent: 'amber',
      },
    ],
  },
  {
    id: 'mass-text-edits',
    name: 'Mass Text Edits',
    shortLabel: 'Mass Text Edits',
    codePrefix: '#MAS',
    capacity: 50,
    filterGroups: ['Text & Overlays', 'Video Edits'],
    bentoSize: 'medium',
    artworkTheme: 'mass-text',
    description: 'High-impact attitude dialogue reels, heavy bass typography slams & bold hero entry titles.',
    accent: 'indigo',
    rawItems: [
      {
        title: 'Heavy Impact Attitude Dialogue Slam',
        subtitle: 'Camera-shake kinetic type synced to punchy bass hits',
        mediaKind: 'video',
        specs: '4K 60fps · 15s Reel',
        sampleText: 'NO MERCY. ALL FOCUS.',
        accent: 'indigo',
        isBestWork: true,
      },
      {
        title: 'Cinema Trailer Bold Title Stomp',
        subtitle: 'Condensed all-caps kinetic reveal with lens blur wipe',
        mediaKind: 'video',
        specs: '1080p 60fps · 12s',
        sampleText: 'SILENCE THE NOISE',
        accent: 'cyan',
      },
      {
        title: 'Mass Entry Dialogue XML Pack',
        subtitle: '12 customizable Alight Motion mass typography templates',
        mediaKind: 'template',
        specs: 'XML + Font Links',
        sampleText: 'MAIN CHARACTER',
        accent: 'violet',
      },
      {
        title: 'Glitch Distortion Power One-Liner',
        subtitle: 'RGB chromatic split impact for villain / hero reels',
        mediaKind: 'video',
        specs: '4K Vertical · 10s',
        sampleText: 'BUILT DIFFERENT',
        accent: 'rose',
      },
    ],
  },
  {
    id: 'slow-mo-reel-edits',
    name: 'Slow-Mo Reel Edits',
    shortLabel: 'Slow-Mo Reels',
    codePrefix: '#SLW',
    capacity: 50,
    filterGroups: ['Video Edits'],
    bentoSize: 'medium',
    artworkTheme: 'slowmo',
    description: 'Ultra-smooth 60fps optical-flow slow motion reels, velocity curves & dramatic walk cuts.',
    accent: 'cyan',
    rawItems: [
      {
        title: 'Butter-Smooth 120fps Velocity Walk',
        subtitle: 'Optical-flow frame interpolation with subtle motion blur ramp',
        mediaKind: 'video',
        specs: '4K 60fps · 16s',
        sampleText: '0.25x VELOCITY',
        accent: 'cyan',
      },
      {
        title: 'Rain Drop Slow-Mo Portrait Transition',
        subtitle: 'Dreamy speed dip on beat drop with soft bloom glow',
        mediaKind: 'video',
        specs: '1080p 60fps · 14s',
        sampleText: 'TIME FREEZE',
        accent: 'indigo',
      },
      {
        title: 'Twin-Ramp Whip Pan Slow Motion',
        subtitle: 'Fast whip entry locking into ultra-slow cinematic frame',
        mediaKind: 'video',
        specs: '4K Vertical · 12s',
        sampleText: 'WHIP TO SLOW',
        accent: 'violet',
      },
      {
        title: 'Night Street Slow-Mo Rim Light Cut',
        subtitle: 'Moody handheld slow motion with subtle film halation',
        mediaKind: 'video',
        specs: '4K 60fps · 18s',
        sampleText: 'AFTER HOURS',
        accent: 'rose',
      },
    ],
  },
  {
    id: 'sad-love-text-edits',
    name: 'Sad / Love Text Edits',
    shortLabel: 'Sad & Love Text',
    codePrefix: '#LOV',
    capacity: 50,
    filterGroups: ['Text & Overlays', 'Video Edits'],
    bentoSize: 'medium',
    artworkTheme: 'love-text',
    description: 'Poetic lyric reels, melancholic midnight captions, soft fade typography & romantic story cuts.',
    accent: 'rose',
    rawItems: [
      {
        title: 'Midnight Rain Poetic Lyric Fade',
        subtitle: 'Soft Gaussian blur-in serif lyrics over moody night grain',
        mediaKind: 'video',
        specs: '1080p 60fps · 20s',
        sampleText: 'SOME MEMORIES NEVER FADE',
        accent: 'rose',
      },
      {
        title: 'Romantic Golden Hour Aesthetic Lines',
        subtitle: 'Warm handwritten script overlay with gentle heartbeat pulse',
        mediaKind: 'video',
        specs: '4K Vertical · 18s',
        sampleText: 'ALWAYS YOURS',
        accent: 'amber',
      },
      {
        title: 'Broken Silence Minimalist Story Edit',
        subtitle: 'Clean spaced sans-serif captions synced to lo-fi piano',
        mediaKind: 'template',
        specs: '1080x1920 · Template',
        sampleText: 'LEFT UNSAID',
        accent: 'violet',
      },
      {
        title: 'Velvet Duet Love Quote Reel',
        subtitle: 'Split-frame typography with smooth cross-dissolve cadence',
        mediaKind: 'video',
        specs: '4K Vertical · 22s',
        sampleText: 'TWO SOULS, ONE FRAME',
        accent: 'rose',
      },
    ],
  },
  {
    id: 'sound-effects-sfx',
    name: 'Sound Effects (SFX)',
    shortLabel: 'Sound Effects',
    codePrefix: '#SFX',
    capacity: 50,
    filterGroups: ['Text & Overlays'],
    bentoSize: 'wide',
    artworkTheme: 'sfx',
    description: 'Cinema whooshes, deep sub-bass risers, camera shutter clicks, riser sweeps & punchy impacts.',
    accent: 'violet',
    rawItems: [
      {
        title: 'Sub-Bass Impact & Cinematic Boom',
        subtitle: 'Studio-mastered 24-bit low-end thump for beat drops & title slams',
        mediaKind: 'audio',
        specs: 'WAV 48kHz / 24-bit · 03s',
        sampleText: '42Hz SUB IMPACT',
        accent: 'violet',
        isBestWork: true,
      },
      {
        title: 'Anamorphic Whip Whoosh Pack',
        subtitle: 'Clean stereo-panned air swishes for fast speed-ramp cuts',
        mediaKind: 'audio',
        specs: 'WAV Stereo · 15 Files',
        sampleText: 'STEREO WHOOSH',
        accent: 'cyan',
      },
      {
        title: 'Mechanical Camera Shutter & Reel Click',
        subtitle: 'Crisp Leica shutter snaps and film advance foley',
        mediaKind: 'audio',
        specs: 'WAV 48kHz · 12 Files',
        sampleText: 'SHUTTER FOLEY',
        accent: 'indigo',
      },
      {
        title: 'Tension Riser & Reverse Cymbal Swell',
        subtitle: '4-bar build-up sweeps engineered for reel climax transitions',
        mediaKind: 'audio',
        specs: 'WAV 24-bit · 04s',
        sampleText: 'TENSION RISER',
        accent: 'rose',
      },
    ],
  },
  {
    id: 'overlays',
    name: 'Overlays',
    shortLabel: 'Overlays',
    codePrefix: '#OVL',
    capacity: 20,
    filterGroups: ['PNG Packs', 'Text & Overlays'],
    bentoSize: 'wide',
    artworkTheme: 'overlay',
    description: '35mm film grain, VHS scanlines, viewfinder HUD frames, dust motes & cinema letterbox mattes.',
    accent: 'indigo',
    rawItems: [
      {
        title: '35mm Fine Film Grain & Dust Matte',
        subtitle: 'Authentic Kodak 250D texture loop for Overlay blend mode',
        mediaKind: 'video',
        specs: '4K Loop · Overlay Blend',
        sampleText: '35MM KODAK GRAIN',
        accent: 'indigo',
      },
      {
        title: 'Cinema Viewfinder REC Frame PNG',
        subtitle: 'Crisp minimalist camera HUD corners with focus reticles',
        mediaKind: 'image',
        specs: '4K Alpha PNG · 9:16 & 16:9',
        sampleText: 'REC 24FPS HUD',
        accent: 'cyan',
      },
      {
        title: 'Anamorphic 2.39:1 Letterbox Bars',
        subtitle: 'True cinema aspect mattes with subtle edge vignette',
        mediaKind: 'image',
        specs: '4K Transparent PNG',
        sampleText: '2.39:1 SCOPE',
        accent: 'violet',
      },
      {
        title: 'Analog VHS Scanline & Halation Sheet',
        subtitle: 'Subtle retro CRT scanlines without muddy compression',
        mediaKind: 'video',
        specs: '1080p 60fps · 10s Loop',
        sampleText: 'ANALOG SCAN',
        accent: 'rose',
      },
    ],
  },
];

export const CATEGORIES: StudioCategory[] = RAW_CATEGORIES.map((category) => {
  const { rawItems, ...meta } = category;
  const items: StudioItem[] = rawItems.map((raw, idx) => ({
    ...raw,
    code: raw.code ?? formatItemCode(category.codePrefix, idx + 1),
    categoryId: category.id,
    categoryName: category.name,
    artworkTheme: category.artworkTheme,
    accent: raw.accent ?? category.accent,
    thumbnailUrl: resolveMediaUrl(raw.thumbnailUrl),
    previewMediaUrl: resolveMediaUrl(raw.previewMediaUrl),
    index: idx + 1,
  }));

  return {
    ...meta,
    items,
  };
});

export const BEST_WORKS_ITEMS: StudioItem[] = CATEGORIES.flatMap((cat) =>
  cat.items.filter((item) => item.isBestWork)
);

export const ALL_STUDIO_ITEMS: StudioItem[] = CATEGORIES.flatMap((cat) => cat.items);

export const EDITING_APPS: EditingAppPack[] = [
  {
    id: 'capcut',
    name: 'CapCut',
    packLabel: 'CapCut Pro & Presets',
    highlights: 'Velocity Curves · Beat Syncs · Smooth Transitions',
    badgeCode: 'APP-01',
    accent: 'cyan',
  },
  {
    id: 'alight-motion',
    name: 'Alight Motion',
    packLabel: 'XML & Shake Packs',
    highlights: 'Null Camera Rigs · Text Slams · Graph Curves',
    badgeCode: 'APP-02',
    accent: 'indigo',
  },
  {
    id: 'picsart',
    name: 'Picsart',
    packLabel: 'Gold & Editing Assets',
    highlights: 'Chrome Fonts · Cutout PNGs · Light Brushes',
    badgeCode: 'APP-03',
    accent: 'rose',
  },
  {
    id: 'vn-video-editor',
    name: 'VN Video Editor',
    packLabel: 'LUTs & Templates',
    highlights: '3D .CUBE Grades · Film Mattes · Reel Projects',
    badgeCode: 'APP-04',
    accent: 'violet',
  },
];

export const QUICK_FILTER_PILLS: Exclude<QuickFilterTag, 'All Vaults' | 'Best Works'>[] = [
  'Video Edits',
  'PNG Packs',
  'Text & Overlays',
  'Apps',
];
