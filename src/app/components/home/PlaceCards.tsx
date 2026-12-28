import { isEmpty } from 'lodash';

import { cn } from 'src/utils/utils';
import { Card } from '~components/common/atom/Card';

import { usePlace } from './PlaceProvider';

type PlaceCardProps = {
  id: string;
  title: string;
  year: number;
  imageUrl: string;
  description: string;
};

const PlaceCard = ({ id, title, year, imageUrl, description }: PlaceCardProps) => {
  return (
    <Card className="w-full min-h-[415px] rounded-[10px] px-[20px] pt-[15px] bg-gray-card">
      <div className="relative">
        <Card.Title className="font-montserrat text-[16px]">{title}</Card.Title>
        <span className="absolute right-0 top-[50%] translate-y-[-50%] font-montserrat text-[16px]">
          {year}
        </span>
      </div>
      <Card.Image
        className="w-full aspect-[360/227] rounded-[5px] mt-[9px]"
        src={imageUrl}
        alt={`place-${id}`}
        fill
        sizes="(max-width: 639px) 65vw, (max-width: 1023px) 50vw, 25vw"
      />
      <Card.Content className="mt-[20px]">
        <p
          className="font-montserrat _ellipsis text-[14px]"
          style={{ display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 6 }}
        >
          {description}
        </p>
      </Card.Content>
    </Card>
  );
};

export const FilterCards = () => {
  const { places } = usePlace();

  if (isEmpty(places)) {
    return (
      <div
        role="status"
        className="mt-[40px] lg:mt-[67px] min-h-[415px] flex flex-col items-center justify-center gap-[8px] px-[20px] text-center rounded-[10px] border border-dashed border-gray-slider bg-gray-card"
      >
        <p className="font-montserrat text-[16px] font-bold">No places found</p>
        <p className="font-montserrat text-[14px] text-black-text">
          No place matches the selected region and period.
        </p>
      </div>
    );
  }

  return (
    <ul
      tabIndex={0}
      aria-label="Places"
      className={cn(
        'mt-[40px] lg:mt-[67px] gap-[20px]',
        // 모바일: 화면 끝까지 흐르는 가로 캐러셀. 섹션 좌우 여백만큼 밀어내고 같은 값으로 되돌린다
        'flex overflow-x-auto overscroll-x-contain snap-x snap-mandatory',
        '_bleed-x pb-[10px]',
        // sm 이상: 그리드. 캐러셀 설정을 전부 해제한다
        'sm:grid sm:grid-cols-2 lg:grid-cols-4',
        'sm:pb-0 sm:overflow-visible sm:snap-none'
      )}
    >
      {places.map((place, index) => (
        <li
          key={`place)${place.id}_${index}`}
          className="w-[65%] shrink-0 snap-start sm:w-auto sm:shrink"
        >
          <PlaceCard {...place} />
        </li>
      ))}
    </ul>
  );
};
