import { Suspense } from 'react';

import NewLetterSection from '~components/home/NewLetterSection';
import PlaceSection from '~components/home/PlaceSection';
import ProfileSection from '~components/home/ProfileSection';

export default async function Home() {
  return (
    <main className="flex flex-col justify-center h-full max-w-1680">
      <Suspense fallback={<div>loading...</div>}>
        <ProfileSection />
      </Suspense>
      <Suspense fallback={<div>loading...</div>}>
        <NewLetterSection />
      </Suspense>
      <Suspense fallback={<div>loading...</div>}>
        <PlaceSection />
      </Suspense>
    </main>
  );
}
