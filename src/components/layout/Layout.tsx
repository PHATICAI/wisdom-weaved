import { ReactNode } from 'react';
import { Header } from './Header';
import { MusicPlayerBar } from './MusicPlayerBar';
import { useMusicStore } from '@/store/musicStore';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const currentSong = useMusicStore((state) => state.currentSong);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className={currentSong ? 'pb-24' : ''}>{children}</main>
      <MusicPlayerBar />
    </div>
  );
}
