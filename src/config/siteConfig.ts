export type PhotoCategory = 'Romance' | 'Hobbies' | 'Moments';

export type GroupCategory =
  | 'Featured'
  | 'Trending'
  | 'College'
  | 'Social'
  | 'Online Earnings'
  | 'Finance'
  | 'Poetry';

export interface GalleryPhoto {
  id: string;
  imageUrl: string;
  title: string;
  caption: string;
  category: PhotoCategory;
  dateLabel: string;
  likes: number;
  likedByMe?: boolean;
}

export interface WhatsAppGroup {
  id: string;
  name: string;
  category: GroupCategory;
  url: string;
  imageUrl: string;
  description: string;
  regionLabel: string;
  membersLabel: string;
}

export interface HobbyItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  moodNote: string;
}

export interface RomanticTrait {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GuestNote {
  id: string;
  name: string;
  message: string;
  dateLabel: string;
  isUserAdded?: boolean;
}

export interface AdSlotConfig {
  id: string;
  label: string;
  formatLabel: string;
  width?: number;
  height: number;
  maxWidth: number;
  responsive?: boolean;
  code: string;
}

/**
 * =====================================================================
 * KOMAL AUNTIE — 18+ SOCIAL HUB, WHATSAPP GROUPS & ADSTERRA CONFIG
 * =====================================================================
 */
export const SITE_CONFIG = {
  brandName: 'Komal Auntie WhatsApp Groups',
  audienceNotice: '18+ adult community · Europe & international',
  heroEyebrow: 'Verified 18+ WhatsApp invite links',
  heroTitle: 'Join active 18+ WhatsApp chat groups instantly',
  heroLead:
    'Welcome to Komal Auntie WhatsApp Groups — built for adult visitors across Europe and worldwide. Browse categories, tap any group card to join directly on WhatsApp, and explore my gallery and story below.',
  heroPhotoUrl:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS19pM-1Gx0NYzpwb82btDMavdribkuVqgYpiQuzbLO1Av66IvvVKRCL_yF&s=10',
  heroPhotoAlt: 'Komal Auntie portrait',

  signatureHighlights: [
    { label: 'Directory focus', value: '18+ WhatsApp chat groups' },
    { label: 'Audience', value: 'Europe, UK & global adults' },
    { label: 'Categories', value: 'Social, College, Finance & Poetry' },
    { label: 'Access', value: 'Direct mobile & desktop invites' },
  ],

  ribbonPhrases: [
    'Active WhatsApp Groups',
    'Komal Auntie ka Group',
    'European Community Hub',
    'College & Social Chats',
    'Online Earnings & Finance',
    'Poetry & Daily Talks',
  ],

  aboutHeading: 'Warmth, romance & real conversations',
  aboutIntro:
    'Romance, to me, lives in meaningful conversations, thoughtful humour, and connecting with people who appreciate calm company. Whether you are visiting from London, Berlin, Paris, Amsterdam, or anywhere else, this space brings together my favourite stories and active community groups.',
  aboutQuote:
    'Pyar sirf lafzon mein nahi hota — kabhi ek garam chai ke cup mein, kabhi kisi ki muskurahat mein, aur kabhi khamosh shaam ki hawa mein milta hai.',

  romanticTraits: [
    {
      number: '01.',
      title: 'Warm & expressive company',
      description:
        'Great conversations start with kindness, playful charm, and genuine attention — never rushed small talk.',
    },
    {
      number: '02.',
      title: 'Classic old-school romance',
      description:
        'Handwritten notes, timeless melodies, candlelit dinners, and soft blush aesthetics that feel calm and welcoming.',
    },
    {
      number: '03.',
      title: 'Global adult community',
      description:
        'Connecting welcoming 18+ visitors from Europe, the UK, and South Asia around social chats, poetry, finance, and everyday inspiration.',
    },
  ] as RomanticTrait[],

  hobbiesHeading: 'Little things that make my heart bloom',
  hobbiesLead:
    'Beyond curating active WhatsApp communities, these are the everyday passions that fill my evenings with colour and calm.',

  hobbies: [
    {
      number: '01.',
      title: 'Poetry & handwritten notes',
      subtitle: 'Writing & reading',
      description:
        'Collecting timeless Urdu and English couplets and sharing heartfelt lines whenever nostalgia visits late at night.',
      moodNote: 'Favourite hour · After 10 pm',
    },
    {
      number: '02.',
      title: 'Masala chai & rainy afternoons',
      subtitle: 'Comfort ritual',
      description:
        'Brewing slow-simmered cardamom and rose-petal chai in floral porcelain cups while watching quiet evening skies.',
      moodNote: 'Signature blend · Elaichi & ginger',
    },
    {
      number: '03.',
      title: 'Rose & terrace gardening',
      subtitle: 'Home sanctuary',
      description:
        'Tending planters filled with blush roses, jasmine, and pink bougainvillea for a peaceful garden corner.',
      moodNote: 'Best season · Early spring',
    },
    {
      number: '04.',
      title: 'Classic melodies & vinyl nights',
      subtitle: 'Music collection',
      description:
        'Listening to nostalgic romantic classics, soothing ghazals, and soft instrumental tracks as the night slows down.',
      moodNote: 'Repeat mood · Golden classics',
    },
    {
      number: '05.',
      title: 'Candlelight dinners & hosting',
      subtitle: 'Culinary warmth',
      description:
        'Preparing comforting homemade dishes, folding linen napkins, and creating cosy evenings for good company.',
      moodNote: 'Speciality · Festive desserts',
    },
    {
      number: '06.',
      title: 'Sunset walks & portraits',
      subtitle: 'Memory keeping',
      description:
        'Capturing soft golden-hour light, peaceful outdoor scenes, and candid smiling portraits worth keeping.',
      moodNote: 'Camera mood · Warm & natural',
    },
  ] as HobbyItem[],

  groupsHeading: 'Active 18+ WhatsApp Groups',
  groupsLead:
    'Browse verified community invite links organised by category for European and international adult visitors. Always follow respectful group etiquette.',

  /**
   * User-provided WhatsApp Groups with exact Group URLs & Image URLs.
   */
  whatsappGroups: [
    {
      id: 'group-komal-auntie',
      name: 'Komal Auntie ka Group',
      category: 'Featured',
      url: 'https://whtsapp923012345789.s.gy/WhatsApp-Chat-RG',
      imageUrl:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjbmmfmdi_OH0HW8uPTUSWrXvrrriomFVDTnitwdxGWg&s=10',
      description:
        'The official flagship 18+ community lounge for friendly conversations, poetry lines, chai talk, and daily updates.',
      regionLabel: 'Europe & Global · 18+',
      membersLabel: 'Active invite',
    },
    {
      id: 'group-college-girls',
      name: 'College Girls Group',
      category: 'College',
      url: 'https://whtsapp923012345789.s.gy/WhatsApp-Chat-DN',
      imageUrl:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiymuYuImCfX0Aga2vobIHOAwA-8Hco1y_5RVgqnMYXg&s=10',
      description:
        'A lively adult 18+ campus-lifestyle chat circle for university stories, lifestyle discussions, and meeting new friends.',
      regionLabel: 'Europe & Global · 18+',
      membersLabel: 'Active invite',
    },
    {
      id: 'group-hot-naughty',
      name: 'Hot & Naughty Girls',
      category: 'Trending',
      url: 'https://whtsapp923012345789.s.gy/WhatsApp-Chat-IN',
      imageUrl:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMgHx8FTihqUIW6WV9txpS14KP2oF_PgdrtgLQoNZSjw&s=10',
      description:
        'Popular late-night 18+ adult social chat room with light banter, trending memes, and lively community threads.',
      regionLabel: 'Europe & Global · 18+',
      membersLabel: 'Active invite',
    },
    {
      id: 'group-desi-girls',
      name: 'Desi Girls',
      category: 'Social',
      url: 'https://whtsapp923012345789.s.gy/WhatsApp-Chat-SL',
      imageUrl:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTx_5qfq6g7nfTQrBWsJKFVOSGhz-33hHM5fdw265upA&s=10',
      description:
        'Connect with South Asian diaspora and international adults sharing everyday stories, music, fashion, and friendly chat.',
      regionLabel: 'UK, EU & Global · 18+',
      membersLabel: 'Active invite',
    },
    {
      id: 'group-desi-aunties',
      name: 'Desi Aunties',
      category: 'Social',
      url: 'https://whtsapp923012345789.s.gy/WhatsApp-Chat-HZ',
      imageUrl:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtDbvDzwCKGWsSpFqDXYTtmmP7BgK46_Je8rCij2DqsA&s=10',
      description:
        'A warm, mature 18+ social circle focused on heartfelt conversations, life advice, cooking notes, and classic songs.',
      regionLabel: 'UK, EU & Global · 18+',
      membersLabel: 'Active invite',
    },
  ] as WhatsAppGroup[],

  /**
   * User-provided Komal Auntie Gallery Photo URLs.
   */
  initialGalleryPhotos: [
    {
      id: 'komal-photo-1',
      imageUrl:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS19pM-1Gx0NYzpwb82btDMavdribkuVqgYpiQuzbLO1Av66IvvVKRCL_yF&s=10',
      title: 'Blush evening mood',
      caption: 'Soft lighting, calm smiles, and the warmth that welcomes every visitor here.',
      category: 'Romance',
      dateLabel: 'Featured',
      likes: 124,
      likedByMe: false,
    },
    {
      id: 'komal-photo-2',
      imageUrl:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1J6nmcP0tI2HZFs2C1xIwTB5b6qcbQrPaIlJuvz_74Q&s=10',
      title: 'Graceful moments',
      caption: 'Classic elegance paired with a playful romantic spark.',
      category: 'Moments',
      dateLabel: 'Gallery pick',
      likes: 96,
      likedByMe: false,
    },
    {
      id: 'komal-photo-3',
      imageUrl:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY1_veEj9G4mypDU22vh2RHHdrT7FioPXo425s073_kA&s=10',
      title: 'Sunny afternoon portrait',
      caption: 'Golden hour charm inspired by quiet walks and classic melodies.',
      category: 'Hobbies',
      dateLabel: 'Afternoon',
      likes: 88,
      likedByMe: false,
    },
    {
      id: 'komal-photo-4',
      imageUrl:
        'https://i.pinimg.com/originals/df/34/ba/df34badf2beb61370246e2b4a6ec468a.jpg',
      title: 'Pink rose style',
      caption: 'A signature blush aesthetic for timeless poetry and conversation.',
      category: 'Romance',
      dateLabel: 'Signature',
      likes: 142,
      likedByMe: false,
    },
    {
      id: 'komal-photo-5',
      imageUrl:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEs36XcddnoqzNkIquNWxlyKwH2BRkXNJVWIox7lUiNw&s=10',
      title: 'Timeless charm',
      caption: 'Warm hospitality, soft tones, and good energy shared every day.',
      category: 'Moments',
      dateLabel: 'Highlight',
      likes: 109,
      likedByMe: false,
    },
  ] as GalleryPhoto[],

  faqItems: [
    {
      question: 'Who can visit this website and join the WhatsApp groups?',
      answer:
        'This community directory is strictly for adults aged 18 and older. Visitors across Europe and worldwide can browse categories and join active invite links responsibly.',
    },
    {
      question: 'How do I join a WhatsApp group from Europe or mobile?',
      answer:
        'Pick a category, choose any active group card, and click Join Group. The invite link opens directly inside WhatsApp on Android, iPhone, or WhatsApp Web on desktop.',
    },
    {
      question: 'What group categories are included in this directory?',
      answer:
        'You can filter across Featured, Trending, College, Social, Online Earnings, Finance, and Poetry. Active links are added as communities are verified.',
    },
    {
      question: 'How do you keep community chats respectful and safe?',
      answer:
        'Every visitor confirms they are 18+, follows polite chat etiquette, avoids sharing private financial or personal details, and reports spam directly inside WhatsApp.',
    },
  ] as FaqItem[],

  initialGuestNotes: [
    {
      id: 'note-1',
      name: 'Oliver (London)',
      message:
        'Warm vibe and super easy to browse on mobile. Love the classic romantic pink theme and active group links.',
      dateLabel: 'Dec 18',
    },
    {
      id: 'note-2',
      name: 'Ayesha (Berlin)',
      message:
        'Komal Auntie ka group has the loveliest evening poetry chats. Really glad to find this directory!',
      dateLabel: 'Dec 20',
    },
  ] as GuestNote[],

  /**
   * =====================================================================
   * ALL 10 ADSTERRA AD UNITS (Popunder & Social Bar live in index.html)
   * =====================================================================
   */
  smartlinkUrl: 'https://apiguinee.org/4/a6ae5a97068c9390ca33556a8dda7f10',

  adsterra: {
    banner728x90: {
      id: 'adsterra-728x90',
      label: 'Sponsored banner',
      formatLabel: '728 × 90',
      width: 728,
      height: 90,
      maxWidth: 728,
      code: `<script>
  atOptions = {
    'key' : '8eaf706aa903487deca533d085a80d99',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://carwheelcn.com/22/8eaf706aa903487deca533d085a80d99"></script>`,
    } as AdSlotConfig,

    banner320x50: {
      id: 'adsterra-320x50',
      label: 'Sponsored banner',
      formatLabel: '320 × 50',
      width: 320,
      height: 50,
      maxWidth: 320,
      code: `<script>
  atOptions = {
    'key' : '39be18f014a8d454331dea301c5f8cf0',
    'format' : 'iframe',
    'height' : 50,
    'width' : 320,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://carwheelcn.com/22/39be18f014a8d454331dea301c5f8cf0"></script>`,
    } as AdSlotConfig,

    banner468x60: {
      id: 'adsterra-468x60',
      label: 'Sponsored banner',
      formatLabel: '468 × 60',
      width: 468,
      height: 60,
      maxWidth: 468,
      code: `<script>
  atOptions = {
    'key' : '996d2f516808c7070fe339474845fad5',
    'format' : 'iframe',
    'height' : 60,
    'width' : 468,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://carwheelcn.com/22/996d2f516808c7070fe339474845fad5"></script>`,
    } as AdSlotConfig,

    banner300x250: {
      id: 'adsterra-300x250',
      label: 'Sponsored spotlight',
      formatLabel: '300 × 250',
      width: 300,
      height: 250,
      maxWidth: 300,
      code: `<script>
  atOptions = {
    'key' : '8ff63622151629916de770c97a180b64',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://carwheelcn.com/22/8ff63622151629916de770c97a180b64"></script>`,
    } as AdSlotConfig,

    nativeBanner: {
      id: 'adsterra-native-banner',
      label: 'Sponsored recommendations',
      formatLabel: 'Native Banner',
      height: 260,
      maxWidth: 960,
      responsive: true,
      code: `<script async fetchpriority="high" data-cfasync="false" src="https://carwheelcn.com/21/1384ae4d3ef0a0e358bb015a9140294a"></script>
<div id="container-1384ae4d3ef0a0e358bb015a9140294a"></div>`,
    } as AdSlotConfig,

    banner160x600: {
      id: 'adsterra-160x600',
      label: 'Sponsored',
      formatLabel: '160 × 600',
      width: 160,
      height: 600,
      maxWidth: 160,
      code: `<script>
  atOptions = {
    'key' : 'efdac9f1f639ac4b6d95b9743e021768',
    'format' : 'iframe',
    'height' : 600,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://carwheelcn.com/22/efdac9f1f639ac4b6d95b9743e021768"></script>`,
    } as AdSlotConfig,

    banner160x300: {
      id: 'adsterra-160x300',
      label: 'Sponsored',
      formatLabel: '160 × 300',
      width: 160,
      height: 300,
      maxWidth: 160,
      code: `<script>
  atOptions = {
    'key' : '6dea865ab0300fad85d19ed65f7454b5',
    'format' : 'iframe',
    'height' : 300,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://carwheelcn.com/22/6dea865ab0300fad85d19ed65f7454b5"></script>`,
    } as AdSlotConfig,
  },
};
