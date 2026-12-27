import { Suspense } from 'react';

import SectionCardGrid from '~components/home/SectionCardGrid';
import SectionNewLetter from '~components/home/SectionNewLetter';
import SectionProfile from '~components/home/SectionProfile';

export default async function Home() {
  return (
    <div className="flex flex-col justify-center h-full max-w-1680">
      <Suspense fallback={<div>loading...</div>}>
        <SectionProfile />
      </Suspense>
      <Suspense fallback={<div>loading...</div>}>
        <SectionNewLetter />
      </Suspense>
      <Suspense fallback={<div>loading...</div>}>
        <SectionCardGrid />
      </Suspense>
    </div>
  );
}
