import { includes } from 'lodash';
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
  region: RegionType;
  years: YearType[];
  places: PlaceType[];
  onClickRegion: (region: RegionType) => void;
  onClickYear: (year: number) => void;
}

export const PlaceContext = createContext<PlaceContext | null>(null);

/*
 * 지역과 연도를 함께 적용하는 유일한 지점.
 * 규칙이 여러 핸들러에 복제되면 한쪽만 고쳤을 때 서로 어긋나므로 여기로 모은다.
 * 'All'은 실제 지역 값이 아니라 "지역 조건 없음"을 뜻하므로 지역 비교에서 제외한다.
 * 연도는 슬라이더 성격상 상한만 있고 하한은 없다.
 */
const filterPlaces = (region: RegionType, years: readonly number[]) => {
  const maxYear = years[years.length - 1];

  const filters = places.filter(
    (place) => (region === STRING_CONST.ALL || place.region === region) && place.year <= maxYear
  );

  const sortFilters = [...filters].sort((a, b) => a.year - b.year);

  return sortFilters;
};

export function PlaceProvider({ children }: { children: ReactNode }) {
  const [region, setRegion] = useState<RegionType>(STRING_CONST.ALL);
  const [years, setYears] = useState<YearType[]>([...INIT_YEARS]);
  const [filterPlace, setFilterPlace] = useState(() => filterPlaces(STRING_CONST.ALL, INIT_YEARS));

  const onClickRegion = (nextRegion: RegionType) => {
    setRegion(nextRegion);
    setFilterPlace(filterPlaces(nextRegion, years));
  };

  const onClickYear = (year: number) => {
    // YEARS 밖의 값이 들어오는 경로는 없지만, 크로스 체크로 빠르게 빠져나간다.
    // 이미 선택된 최대 연도를 다시 누른 경우도 결과가 같으므로 다시 계산하지 않는다.
    if (!includes(YEARS, year) || year === years[years.length - 1]) return;

    const nextYears = YEARS.filter((candidate) => candidate <= year);

    setYears(nextYears);
    setFilterPlace(filterPlaces(region, nextYears));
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
