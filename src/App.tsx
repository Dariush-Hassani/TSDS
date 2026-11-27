import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from '@/theme/ThemeContext';
import { I18nProvider } from '@/i18n/I18nContext';
import { Navbar } from '@/components/layout/Navbar';
import { GalleryPage } from '@/components/gallery/GalleryPage';
import { ProfilePage } from '@/components/profile/ProfilePage';

export function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <HashRouter>
          <div className="min-h-screen bg-background text-foreground">
            <Navbar />
            <main className="pb-16">
              <Routes>
                <Route path="/" element={<GalleryPage />} />
                <Route path="/:categoryId/:structureId" element={<ProfilePage />} />
                <Route path="/:categoryId/:structureId/:tab" element={<ProfilePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </HashRouter>
      </I18nProvider>
    </ThemeProvider>
  );
}
