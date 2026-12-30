import { connection } from 'next/server';
import { Suspense } from 'react';

import { Card } from '~components/common/atom/Card';
import { profiles } from '~data/profiles';
import { cn, shuffleArray } from '~lib/utils';

type ProfileCardProps = {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
};

/*
 * 카드 높이를 결정하는 타이포그래피. 자리표시자가 실제 카드와 같은 줄 수로 줄바꿈되어야
 * 높이가 맞으므로 양쪽이 이 상수만 참조한다. 색·커서처럼 높이에 영향을 주지 않는
 * 클래스는 각자 덧붙인다.
 */
const TYPO = {
  title: 'font-montserrat font-bold text-xl lg:text-2xl leading-[1.5] mt-[40px]',
  description: 'font-montserrat text-base leading-[26px] lg:text-lg lg:leading-[30px] mt-[24px]',
  action: 'text-base leading-[26px] lg:text-lg lg:leading-[30px] font-bold mt-[24px]'
} as const;

const ProfileCard = ({ id, title, imageUrl, description }: ProfileCardProps) => {
  return (
    <Card>
      <Card.Image src={imageUrl} alt={`profile-${id}`} width={108} height={108} />
      <Card.Title className={TYPO.title}>{title}</Card.Title>
      <Card.Content>
        <p className={cn(TYPO.description, 'text-black-text')}>{description}</p>
        <button className={cn(TYPO.action, 'text-blue-link hover:text-blue-hover cursor-pointer')}>
          LEARN MORE
        </button>
      </Card.Content>
    </Card>
  );
};

const PLACEHOLDER = 'bg-gray-card rounded-[5px]';

/*
 * 로딩 자리표시자. 실제 카드와 같은 텍스트를 visibility:hidden 으로 깔아 높이를 예약한다.
 * 같은 폰트/크기/행간으로 같은 줄 수만큼 줄바꿈되므로, 매직 넘버 없이 모든 브레이크포인트에서
 * 실제 카드와 높이가 일치한다. 타이포그래피는 ProfileCard와 같은 TYPO를 참조한다.
 */
const ProfileCardPlaceholder = ({
  title,
  description
}: Pick<ProfileCardProps, 'title' | 'description'>) => {
  return (
    <Card aria-hidden="true">
      <div className="w-[108px] h-[108px] rounded-full bg-gray-card" />
      <div className={cn(TYPO.title, 'w-fit', PLACEHOLDER)}>
        <span className="invisible">{title}</span>
      </div>
      <Card.Content>
        <div className={cn(TYPO.description, PLACEHOLDER)}>
          <span className="invisible">{description}</span>
        </div>
        <div className={cn(TYPO.action, 'w-fit', PLACEHOLDER)}>
          <span className="invisible">LEARN MORE</span>
        </div>
      </Card.Content>
    </Card>
  );
};

/*
 * connection() 으로 요청마다 순서를 섞으므로 프리렌더에서 제외된다.
 * 동적인 것은 카드 '순서'뿐이라 이 컴포넌트만 Suspense 안에 두고,
 * 섹션 껍데기와 제목은 정적 셸에 남긴다.
 */
const ProfileCards = async () => {
  await connection();
  const randomProfiles = shuffleArray(profiles);

  return (
    <>
      {randomProfiles.map((profile) => (
        <ProfileCard
          key={`profile_${profile.id}`}
          id={profile.id}
          title={profile.title}
          imageUrl={profile.imageUrl}
          description={profile.description}
        />
      ))}
    </>
  );
};

const ProfileCardsFallback = () => {
  return (
    <>
      {profiles.map((profile) => (
        <ProfileCardPlaceholder
          key={`profile_placeholder_${profile.id}`}
          title={profile.title}
          description={profile.description}
        />
      ))}
    </>
  );
};

const ProfileSection = () => {
  return (
    <section className="flex flex-col content-start _container _tracking-base pb-[60px] lg:pb-[110px]">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.5] mt-[60px] lg:mt-[120px]">
        Snap photos and share like <br className="hidden lg:inline" />
        never before
      </h2>
      {/* Suspense는 DOM 노드를 만들지 않아, 그리드 컨테이너를 셸에 남긴 채 카드만 스트리밍할 수 있다 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-[40px] lg:mt-[70px] gap-[20px]">
        <Suspense fallback={<ProfileCardsFallback />}>
          <ProfileCards />
        </Suspense>
      </div>
    </section>
  );
};

export default ProfileSection;
