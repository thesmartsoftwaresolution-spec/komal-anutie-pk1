import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdsterraSlot } from './components/AdsterraSlot';
import { AgeGateModal } from './components/AgeGateModal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { GuestNotesSection } from './components/GuestNotesSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HobbiesSection } from './components/HobbiesSection';
import { LightboxModal } from './components/LightboxModal';
import { RomanticRibbon } from './components/RomanticRibbon';
import { WhatsAppGroupsSection } from './components/WhatsAppGroupsSection';
import { SITE_CONFIG, type GalleryPhoto, type GuestNote } from './config/siteConfig';
import {
  applyLikedIds,
  buildCategorySeoTitle,
  loadAgeVerified,
  loadLikedIds,
  loadStoredNotes,
  saveAgeVerified,
  saveLikedIds,
  saveStoredNotes,
  toggleLikeOnList,
  type GroupFilterOption,
} from './utils/galleryLogic';

export default function App() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(() =>
    applyLikedIds(SITE_CONFIG.initialGalleryPhotos, loadLikedIds()),
  );
  const [notes, setNotes] = useState<GuestNote[]>(() =>
    loadStoredNotes(SITE_CONFIG.initialGuestNotes),
  );
  const [activeGroupCategory, setActiveGroupCategory] =
    useState<GroupFilterOption>('All');
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);
  const [ageVerified, setAgeVerified] = useState<boolean>(() => loadAgeVerified());

  useEffect(() => {
    saveLikedIds(photos);
  }, [photos]);

  useEffect(() => {
    saveStoredNotes(notes);
  }, [notes]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    document.title = buildCategorySeoTitle(activeGroupCategory);

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalUrl);

    for (const lang of ['en', 'en-GB']) {
      let altLink = document.querySelector<HTMLLinkElement>(
        `link[rel="alternate"][hreflang="${lang}"]`,
      );
      if (!altLink) {
        altLink = document.createElement('link');
        altLink.setAttribute('rel', 'alternate');
        altLink.setAttribute('hreflang', lang);
        document.head.appendChild(altLink);
      }
      altLink.setAttribute('href', canonicalUrl);
    }
  }, [activeGroupCategory]);

  const selectedIndex = selectedPhotoId
    ? photos.findIndex((item) => item.id === selectedPhotoId)
    : -1;
  const selectedPhoto = selectedIndex >= 0 ? photos[selectedIndex] : null;

  const handleConfirmAge = () => {
    saveAgeVerified();
    setAgeVerified(true);
  };

  const handleToggleLike = (photoId: string) => {
    setPhotos((prev) => toggleLikeOnList(prev, photoId));
  };

  const handlePrevPhoto = () => {
    if (photos.length < 2 || selectedIndex < 0) return;
    const prevIndex = (selectedIndex - 1 + photos.length) % photos.length;
    setSelectedPhotoId(photos[prevIndex].id);
  };

  const handleNextPhoto = () => {
    if (photos.length < 2 || selectedIndex < 0) return;
    const nextIndex = (selectedIndex + 1) % photos.length;
    setSelectedPhotoId(photos[nextIndex].id);
  };

  const handleAddNote = (newNote: GuestNote) => {
    setNotes((prev) => [newNote, ...prev]);
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes((prev) => prev.filter((item) => item.id !== noteId));
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f4faf6] text-[#111b21]">
      <Header />

      {/* Wide-screen side rails for Adsterra 160x600 and 160x300 (zero overlap on mobile/laptop) */}
      <div className="mx-auto flex w-full max-w-[1600px] items-start justify-center gap-4 px-0 min-[1400px]:px-4">
        <div className="hidden min-[1400px]:sticky min-[1400px]:top-20 min-[1400px]:block w-[160px] shrink-0 pt-4">
          <AdsterraSlot slot={SITE_CONFIG.adsterra.banner160x600} className="!px-0 !py-0" />
        </div>

        <main className="min-w-0 flex-1 max-w-[1160px]">
          <HeroSection />

          <div className="hidden md:block">
            <AdsterraSlot slot={SITE_CONFIG.adsterra.banner728x90} />
          </div>
          <div className="md:hidden">
            <AdsterraSlot slot={SITE_CONFIG.adsterra.banner320x50} />
          </div>

          <RomanticRibbon />

          <WhatsAppGroupsSection
            groups={SITE_CONFIG.whatsappGroups}
            activeCategory={activeGroupCategory}
            onCategoryChange={setActiveGroupCategory}
          />

          <AdsterraSlot slot={SITE_CONFIG.adsterra.nativeBanner} />

          <GallerySection
            photos={photos}
            onSelectPhoto={(photo) => setSelectedPhotoId(photo.id)}
            onToggleLike={handleToggleLike}
          />

          <div className="hidden sm:block">
            <AdsterraSlot slot={SITE_CONFIG.adsterra.banner468x60} />
          </div>

          <AboutSection />

          <HobbiesSection />

          <FaqSection />

          <AdsterraSlot slot={SITE_CONFIG.adsterra.banner300x250} />

          <GuestNotesSection
            notes={notes}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
          />
        </main>

        <div className="hidden min-[1400px]:sticky min-[1400px]:top-20 min-[1400px]:block w-[160px] shrink-0 pt-4">
          <AdsterraSlot slot={SITE_CONFIG.adsterra.banner160x300} className="!px-0 !py-0" />
        </div>
      </div>

      <Footer />

      <LightboxModal
        photo={selectedPhoto}
        onClose={() => setSelectedPhotoId(null)}
        onPrev={handlePrevPhoto}
        onNext={handleNextPhoto}
        onToggleLike={handleToggleLike}
        hasMultiple={photos.length > 1}
      />

      <AgeGateModal open={!ageVerified} onConfirm={handleConfirmAge} />
    </div>
  );
}
