'use client';

import { PlaceCards } from './PlaceCards';
import { FilterRegion, FilterYear } from './PlaceCategory';
import { PlaceProvider } from './PlaceProvider';

const PlaceSection = () => {
  return (
    <PlaceProvider>
      <section className="flex flex-col _container _tracking-base pb-[80px]">
        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.5] tracking-[-0.015em] mt-[60px] lg:mt-[120px]">
          Duis tincidunt ut ligula vitae mollis.
        </h3>
        <div className="flex flex-col sm:flex-row gap-[20px] mt-[40px] lg:mt-[59px]">
          <FilterRegion />
          <FilterYear />
        </div>
        <PlaceCards />
      </section>
    </PlaceProvider>
  );
};

export default PlaceSection;
