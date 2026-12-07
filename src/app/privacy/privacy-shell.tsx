'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SettingsModal } from '@/components/SettingsModal';

export function PrivacyPageShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col selection:bg-red-500 selection:text-white">
      <Header
        countryMode="KR"
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenRoulette={() => router.push('/?openRoulette=true')}
      />
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {children}
      </main>
      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <Footer countryMode="KR" />
    </div>
  );
}
