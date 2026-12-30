import { isEmpty } from 'lodash';

import { Card } from '~components/common/atom/Card';
import { cn } from '~lib/utils';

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
    <Card className="w-full min-h-[415px] lg:min-h-[415px] rounded-[10px] px-[20px] pt-[15px] pb-[23px] bg-gray-card">
      <div className="relative mb-[9px]">
        <Card.Title className="font-montserrat text-[16px] leading-[1.2]">{title}</Card.Title>
        <span className="absolute right-0 top-[50%] translate-y-[-50%] font-montserrat text-[16px] leading-[1.2]">
          {year}
        </span>
      </div>
      <div className="relative w-full aspect-[360/227]">
        <Card.Image
          className="rounded-[5px] "
          src={imageUrl}
          alt={`place-${id}`}
          fill
          sizes="(max-width: 639px) 220px, (max-width: 1023px) 280px, 360px"
        />
      </div>
      <Card.Content className="mt-[19.89px]">
        <p
          className="font-montserrat _ellipsis text-[14px] leading-[1.2] pl-[3px]"
          style={{ display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 6 }}
        >
          {description}
        </p>
      </Card.Content>
    </Card>
  );
};

export const PlaceCards = () => {
  const { places } = usePlace();

  if (isEmpty(places)) {
    return (
      <div
        role="status"
        className="mt-[40px] lg:mt-[67px] min-h-[415px] lg:min-h-[415px] flex flex-col items-center justify-center gap-[8px] px-[20px] text-center rounded-[10px] border border-dashed border-gray-slider bg-gray-card"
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
        'mt-[40px] lg:mt-[67px] gap-[40px]',
        // 전 구간 단일 행 가로 캐러셀. _bleed-x가 섹션 좌우 여백만큼 밀어내고 같은 값으로
        // 되돌려, 첫 카드는 본문 선에 맞추고 열의 끝은 화면 밖으로 흘려보낸다
        'flex overflow-x-auto overscroll-x-contain snap-x snap-mandatory',
        '_bleed-x'
      )}
    >
      {places.map((place) => (
        <li
          key={`place_${place.id}`}
          /*
           * 카드 폭은 퍼센트가 아니라 고정값이다. 퍼센트로 두면 브레이크포인트 경계에서
           * 폭이 역전된다(639px의 65%는 389px인데 640px의 45%는 252px이다).
           * lg의 400px이 시안(1680px) 기준값이다. 4열이면 400×4 + 20×3 = 1660px이라
           * 콘텐츠 폭 1520px을 넘기는데, 이 초과분이 우측으로 흘러나가는 것이 의도다.
           */
          className="w-[260px] sm:w-[320px] lg:w-[400px] shrink-0 snap-start"
        >
          <PlaceCard {...place} />
        </li>
      ))}
    </ul>
  );
};
