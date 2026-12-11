export type PhotoSubject =
  | 'Nature & Landscapes'
  | 'Botanical'
  | 'Architecture'
  | 'Still Life'
  | 'Portraits'
  | 'Abstract & Creative';

export type FilterSubject = 'All' | PhotoSubject;

export interface GalleryPhoto {
  id: string;
  title: string;
  subject: PhotoSubject;
  /** CSS aspect-ratio value matching the original photograph (e.g. "3 / 2", "4 / 5", "1 / 1"). */
  aspectRatio: string;
  orientation: 'Landscape' | 'Portrait' | 'Square';
  /** Short editorial caption or course study context. */
  studyNote: string;
  /**
   * Path to the student's edited high-resolution photograph (e.g. "/photos/photo-01.jpg").
   * Leave empty ("") to display the clearly labeled original-work placeholder plate.
   */
  src: string;
  alt: string;
  /** Subtle warm neutral paper tone used by the placeholder frame. */
  surfaceTone: string;
}

export interface PhotographerProfile {
  name: string;
  discipline: string;
  location: string;
  /**
   * Path to the photographer's own portrait (e.g. "/photos/portrait.jpg").
   * Leave empty ("") to display the clearly labeled portrait placeholder.
   */
  portraitSrc: string;
  portraitAlt: string;
  portraitAspectRatio: string;
  shortBio: string;
  photographyInterests: string;
  artisticApproach: string;
  closingNote: string;
  contactEmail: string;
}

export interface HeroIntro {
  headline: string;
  subtitle: string;
  /**
   * Path to the student's featured cover photograph (e.g. "/photos/hero-flower.jpg").
   * Leave empty ("") to display the soft botanical floral placeholder banner.
   */
  coverSrc: string;
  coverAlt: string;
}

export const HERO_INTRO: HeroIntro = {
  headline: 'Capturing life’s sweet moments',
  subtitle: 'Light, nature, and quiet moments through a photographic lens.',
  coverSrc: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_11.53.25_e9c45831.jpeg',
  coverAlt: 'Original sunset seascape photograph showing golden light over gentle ocean waves and a silhouette along the shoreline',
};

export const PHOTOGRAPHER_PROFILE: PhotographerProfile = {
  name: 'Carol Hardt',
  discipline: 'Digital Photography Portfolio',
  location: 'San Mateo, California',
  portraitSrc: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_13.56.50_c839dfe3.jpeg',
  portraitAlt: 'Portrait of Carol Hardt by the Golden Gate Bridge and San Francisco Bay',
  portraitAspectRatio: '3 / 4',
  shortBio:
    "Hi, I'm Carol. I am a photography student at the College of San Mateo, where I am developing my skills and exploring different approaches to digital photography. I enjoy capturing portraits, nature, and everyday moments while experimenting with natural light, composition, and editing. Through photography, I have learned to see ordinary surroundings from different perspectives and express creativity through visual storytelling. I am currently based in San Mateo, California.",
  photographyInterests: '',
  artisticApproach: '',
  closingNote: 'Thank you for visiting!',
  contactEmail: '[email@example.com]',
};

export const PHOTO_SUBJECTS: FilterSubject[] = [
  'All',
  'Nature & Landscapes',
  'Botanical',
  'Architecture',
  'Still Life',
  'Portraits',
  'Abstract & Creative',
];

/**
 * Easy gallery maintenance:
 * 1. Place your edited high-resolution photos inside /public/photos/
 * 2. Add the file path to `src` (e.g. "/photos/landscape-01.jpg")
 * 3. Update `title`, `subject`, `aspectRatio`, and `alt` to match each original photograph.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'plate-01',
    title: '',
    subject: 'Nature & Landscapes',
    aspectRatio: '3024 / 4032',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/IMG_8128_a5bfb873.PNG',
    alt: 'Still lake reflecting pastel peach and slate twilight clouds, lakeside trees, and a boathouse at dusk',
    surfaceTone: '#EBE6DC',
  },
  {
    id: 'plate-02',
    title: '',
    subject: 'Botanical',
    aspectRatio: '1200 / 1600',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/676a9f3f-5b20-4853-ba1a-8f12cbcca715_4be47a2e.PNG',
    alt: 'Bright pink rhododendron blossoms blooming above a white wooden picket fence under a blue sky',
    surfaceTone: '#EAE6DD',
  },
  {
    id: 'plate-03',
    title: '',
    subject: 'Nature & Landscapes',
    aspectRatio: '3024 / 4032',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/IMG_8130_b37725b8.PNG',
    alt: 'Backlit trees framing a calm park pond with ducks gliding across sunlit ripples',
    surfaceTone: '#ECE7DE',
  },
  {
    id: 'plate-04',
    title: '',
    subject: 'Portraits',
    aspectRatio: '683 / 911',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M11_A01_06_996e3178.jpg',
    alt: 'Small tan dog caught mid-stride running toward the camera in a plant-lined courtyard',
    surfaceTone: '#EAE6DD',
  },
  {
    id: 'plate-05',
    title: '',
    subject: 'Still Life',
    aspectRatio: '3024 / 3566',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/IMG_5640_a9b12029.PNG',
    alt: 'Course workbook and pen on a sunlit wooden desk overlooking green hills and campus buildings through a window',
    surfaceTone: '#E8E5DF',
  },
  {
    id: 'plate-06',
    title: '',
    subject: 'Portraits',
    aspectRatio: '683 / 911',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M11_A01_02_9a7d9515.jpg',
    alt: 'Close-up indoor portrait of a curly cream dog resting on a patterned rug in soft daylight',
    surfaceTone: '#ECE7DE',
  },
  {
    id: 'plate-07',
    title: '',
    subject: 'Architecture',
    aspectRatio: '3024 / 3624',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/IMG_7954_9791a738.PNG',
    alt: 'Night photograph of curved railway tracks beside a warm-lit red wooden station under a glowing full moon and forest silhouette',
    surfaceTone: '#F2EFE8',
  },
  {
    id: 'plate-08',
    title: '',
    subject: 'Nature & Landscapes',
    aspectRatio: '662 / 883',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M04_04_AnselAdams_32b35b99.jpg',
    alt: 'Expansive green lawn leading to a stone fountain and tall palm trees under a bright blue sky',
    surfaceTone: '#E8E5DF',
  },
  {
    id: 'plate-09',
    title: '',
    subject: 'Architecture',
    aspectRatio: '497 / 883',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M04_02_StephenShore_d09e00de.jpg',
    alt: 'Wooden waterwheel splashing sparkling water droplets over a turquoise channel in bright sunlight',
    surfaceTone: '#E8E4DC',
  },
  {
    id: 'plate-10',
    title: '',
    subject: 'Still Life',
    aspectRatio: '1290 / 1691',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M02_A06_60fea915.jpg',
    alt: 'Editorial still life at a wooden café window table featuring toast, a black coffee cup, and a book',
    surfaceTone: '#EFEBE3',
  },
  {
    id: 'plate-11',
    title: '',
    subject: 'Portraits',
    aspectRatio: '683 / 911',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M11_A01_03_90dd3bc5.jpg',
    alt: 'Golden curly-coated dog seated along a bayside path at dusk with blurred trees behind',
    surfaceTone: '#EFECE6',
  },
  {
    id: 'plate-12',
    title: '',
    subject: 'Still Life',
    aspectRatio: '3024 / 3024',
    orientation: 'Square',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M02_A03_2d87122a.jpg',
    alt: 'Square still life photograph of a dark coffee cup casting a sharp diagonal shadow across stone in sunlight',
    surfaceTone: '#EAE7E0',
  },
  {
    id: 'plate-13',
    title: '',
    subject: 'Portraits',
    aspectRatio: '683 / 911',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M13_05.jpg_9db80048.jpg',
    alt: 'Woman seated at a table holding a red mug while looking out a large window toward an autumn lake',
    surfaceTone: '#EFEBE3',
  },
  {
    id: 'plate-14',
    title: '',
    subject: 'Portraits',
    aspectRatio: '1200 / 1600',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M06_04.jpg_cf75cb6a.jpg',
    alt: 'Portrait of a vibrant green and yellow parrot perched on a branch against a warm olive backdrop',
    surfaceTone: '#EAE7E0',
  },
  {
    id: 'plate-15',
    title: '',
    subject: 'Nature & Landscapes',
    aspectRatio: '1290 / 1707',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M02_A01_d3be5e76.jpg',
    alt: 'Black-and-white wide-angle photograph of tall redwood trees and a fallen trunk over forest ferns',
    surfaceTone: '#E5E1D9',
  },
  {
    id: 'plate-16',
    title: '',
    subject: 'Portraits',
    aspectRatio: '683 / 911',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M11_A01_01_2a9ed4ff.jpg',
    alt: 'Fluffy dog standing in bright yellow fallen ginkgo leaves beneath autumn tree branches',
    surfaceTone: '#F2EFE8',
  },
  {
    id: 'plate-17',
    title: '',
    subject: 'Portraits',
    aspectRatio: '3024 / 4032',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M13_02.jpg_fe926266.JPG',
    alt: 'Natural light portrait of a woman seated beside a window with greenery outside',
    surfaceTone: '#EFECE6',
  },
  {
    id: 'plate-18',
    title: '',
    subject: 'Abstract & Creative',
    aspectRatio: '2256 / 2976',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M06_06.jpg_8da287c8.jpg',
    alt: 'Rows of colorful cut-paper papel picado banners backlit against a warm evening sky',
    surfaceTone: '#E5E1D9',
  },
  {
    id: 'plate-19',
    title: '',
    subject: 'Botanical',
    aspectRatio: '3024 / 3852',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M06_01.jpg_6e5749f8.jpg',
    alt: 'Vibrant red maple tree in full autumn foliage standing against a clear blue sky',
    surfaceTone: '#F2EFE8',
  },
  {
    id: 'plate-20',
    title: '',
    subject: 'Portraits',
    aspectRatio: '3024 / 4032',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtF_M03_07_d7bc321d.jpg',
    alt: 'Low-key portrait of a green and orange-crowned conure parrot perched atop a brass cage',
    surfaceTone: '#E8E3DA',
  },
  {
    id: 'plate-21',
    title: '',
    subject: 'Portraits',
    aspectRatio: '2496 / 3324',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M06_05.jpg_d05127dd.jpg',
    alt: 'Silhouette of a person standing on textured beach sand facing the glowing sunset over the ocean',
    surfaceTone: '#E6E2DA',
  },
  {
    id: 'plate-22',
    title: '',
    subject: 'Portraits',
    aspectRatio: '3024 / 4032',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtF_M03_05_1fee361b.jpeg',
    alt: 'High-key portrait of a green and orange-crowned conure parrot perched atop a brass cage',
    surfaceTone: '#EFECE6',
  },
  {
    id: 'plate-23',
    title: '',
    subject: 'Portraits',
    aspectRatio: '3024 / 4032',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M13_04.jpg_253bceef.JPG',
    alt: 'Direct portrait of a woman in black against a textured white brick wall in soft even lighting',
    surfaceTone: '#E8E4DC',
  },
  {
    id: 'plate-24',
    title: '',
    subject: 'Portraits',
    aspectRatio: '497 / 883',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M04_01_ElliotErwitt_56984d69.jpg',
    alt: 'Outdoor action portrait capturing a man mid-jump above green grass with his shadow below',
    surfaceTone: '#EBE6DC',
  },
  {
    id: 'plate-25',
    title: '',
    subject: 'Nature & Landscapes',
    aspectRatio: '1290 / 1698',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M02_A05_c898a249.jpg',
    alt: 'Black-and-white coastal photograph of tall silhouetted palm trees and a lifeguard tower on the beach',
    surfaceTone: '#EFECE6',
  },
  {
    id: 'plate-26',
    title: '',
    subject: 'Portraits',
    aspectRatio: '910 / 515',
    orientation: 'Landscape',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M13_06.jpg_80e2ce17.png',
    alt: 'Portrait of a woman seated smiling against a vibrant wall of oversized pink, white, yellow, and crimson flowers',
    surfaceTone: '#EDE7E0',
  },
  {
    id: 'plate-27',
    title: '',
    subject: 'Portraits',
    aspectRatio: '1279 / 1684',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M02_A04_1c7427e2.jpg',
    alt: 'Soft black-and-white close-up portrait of a small parrot perched on draped fabric',
    surfaceTone: '#F0ECE4',
  },
  {
    id: 'plate-28',
    title: '',
    subject: 'Botanical',
    aspectRatio: '425 / 567',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M06_02.jpg_b0af4001.jpg',
    alt: 'Close-up of a lavender-pink tulip illuminated from behind by bright sunlight in a garden',
    surfaceTone: '#F0ECE4',
  },
  {
    id: 'plate-29',
    title: '',
    subject: 'Portraits',
    aspectRatio: '4032 / 3024',
    orientation: 'Landscape',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M13_03.jpg_2649e369.JPG',
    alt: 'Candid portrait of friends and family laughing together around a rustic garden table under green vines',
    surfaceTone: '#EBE6DC',
  },
  {
    id: 'plate-30',
    title: '',
    subject: 'Botanical',
    aspectRatio: '662 / 695',
    orientation: 'Square',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M04_03_AnselAdams_5a605b92.jpg',
    alt: 'Close-up of bright pink oleander flowers in warm sunlight with soft bokeh foliage',
    surfaceTone: '#EAE6DD',
  },
  {
    id: 'plate-31',
    title: '',
    subject: 'Portraits',
    aspectRatio: '2560 / 1920',
    orientation: 'Landscape',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M13_01.jpg_676677a4.JPG',
    alt: 'Environmental portrait of a woman holding a mug at her dual-monitor workspace surrounded by houseplants',
    surfaceTone: '#EFECE6',
  },
  {
    id: 'plate-32',
    title: '',
    subject: 'Portraits',
    aspectRatio: '1290 / 1691',
    orientation: 'Portrait',
    studyNote: '',
    src: '/assets/aistudio/HardtC_M02_A02_73f6aa59.jpg',
    alt: 'Black-and-white portrait of a smiling couple with ocean waves and coastal cliff in the background',
    surfaceTone: '#E6E2DA',
  },
];
