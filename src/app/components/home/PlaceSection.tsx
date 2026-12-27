'use client';

import { FilterRegion, FilterYear } from './PlaceCategory';
import { PlaceProvider } from './PlaceProvider';

const PlaceSection = () => {
  return (
    <PlaceProvider>
      <section className="flex flex-col items-center px-20">
        <h3 className="text-5xl font-normal leading-[1.5] tracking-[-0.015em] mt-[120px]">
          Duis tincidunt ut ligula vitae mollis.
        </h3>
        <div className="flex gap-[20px] self-start mt-[59px]">
          <FilterRegion />
          <FilterYear />
        </div>
      </section>
    </PlaceProvider>
  );
};

export default PlaceSection;
