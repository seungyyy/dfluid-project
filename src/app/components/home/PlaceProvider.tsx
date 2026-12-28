import { includes, isNumber } from 'lodash';
import { createContext, ReactNode, useContext, useState } from 'react';

import {
  places,
  YEARS,
  Region as RegionType,
  Year as YearType,
  Place as PlaceType,
  INIT_YEARS
} from '~data/places';
import { STRING_CONST } from '~helper/const';

interface PlaceContext {
  region: RegionType | 'All';
  years: YearType[];
  places: PlaceType[];
  onClickRegion: (region: RegionType) => void;
  onClickYear: (year: number) => void;
}

export const PlaceContext = createContext<PlaceContext | null>(null);

export function PlaceProvider({ children }: { children: ReactNode }) {
  const initPlace = places.filter((places) => {
    return INIT_YEARS[0] <= places.year && places.year <= INIT_YEARS[1];
  });

  const [region, setRegion] = useState<RegionType | 'All'>('All');
  const [years, setYears] = useState<YearType[]>([1000, 1300]);
  const [filterPlace, setFilterPlace] = useState(initPlace);

  const onClickRegion = (region: RegionType) => {
    setRegion(region);

    if (region === STRING_CONST.ALL) {
      setFilterPlace(places);
    }

    setFilterPlace(() =>
      places.filter((filterPlace) => {
        return filterPlace.region === region;
      })
    );
  };

  const onClickYear = (year: number) => {
    if (!year) return;

    const numberYear = isNumber(year) ? year : Number(year);
    const maxYear = years[years.length - 1];

    if (!includes(YEARS, numberYear) || numberYear === maxYear) return;

    if (numberYear === 1000) {
      setYears([1000]);
      setFilterPlace((places) => places.filter((filterPlace) => filterPlace.year <= numberYear));
    } else {
      const newYears = YEARS.filter((year) => year <= numberYear);

      setYears(newYears);
      setFilterPlace(() =>
        places.filter((filterPlace) => {
          const prevYear = newYears[0];
          const nextYear = newYears[newYears.length - 1];

          return prevYear <= filterPlace.year && filterPlace.year <= nextYear;
        })
      );
    }
  };

  return (
    <PlaceContext value={{ region, years, onClickRegion, onClickYear, places: filterPlace }}>
      {children}
    </PlaceContext>
  );
}

export function usePlace() {
  const ctx = useContext(PlaceContext);
  if (!ctx) {
    throw new Error('usePlace는 PlaceProvider 안에서 사용해야 합니다.');
  }
  return ctx;
}
