import { isEmpty } from 'lodash';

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
        <span className="absolute right-0 top-[50%] translate-y-[-50%] text-[16px]">{year}</span>
      </div>
      <Card.Image
        className="w-full aspect-[360/227] rounded-[5px] mt-[9px]"
        src={imageUrl}
        alt={`place-${id}`}
        fill
        sizes="(max-width: 639px) 100vw, (max-width: 1000px) 240px, (max-width: 1428px) 28vw, 360px"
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
    <ul className="mt-[40px] lg:mt-[67px] flex flex-col gap-[20px] sm:flex-row sm:overflow-x-auto sm:pb-[10px]">
      {places.map((place, index) => (
        <li
          key={`place)${place.id}_${index}`}
          className="w-full sm:w-[clamp(280px,28vw,400px)] sm:shrink-0"
        >
          <PlaceCard {...place} />
        </li>
      ))}
    </ul>
  );
};
