import { includes, indexOf } from 'lodash';
import { BaseSyntheticEvent, CSSProperties } from 'react';

import { REGIONS, YEARS } from '~data/places';

import { usePlace } from './PlaceProvider';

export const FilterRegion = () => {
  const { onClickRegion, region } = usePlace();

  return (
    <ul
      className="flex gap-[5px] w-full max-w-[408px] h-[50px] p-[5px] rounded-[25px] border-1 overflow-x-auto overscroll-x-contain sm:overflow-visible _no-scrollbar"
      role="tablist"
    >
      {REGIONS.map((value, index) => (
        <li
          key={`${value}_${index}`}
          aria-selected={region === value}
          role={'tab'}
          className="shrink-0 sm:flex-1 text-center"
        >
          <button
            type="button"
            aria-pressed={region === value}
            onClick={() => onClickRegion(value)}
            className="relative w-full h-full px-[14px] sm:px-0 text-[14px] sm:text-base cursor-pointer rounded-full _touch-target aria-pressed:bg-black aria-pressed:text-white"
          >
            {value}
          </button>
        </li>
      ))}
    </ul>
  );
};

export const FilterYear = () => {
  const { onClickYear, years } = usePlace();

  const lastIndex = YEARS.length - 1;
  const activeIndex = Math.max(indexOf(YEARS, years[years.length - 1]), 0);

  return (
    <ul
      style={{ '--year-progress': activeIndex / lastIndex } as CSSProperties}
      className="relative flex items-center justify-between w-full max-w-[408px] h-[50px] px-[5px] rounded-[25px] border-1 border-black-filter
        before:content-[''] before:absolute before:top-1/2 before:left-[25px] before:right-[25px] before:h-[10px] before:-translate-y-1/2 before:rounded-full before:bg-gray-slider
        after:content-[''] after:absolute after:top-1/2 after:left-[25px] after:h-[10px] after:-translate-y-1/2 after:rounded-full after:bg-black after:w-[calc((100%-50px)*var(--year-progress))]"
      role="tablist"
    >
      {YEARS.map((value, index) => (
        <li key={`${value}_${index}`} aria-selected={includes(years, value)} role={'tab'}>
          <button
            type="button"
            aria-pressed={includes(years, value)}
            className="relative z-10 w-[40px] h-[40px] cursor-pointer rounded-full bg-gray-slider text-[14px] tracking-normal text-white _touch-target aria-pressed:bg-black aria-pressed:text-white"
            onClick={() => onClickYear(value)}
          >
            {value}
          </button>
        </li>
      ))}
    </ul>
  );
};
