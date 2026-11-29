/**
 * HYPER FRAMES STUDIO — CENTRALIZED 13-CATEGORY ASSET CATALOG
 * ---------------------------------------------------------------------------
 * Bulk Update Guide:
 * 1. Add new items directly to `RAW_STUDIO_ITEMS` (or spread `createBulkAssets(...)`).
 * 2. Every item specifies its `subCategoryId` matching one of the 13 verified categories.
 *    Item codes (`#CAR-01`, `#BIK-01`, etc.) are auto-numbered sequentially unless `code` is set.
 * 3. Both local paths (`/src/assets/...`), external URLs, and Google Drive links
 *    are supported (`resolveMediaUrl` converts Drive `/file/d/...` links automatically).
 * 4. Add `isBestWork: true` to highlight signature assets in "🔥 Best Works".
 */

export type SectionId =
  | 'pngs-backdrops'
  | 'text-png-packs'
  | 'transitions-vfx-comedy'
  | 'audio-color-grading';

export type MagneticNavId =
  | 'all'
  | 'best-works'
  | SectionId
  | 'editing-suites';

export type SubCategoryId =
  | 'car-png'
  | 'bike-png'
  | 'birthday-bgs'
  | 'overlays'
  | 'happy-birthday-text'
  | 'boss-text'
  | 'brother-text'
  | 'leader-text'
  | 'transitions-005'
  | 'light-effects'
  | 'comedy-effects'
  | 'sound-effects'
  | 'color-grading';

export type MediaKind = 'video' | 'image' | 'audio' | 'template';

export type ArtworkTheme =
  | 'car'
  | 'bike'
  | 'birthday-bg'
  | 'overlay'
  | 'hbd-text'
  | 'boss-text'
  | 'brother-text'
  | 'leader-text'
  | 'transition'
  | 'vfx'
  | 'comedy'
  | 'sfx'
  | 'color';

export type FilmstripLayoutVariant =
  | 'studio-cutout'
  | 'text-pack'
  | 'widescreen-vfx'
  | 'audio-lut';

export interface FilmstripSectionDefinition {
  id: SectionId;
  title: string;
  subtitle: string;
  variant: FilmstripLayoutVariant;
}

export interface SubCategoryDefinition {
  id: SubCategoryId;
  sectionId: SectionId;
  label: string;
  categoryName: string;
  capacity: number;
  codePrefix: string;
  artworkTheme: ArtworkTheme;
  defaultAccent: 'indigo' | 'violet' | 'cyan' | 'rose' | 'amber';
}

export interface RawStudioAsset {
  code?: string;
  subCategoryId: SubCategoryId;
  title: string;
  subtitle?: string;
  mediaKind: MediaKind;
  specs: string;
  thumbnailUrl?: string;
  previewMediaUrl?: string;
  sampleText?: string;
  lutSwatches?: string[];
  accent?: 'indigo' | 'violet' | 'cyan' | 'rose' | 'amber';
  isBestWork?: boolean;
}

export interface StudioItem extends RawStudioAsset {
  code: string;
  sectionId: SectionId;
  categoryName: string;
  subCategoryLabel: string;
  artworkTheme: ArtworkTheme;
  accent: 'indigo' | 'violet' | 'cyan' | 'rose' | 'amber';
  index: number;
}

export interface EditingAppPack {
  id: 'capcut' | 'alight-motion' | 'picsart' | 'vn-video-editor';
  name: string;
  subtitle: string;
}

export const STUDIO_CONFIG = {
  brandName: 'HYPER FRAMES',
  tagline: 'Your Story... Our Frame',
  emblemUrl: '/hyper-logo.png',
  whatsappNumber: '919542573725',
  instagramHandles: [
    {
      handle: '@mr_hyper_x9',
      url: 'https://instagram.com/mr_hyper_x9',
    },
    {
      handle: '@hyper_frames_x9',
      url: 'https://www.instagram.com/hyper_frames_x9?hvrq=dXIzMndtb3BjOHhh',
    },
  ],
  vipBookingUrl:
    "https://wa.me/919542573725?text=Hi%20Hyper%20Frames%2C%20I'm%20interested%20in%20booking%20a%20custom%20edit.%20Can%20you%20share%20your%20turnaround%20time%20and%20pricing%3F",
};

export const FILMSTRIP_SECTIONS: FilmstripSectionDefinition[] = [
  {
    id: 'pngs-backdrops',
    title: 'PNG Cutouts & Backdrops',
    subtitle: 'Isolated 4K car & bike cutouts, birthday stages, and 35mm overlays.',
    variant: 'studio-cutout',
  },
  {
    id: 'text-png-packs',
    title: 'Text PNG Packs',
    subtitle: 'Transparent chrome, gold foil, and bevelled typography packs.',
    variant: 'text-pack',
  },
  {
    id: 'transitions-vfx-comedy',
    title: 'Transitions, VFX & Comedy',
    subtitle: 'Snap 0.05s beat cuts, optical light effects, and comedy reaction clips.',
    variant: 'widescreen-vfx',
  },
  {
    id: 'audio-color-grading',
    title: 'Audio & Color Grading',
    subtitle: '24-bit studio mastering SFX and film-emulation .CUBE color presets.',
    variant: 'audio-lut',
  },
];

export const SUB_CATEGORIES: SubCategoryDefinition[] = [
  // 1. PNG Cutouts & Backdrops
  {
    id: 'car-png',
    sectionId: 'pngs-backdrops',
    label: 'Car PNG (20)',
    categoryName: 'Car PNG',
    capacity: 20,
    codePrefix: '#CAR',
    artworkTheme: 'car',
    defaultAccent: 'amber',
  },
  {
    id: 'bike-png',
    sectionId: 'pngs-backdrops',
    label: 'Bike PNG (20)',
    categoryName: 'Bike PNG',
    capacity: 20,
    codePrefix: '#BIK',
    artworkTheme: 'bike',
    defaultAccent: 'amber',
  },
  {
    id: 'birthday-bgs',
    sectionId: 'pngs-backdrops',
    label: 'Birthday BGs (50)',
    categoryName: 'Birthday BGs',
    capacity: 50,
    codePrefix: '#BKG',
    artworkTheme: 'birthday-bg',
    defaultAccent: 'amber',
  },
  {
    id: 'overlays',
    sectionId: 'pngs-backdrops',
    label: 'Overlays (20)',
    categoryName: 'Overlays',
    capacity: 20,
    codePrefix: '#OVL',
    artworkTheme: 'overlay',
    defaultAccent: 'amber',
  },

  // 2. Text PNG Packs
  {
    id: 'happy-birthday-text',
    sectionId: 'text-png-packs',
    label: 'Happy Birthday Text (50)',
    categoryName: 'Happy Birthday Text',
    capacity: 50,
    codePrefix: '#HBD',
    artworkTheme: 'hbd-text',
    defaultAccent: 'amber',
  },
  {
    id: 'boss-text',
    sectionId: 'text-png-packs',
    label: 'Boss Text (10)',
    categoryName: 'Boss Text',
    capacity: 10,
    codePrefix: '#BOS',
    artworkTheme: 'boss-text',
    defaultAccent: 'amber',
  },
  {
    id: 'brother-text',
    sectionId: 'text-png-packs',
    label: 'Brother Text (10)',
    categoryName: 'Brother Text',
    capacity: 10,
    codePrefix: '#BRO',
    artworkTheme: 'brother-text',
    defaultAccent: 'amber',
  },
  {
    id: 'leader-text',
    sectionId: 'text-png-packs',
    label: 'Leader Text (10)',
    categoryName: 'Leader Text',
    capacity: 10,
    codePrefix: '#LDR',
    artworkTheme: 'leader-text',
    defaultAccent: 'amber',
  },

  // 3. Transitions, VFX & Comedy
  {
    id: 'transitions-005',
    sectionId: 'transitions-vfx-comedy',
    label: '0.05s Transitions (30)',
    categoryName: '0.05s Transitions',
    capacity: 30,
    codePrefix: '#TRN',
    artworkTheme: 'transition',
    defaultAccent: 'amber',
  },
  {
    id: 'light-effects',
    sectionId: 'transitions-vfx-comedy',
    label: 'Light Effects (20)',
    categoryName: 'Light Effects',
    capacity: 20,
    codePrefix: '#LGT',
    artworkTheme: 'vfx',
    defaultAccent: 'amber',
  },
  {
    id: 'comedy-effects',
    sectionId: 'transitions-vfx-comedy',
    label: 'Comedy Effects (100)',
    categoryName: 'Comedy Effects',
    capacity: 100,
    codePrefix: '#CMD',
    artworkTheme: 'comedy',
    defaultAccent: 'rose',
  },

  // 4. Audio & Color Grading
  {
    id: 'sound-effects',
    sectionId: 'audio-color-grading',
    label: 'Sound Effects (200)',
    categoryName: 'Sound Effects',
    capacity: 200,
    codePrefix: '#SFX',
    artworkTheme: 'sfx',
    defaultAccent: 'amber',
  },
  {
    id: 'color-grading',
    sectionId: 'audio-color-grading',
    label: 'Color Grading (30)',
    categoryName: 'Color Grading',
    capacity: 30,
    codePrefix: '#CLR',
    artworkTheme: 'color',
    defaultAccent: 'amber',
  },
];

export const EDITING_APPS: EditingAppPack[] = [
  {
    id: 'capcut',
    name: 'CapCut Pro',
    subtitle: 'Velocity Presets',
  },
  {
    id: 'alight-motion',
    name: 'Alight Motion',
    subtitle: 'XML & Shakes',
  },
  {
    id: 'picsart',
    name: 'Picsart',
    subtitle: 'Cutouts & Gold',
  },
  {
    id: 'vn-video-editor',
    name: 'VN Editor',
    subtitle: 'LUTs & Curves',
  },
];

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

export function buildWhatsAppBundleQuoteUrl(codes: string[]): string {
  const joined = codes.join(', ');
  const message = `Hey Hyper Frames! I'm interested in these items: ${joined}. Can you share details?`;
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppAppQuoteUrl(appName: string): string {
  const message = `Hey Hyper Frames! I'm interested in the ${appName} pack. Can you share details?`;
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatItemCode(prefix: string, indexOneBased: number): string {
  return `${prefix}-${String(indexOneBased).padStart(2, '0')}`;
}

export function createBulkAssets(
  subCategoryId: SubCategoryId,
  titlePrefix: string,
  mediaKind: MediaKind,
  specs: string,
  urls: string[]
): RawStudioAsset[] {
  return urls.map((url, idx) => ({
    subCategoryId,
    title: `${titlePrefix} #${idx + 1}`,
    mediaKind,
    specs,
    thumbnailUrl: resolveMediaUrl(url),
    previewMediaUrl: resolveMediaUrl(url),
  }));
}

const RAW_STUDIO_ITEMS: RawStudioAsset[] = [
  // --- 1. Car PNG (20) [#CAR] ---
  {
    subCategoryId: 'car-png',
    title: 'Obsidian Supercar 4K Cutout',
    subtitle: 'Alpha studio supercar with ground shadow.',
    mediaKind: 'image',
    thumbnailUrl: '/src/assets/images/thumb_car_edits_1795881431756.jpg',
    specs: '4K Alpha PNG · Front 3/4',
    isBestWork: true,
  },
  {
    subCategoryId: 'car-png',
    title: 'JDM Coupe Side-Profile PNG',
    subtitle: 'Clean isolated coupe ready for composites.',
    mediaKind: 'image',
    specs: '3840x2160 · Alpha PNG',
    sampleText: 'JDM COUPE PNG',
    accent: 'amber',
  },
  {
    subCategoryId: 'car-png',
    title: 'Matte SUV Low-Angle Cutout',
    subtitle: 'Dark studio vehicle cutout for posters.',
    mediaKind: 'image',
    specs: '4K Alpha PNG · Studio',
    sampleText: 'SUV LOW ANGLE',
    accent: 'indigo',
  },
  {
    subCategoryId: 'car-png',
    title: 'Taillight Glow Isolated Set',
    subtitle: 'Transparent prism light bars for night shots.',
    mediaKind: 'image',
    specs: '4K Alpha PNG · 10 Layers',
    sampleText: 'TAILLIGHT FX',
    accent: 'rose',
  },

  // --- 2. Bike PNG (20) [#BIK] ---
  {
    subCategoryId: 'bike-png',
    title: 'Carbon Sportbike Studio PNG',
    subtitle: 'Masked cutout with separated rim glow.',
    mediaKind: 'image',
    thumbnailUrl: '/src/assets/images/thumb_bike_edits_1795881432395.jpg',
    specs: '4K Alpha PNG · Side View',
    isBestWork: true,
  },
  {
    subCategoryId: 'bike-png',
    title: 'Superbike Lean-Angle Cutout',
    subtitle: 'Dynamic track lean cutout for posters.',
    mediaKind: 'image',
    specs: '3840x2160 · Alpha PNG',
    sampleText: 'TRACK LEAN PNG',
    accent: 'amber',
  },
  {
    subCategoryId: 'bike-png',
    title: 'Rider Helmet Visor Glow PNG',
    subtitle: 'Clean rider silhouette with warm visor tint.',
    mediaKind: 'image',
    specs: '3000x3000 · Transparent',
    sampleText: 'RIDER VISOR',
    accent: 'violet',
  },

  // --- 3. Birthday BGs (50) [#BKG] ---
  {
    subCategoryId: 'birthday-bgs',
    title: 'Champagne Gold Bokeh Wall',
    subtitle: 'Warm bokeh lights on dark velvet.',
    mediaKind: 'image',
    specs: '4K Ultra HD · Backdrop',
    sampleText: 'GOLD BOKEH',
    accent: 'amber',
    isBestWork: true,
  },
  {
    subCategoryId: 'birthday-bgs',
    title: 'Aurora Prism Celebration Stage',
    subtitle: 'Volumetric stage spotlight built for portraits.',
    mediaKind: 'image',
    specs: '4K Portrait · Backdrop',
    sampleText: 'STAGE BACKDROP',
    accent: 'rose',
  },
  {
    subCategoryId: 'birthday-bgs',
    title: 'Obsidian Spotlight Mist Canvas',
    subtitle: 'Studio floor mist with top-down rim light.',
    mediaKind: 'image',
    specs: '3000x4000 · Poster Ready',
    sampleText: 'SPOTLIGHT MIST',
    accent: 'indigo',
  },

  // --- 4. Overlays (20) [#OVL] ---
  {
    subCategoryId: 'overlays',
    title: '35mm Fine Film Grain Matte',
    subtitle: 'Authentic Kodak texture for Overlay mode.',
    mediaKind: 'video',
    specs: '4K Loop · Overlay Blend',
    sampleText: '35MM KODAK GRAIN',
    accent: 'amber',
    isBestWork: true,
  },
  {
    subCategoryId: 'overlays',
    title: 'Cinema Viewfinder REC Frame',
    subtitle: 'Minimalist camera HUD corners and reticles.',
    mediaKind: 'image',
    specs: '4K Alpha PNG · HUD',
    sampleText: 'REC 24FPS HUD',
    accent: 'rose',
  },
  {
    subCategoryId: 'overlays',
    title: 'Anamorphic 2.39:1 Scope Bars',
    subtitle: 'Cinema aspect mattes with subtle vignette.',
    mediaKind: 'image',
    specs: '4K Transparent PNG',
    sampleText: '2.39:1 SCOPE',
    accent: 'indigo',
  },

  // --- 5. Happy Birthday Text (50) [#HBD] ---
  {
    subCategoryId: 'happy-birthday-text',
    title: '3D Chrome Happy Birthday PNG',
    subtitle: 'Metallic bevelled title with clean alpha.',
    mediaKind: 'image',
    specs: '4K Alpha PNG · Chrome',
    sampleText: 'HAPPY BIRTHDAY',
    accent: 'amber',
    isBestWork: true,
  },
  {
    subCategoryId: 'happy-birthday-text',
    title: 'Gold Foil Brush Birthday Title',
    subtitle: 'Luxury brushed script for poster edits.',
    mediaKind: 'image',
    specs: '4K Alpha PNG · Gold',
    sampleText: 'BORN TO SHINE',
    accent: 'rose',
  },
  {
    subCategoryId: 'happy-birthday-text',
    title: 'Editorial Serif B-Day Stamp',
    subtitle: 'Clean monochrome birthday typography PNG.',
    mediaKind: 'image',
    specs: '3000x2000 · Alpha PNG',
    sampleText: 'ANOTHER YEAR',
    accent: 'indigo',
  },

  // --- 6. Boss Text (10) [#BOS] ---
  {
    subCategoryId: 'boss-text',
    title: 'THE BOSS Bold Chrome PNG',
    subtitle: 'Heavy brushed steel 3D display lettering.',
    mediaKind: 'image',
    specs: '4K Alpha PNG · Steel',
    sampleText: 'THE BOSS',
    accent: 'amber',
    isBestWork: true,
  },
  {
    subCategoryId: 'boss-text',
    title: 'BOSS MODE Condensed Stamp',
    subtitle: 'Sharp condensed impact type with rim glow.',
    mediaKind: 'image',
    specs: '4K Transparent PNG',
    sampleText: 'BOSS MODE',
    accent: 'violet',
  },
  {
    subCategoryId: 'boss-text',
    title: 'OWN THE FRAME Gold Bevel',
    subtitle: 'High-contrast champagne gold title cutout.',
    mediaKind: 'image',
    specs: '4K Alpha PNG · Gold',
    sampleText: 'OWN THE FRAME',
    accent: 'amber',
  },

  // --- 7. Brother Text (10) [#BRO] ---
  {
    subCategoryId: 'brother-text',
    title: 'MY BROTHER Brush Script PNG',
    subtitle: 'Bold textured brush title with gold accent.',
    mediaKind: 'image',
    specs: '4K Alpha PNG · Brush',
    sampleText: 'MY BROTHER',
    accent: 'amber',
  },
  {
    subCategoryId: 'brother-text',
    title: 'BROTHERHOOD 3D Silver Stamp',
    subtitle: 'Metallic typography cutout for duo reels.',
    mediaKind: 'image',
    specs: '4K Alpha PNG · Silver',
    sampleText: 'BROTHERHOOD',
    accent: 'indigo',
  },
  {
    subCategoryId: 'brother-text',
    title: 'DAY ONE BOND Editorial PNG',
    subtitle: 'Minimalist lockup with warm subtle border.',
    mediaKind: 'image',
    specs: '3840x2160 · Alpha PNG',
    sampleText: 'DAY ONE BOND',
    accent: 'rose',
  },

  // --- 8. Leader Text (10) [#LDR] ---
  {
    subCategoryId: 'leader-text',
    title: 'BORN LEADER Gold Crest PNG',
    subtitle: 'Regal serif and metallic crown lettering.',
    mediaKind: 'image',
    specs: '4K Alpha PNG · Gold',
    sampleText: 'BORN LEADER',
    accent: 'amber',
    isBestWork: true,
  },
  {
    subCategoryId: 'leader-text',
    title: 'THE LEADER Bold Title PNG',
    subtitle: 'Commanding display type for tribute reels.',
    mediaKind: 'image',
    specs: '4K Transparent PNG',
    sampleText: 'THE LEADER',
    accent: 'violet',
  },
  {
    subCategoryId: 'leader-text',
    title: 'VISIONARY Metallic Wordmark',
    subtitle: 'Silver and champagne embossed cutout.',
    mediaKind: 'image',
    specs: '4K Alpha PNG · Embossed',
    sampleText: 'VISIONARY',
    accent: 'indigo',
  },

  // --- 9. 0.05s Transitions (30) [#TRN] ---
  {
    subCategoryId: 'transitions-005',
    title: '0.05s Whip Pan Impact Cut',
    subtitle: 'Ultra-fast 3-frame motion blur snap cut.',
    mediaKind: 'video',
    specs: '4K 60fps · 0.05s Cut',
    sampleText: '0.05s WHIP SNAP',
    accent: 'amber',
    isBestWork: true,
  },
  {
    subCategoryId: 'transitions-005',
    title: '0.05s Golden Flash Pop',
    subtitle: 'Micro-frame exposure flash for beat drops.',
    mediaKind: 'video',
    specs: '4K 60fps · Flash Cut',
    sampleText: '0.05s GOLD FLASH',
    accent: 'rose',
  },
  {
    subCategoryId: 'transitions-005',
    title: '0.05s Zoom Glitch Punch',
    subtitle: 'Tight 0.05s optical punch-in with clean warp.',
    mediaKind: 'video',
    specs: '1080p 60fps · Micro Cut',
    sampleText: '0.05s ZOOM PUNCH',
    accent: 'indigo',
  },

  // --- 10. Light Effects (20) [#LGT] ---
  {
    subCategoryId: 'light-effects',
    title: 'Anamorphic Prism Streak Pack',
    subtitle: 'Optical lens refractions for Screen blend.',
    mediaKind: 'video',
    thumbnailUrl: '/src/assets/images/thumb_light_vfx_1795881430844.jpg',
    specs: '4K ProRes / MP4 · Blend',
    isBestWork: true,
  },
  {
    subCategoryId: 'light-effects',
    title: 'Warm 35mm Film Burn Glow',
    subtitle: 'Organic celluloid edge burns for transitions.',
    mediaKind: 'video',
    specs: '4K 60fps · 10 Clips',
    sampleText: '35MM FILM BURN',
    accent: 'amber',
  },
  {
    subCategoryId: 'light-effects',
    title: 'Volumetric Gold Beam Pass',
    subtitle: 'Slow studio light sweep for portrait edits.',
    mediaKind: 'video',
    specs: '4K Loop · Screen Blend',
    sampleText: 'VOLUMETRIC BEAM',
    accent: 'violet',
  },

  // --- 11. Comedy Effects (100) [#CMD] ---
  {
    subCategoryId: 'comedy-effects',
    title: 'Record Scratch & Freeze Pop',
    subtitle: 'Comic zoom-in and green-screen burst.',
    mediaKind: 'video',
    specs: '1080p 60fps · Alpha',
    sampleText: 'RECORD SCRATCH',
    accent: 'amber',
  },
  {
    subCategoryId: 'comedy-effects',
    title: 'Meme Reaction Overlay Pack',
    subtitle: 'Masked punchline pop-ups and shock lines.',
    mediaKind: 'video',
    specs: '4K Alpha · 25 Clips',
    sampleText: 'COMIC BURST',
    accent: 'rose',
  },
  {
    subCategoryId: 'comedy-effects',
    title: 'Cartoon Boing & Sweat FX',
    subtitle: 'Animated 2D comedy stickers and reaction cuts.',
    mediaKind: 'video',
    specs: '1080p · Transparent MOV',
    sampleText: 'COMEDY STICKERS',
    accent: 'violet',
  },

  // --- 12. Sound Effects (200) [#SFX] ---
  {
    subCategoryId: 'sound-effects',
    title: 'Sub-Bass Impact & Cinema Boom',
    subtitle: 'Studio-mastered 24-bit sub thump for drops.',
    mediaKind: 'audio',
    specs: 'WAV 48kHz / 24-bit · 03s',
    sampleText: '42Hz SUB IMPACT',
    accent: 'amber',
    isBestWork: true,
  },
  {
    subCategoryId: 'sound-effects',
    title: 'Anamorphic Whip Whoosh Pack',
    subtitle: 'Stereo air swishes for 0.05s speed ramps.',
    mediaKind: 'audio',
    specs: 'WAV Stereo · 15 Files',
    sampleText: 'STEREO WHOOSH',
    accent: 'indigo',
  },
  {
    subCategoryId: 'sound-effects',
    title: 'Camera Shutter & Tension Riser',
    subtitle: 'Leica shutter snaps and climax swells.',
    mediaKind: 'audio',
    specs: 'WAV 48kHz · 12 Files',
    sampleText: 'SHUTTER FOLEY',
    accent: 'rose',
  },
  {
    subCategoryId: 'sound-effects',
    title: 'Comedy Boing & Glitch Zap',
    subtitle: 'Punchy foley pops and comic stingers.',
    mediaKind: 'audio',
    specs: 'WAV 24-bit · 20 Files',
    sampleText: 'COMIC STINGERS',
    accent: 'violet',
  },

  // --- 13. Color Grading (30) [#CLR] ---
  {
    subCategoryId: 'color-grading',
    title: 'Royal Gold & Velvet Grade',
    subtitle: 'Warm skin tones with rich filmic depth.',
    mediaKind: 'template',
    thumbnailUrl: '/src/assets/images/thumb_color_grading_1795881432615.jpg',
    specs: '3D .CUBE + VN / CapCut',
    lutSwatches: ['#18120B', '#B88A28', '#E5B84B', '#FAF0CA'],
    isBestWork: true,
  },
  {
    subCategoryId: 'color-grading',
    title: 'Obsidian Matte Automotive LUT',
    subtitle: 'Desaturated concrete with crisp metal shine.',
    mediaKind: 'template',
    specs: '.CUBE + Alight XML',
    sampleText: 'OBSIDIAN MATTE',
    lutSwatches: ['#09090D', '#272730', '#C9A246', '#E4E4E7'],
    accent: 'amber',
  },
  {
    subCategoryId: 'color-grading',
    title: 'Tokyo Dusk Teal & Rose LUT',
    subtitle: 'Crushed shadows with subtle filmic highlights.',
    mediaKind: 'template',
    specs: '.CUBE · 16-Bit Grade',
    sampleText: 'TOKYO DUSK',
    lutSwatches: ['#0A1017', '#1E3A5F', '#D9779B', '#F8FAFC'],
    accent: 'rose',
  },
];

const SUB_CATEGORY_MAP = new Map<SubCategoryId, SubCategoryDefinition>(
  SUB_CATEGORIES.map((sc) => [sc.id, sc])
);

const perCategoryCounters = new Map<SubCategoryId, number>();

export const ALL_STUDIO_ITEMS: StudioItem[] = RAW_STUDIO_ITEMS.map((raw) => {
  const meta = SUB_CATEGORY_MAP.get(raw.subCategoryId)!;
  const nextIndex = (perCategoryCounters.get(raw.subCategoryId) ?? 0) + 1;
  perCategoryCounters.set(raw.subCategoryId, nextIndex);

  return {
    ...raw,
    code: raw.code ?? formatItemCode(meta.codePrefix, nextIndex),
    sectionId: meta.sectionId,
    categoryName: meta.categoryName,
    subCategoryLabel: meta.label,
    artworkTheme: meta.artworkTheme,
    accent: raw.accent ?? meta.defaultAccent,
    thumbnailUrl: resolveMediaUrl(raw.thumbnailUrl),
    previewMediaUrl: resolveMediaUrl(raw.previewMediaUrl),
    index: nextIndex,
  };
});

export const BEST_WORKS_ITEMS: StudioItem[] = ALL_STUDIO_ITEMS.filter(
  (item) => item.isBestWork
);
