import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import PlaceSection from '~components/home/PlaceSection';
import { INIT_YEARS, Place, places, YEARS } from '~data/places';

const INIT_MAX_YEAR = INIT_YEARS[INIT_YEARS.length - 1];

/*
 * 기대값을 제목 문자열로 하드코딩하지 않고 데이터 모듈에서 도출한다.
 * places.ts가 바뀌어도 "필터 규칙"을 검증한다는 의도가 유지된다.
 * 노출 순서는 선언 순서가 아니라 연도 오름차순이므로 기대값도 같은 규칙으로 정렬한다.
 */
const titlesMatching = (predicate: (place: Place) => boolean) =>
  places
    .filter(predicate)
    .sort((a, b) => a.year - b.year)
    .map((place) => place.title);

const renderedYears = () =>
  renderedTitles().map((title) => places.find((place) => place.title === title)?.year);

const renderedTitles = () =>
  within(screen.getByRole('list', { name: 'Places' }))
    .getAllByRole('heading')
    .map((heading) => heading.textContent);

const regionButton = (region: string) => screen.getByRole('button', { name: region });

// 눈금 숫자가 아니라 "Up to 1700" 형태의 레이블이 접근성 이름이다
const yearButton = (year: number) => screen.getByRole('button', { name: `Up to ${year}` });

// 연도 눈금을 감싼 요소에 --year-progress가 실려 진행바 너비를 정한다
const yearProgress = () =>
  screen.getByRole('list', { name: 'Period' }).style.getPropertyValue('--year-progress');

const expectedProgress = (year: number) =>
  String((YEARS as readonly number[]).indexOf(year) / (YEARS.length - 1));

describe('PlaceSection 통합테스트', () => {
  it('초기에는 기본 연도 이하의 장소만 노출한다', () => {
    render(<PlaceSection />);

    expect(renderedTitles()).toEqual(titlesMatching((place) => place.year <= INIT_MAX_YEAR));
  });

  it('지역을 선택하면 지역과 현재 연도 조건을 함께 적용한다', async () => {
    render(<PlaceSection />);

    await userEvent.click(regionButton('Europe'));

    expect(renderedTitles()).toEqual(
      titlesMatching((place) => place.region === 'Europe' && place.year <= INIT_MAX_YEAR)
    );
  });

  it('연도를 선택하면 현재 지역과 연도 조건을 함께 적용한다', async () => {
    render(<PlaceSection />);

    await userEvent.click(yearButton(1700));

    expect(renderedTitles()).toEqual(titlesMatching((place) => place.year <= 1700));
  });

  it('지역과 연도를 모두 선택하면 두 조건을 함께 만족하는 장소만 노출한다', async () => {
    render(<PlaceSection />);

    await userEvent.click(regionButton('Europe'));
    await userEvent.click(yearButton(1700));

    expect(renderedTitles()).toEqual(
      titlesMatching((place) => place.region === 'Europe' && place.year <= 1700)
    );
  });

  it('All을 선택하면 지역 조건만 해제하고 연도 조건은 유지한다', async () => {
    render(<PlaceSection />);

    await userEvent.click(regionButton('Europe'));
    await userEvent.click(yearButton(2000));
    await userEvent.click(regionButton('All'));

    expect(renderedTitles()).toEqual(titlesMatching((place) => place.year <= 2000));
  });

  /*
   * titlesMatching이 구현과 같은 정렬 규칙을 쓰므로, 정렬 자체는 이 테스트만 검증한다.
   * 기대값을 선언 순서와 무관한 "정렬된 연도 목록"으로 따로 만들어 비교한다.
   */
  it('장소를 연도 오름차순으로 노출한다', async () => {
    render(<PlaceSection />);

    await userEvent.click(yearButton(2000));

    expect(renderedYears()).toEqual(places.map((place) => place.year).sort((a, b) => a - b));
  });

  it('장소 데이터가 없는 지역을 선택하면 빈 상태를 노출한다', async () => {
    render(<PlaceSection />);

    await userEvent.click(regionButton('Asia'));

    expect(screen.getByRole('status')).toHaveTextContent('No places found');
  });

  it('가장 이른 연도를 선택하면 해당하는 장소가 없어 빈 상태를 노출한다', async () => {
    render(<PlaceSection />);

    await userEvent.click(yearButton(1000));

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('선택한 지역만 aria-pressed로 표시한다', async () => {
    render(<PlaceSection />);

    await userEvent.click(regionButton('America'));

    expect(regionButton('America')).toHaveAttribute('aria-pressed', 'true');
    expect(regionButton('Europe')).toHaveAttribute('aria-pressed', 'false');
  });

  it('선택한 연도까지의 눈금을 aria-pressed로 표시한다', async () => {
    render(<PlaceSection />);

    await userEvent.click(yearButton(1700));

    expect(yearButton(1700)).toHaveAttribute('aria-pressed', 'true');
    expect(yearButton(2000)).toHaveAttribute('aria-pressed', 'false');
  });

  it('초기에는 기본 연도 눈금 위치만큼 진행바를 채운다', () => {
    render(<PlaceSection />);

    expect(yearProgress()).toBe(expectedProgress(INIT_MAX_YEAR));
  });

  it('연도를 선택하면 해당 눈금 위치만큼 진행바를 채운다', async () => {
    render(<PlaceSection />);

    await userEvent.click(yearButton(1700));

    expect(yearProgress()).toBe(expectedProgress(1700));
  });

  it('마지막 연도를 선택하면 진행바를 가득 채운다', async () => {
    render(<PlaceSection />);

    await userEvent.click(yearButton(2000));

    expect(yearProgress()).toBe('1');
  });
});
