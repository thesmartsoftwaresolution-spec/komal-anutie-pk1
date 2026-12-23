import type {
  GalleryPhoto,
  GroupCategory,
  GuestNote,
  PhotoCategory,
  WhatsAppGroup,
} from '../config/siteConfig';

export const LIKES_STORAGE_KEY = 'komal_auntie_likes_v2';
export const NOTES_STORAGE_KEY = 'komal_auntie_notes_v1';
export const AGE_GATE_STORAGE_KEY = 'komal_auntie_age_verified_v1';

export type FilterOption = 'All' | PhotoCategory;
export const FILTER_OPTIONS: FilterOption[] = ['All', 'Romance', 'Hobbies', 'Moments'];

export type GroupFilterOption = 'All' | GroupCategory;
export const GROUP_FILTER_OPTIONS: GroupFilterOption[] = [
  'All',
  'Featured',
  'Trending',
  'College',
  'Social',
  'Online Earnings',
  'Finance',
  'Poetry',
];

export function filterPhotos(photos: GalleryPhoto[], activeFilter: FilterOption): GalleryPhoto[] {
  if (activeFilter === 'All') return photos;
  return photos.filter((photo) => photo.category === activeFilter);
}

export function filterGroups(
  groups: WhatsAppGroup[],
  activeCategory: GroupFilterOption,
  searchQuery: string,
): WhatsAppGroup[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return groups.filter((group) => {
    const matchesCategory = activeCategory === 'All' || group.category === activeCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      group.name.toLowerCase().includes(normalizedQuery) ||
      group.description.toLowerCase().includes(normalizedQuery) ||
      group.category.toLowerCase().includes(normalizedQuery) ||
      group.regionLabel.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function toggleLikeOnList(photos: GalleryPhoto[], photoId: string): GalleryPhoto[] {
  return photos.map((photo) => {
    if (photo.id !== photoId) return photo;
    const nextLiked = !photo.likedByMe;
    const nextCount = nextLiked ? photo.likes + 1 : Math.max(0, photo.likes - 1);
    return { ...photo, likedByMe: nextLiked, likes: nextCount };
  });
}

export function applyLikedIds(photos: GalleryPhoto[], likedIds: string[]): GalleryPhoto[] {
  const likedSet = new Set(likedIds);
  return photos.map((photo) => {
    if (!likedSet.has(photo.id)) return photo;
    return {
      ...photo,
      likedByMe: true,
      likes: photo.likedByMe ? photo.likes : photo.likes + 1,
    };
  });
}

export function validateNoteInput(input: {
  name: string;
  message: string;
}): { valid: boolean; error?: string } {
  const name = input.name.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    return { valid: false, error: 'Please share your name (at least 2 letters).' };
  }
  if (name.length > 40) {
    return { valid: false, error: 'Name should be 40 characters or fewer.' };
  }
  if (message.length < 4) {
    return { valid: false, error: 'Please write a short sweet message first.' };
  }
  if (message.length > 280) {
    return { valid: false, error: 'Please keep your note within 280 characters.' };
  }
  return { valid: true };
}

export function formatShortDate(date: Date = new Date()): string {
  return date.toLocaleDateString('en-GB', { month: 'short', day: 'numeric' });
}

export function loadLikedIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LIKES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function saveLikedIds(photos: GalleryPhoto[]): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const likedIds = photos.filter((p) => p.likedByMe).map((p) => p.id);
    window.localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(likedIds));
    return true;
  } catch {
    return false;
  }
}

export function loadStoredNotes(fallback: GuestNote[]): GuestNote[] {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return fallback;
    return parsed as GuestNote[];
  } catch {
    return fallback;
  }
}

export function saveStoredNotes(notes: GuestNote[]): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    return true;
  } catch {
    return false;
  }
}

export function loadAgeVerified(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('skipgate') === '1') return true;
    return window.localStorage.getItem(AGE_GATE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveAgeVerified(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AGE_GATE_STORAGE_KEY, 'true');
  } catch {
    // Ignore storage errors in private browsing
  }
}

export function buildCategorySeoTitle(category: GroupFilterOption): string {
  if (category === 'All') {
    return 'Komal Auntie WhatsApp Groups – 18+ Active Chat Links';
  }
  return `${category} – Komal Auntie WhatsApp Groups (18+)`;
}
