import { Suspense } from 'react';

import SectionCardGrid from '~components/SectionCardGrid';
import SectionNewLetter from '~components/SectionNewLetter';
import SectionProfile from '~components/SectionProfile';

export default function Home() {
  return (
    <div className="flex flex-col justify-center h-full max-w-1680 px-20 ">
      <Suspense fallback={<div>loading...</div>}>
        <SectionProfile />
      </Suspense>

      <SectionNewLetter />
      <SectionCardGrid />
    </div>
  );
}
