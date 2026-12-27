import { includes } from 'lodash';
import { createContext, ReactNode, useContext, useState } from 'react';

import {
  places,
  YEARS,
  Region as RegionType,
  Year as YearType,
  Place as PlaceType
} from '~data/places';

interface PlaceContext {
  region: RegionType | 'All';
  years: YearType[];
  places: PlaceType[];
  onClickRegion: (region) => void;
  onClickYear: (year) => void;
}

export const PlaceContext = createContext<PlaceContext | null>(null);

export function PlaceProvider({ children }: { children: ReactNode }) {
  const [region, setRegion] = useState<RegionType | 'All'>('All');
  const [years, setYears] = useState<YearType[]>([1000, 1300]);
  const [filterPlace, setFilterPlace] = useState(places);

  const onClickRegion = (region) => {
    setRegion(region);
    setFilterPlace((places) => places.filter((filterPlace) => filterPlace.region === region));
  };

  const onClickYear = (year) => {
    if (!year) return;

    const numberYear = Number(year);
    const maxYear = years[years.length - 1];

    if (!includes(YEARS, numberYear) || numberYear === maxYear) return;

    if (numberYear === 1000) {
      setYears([1000]);
      setFilterPlace((places) => places.filter((filterPlace) => filterPlace.year <= year));
    } else {
      const minYear = years[0];

      const newYears =
        maxYear < numberYear
          ? YEARS.filter((year) => year <= numberYear)
          : [minYear, numberYear as YearType];

      setYears(newYears);
      setFilterPlace((places) =>
        places.filter((filterPlace) => {
          const prevYear = newYears[0];
          const nextYear = newYears[1];

          return prevYear <= filterPlace.year || filterPlace.year >= nextYear;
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
