import { connection } from 'next/server';

import { Card } from '~components/common/atom/Card';
import { profiles } from '~data/profiles';
import { shuffleArray } from '~lib/utils';

type ProfileCardProps = {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
};

const ProfileCard = ({ id, title, imageUrl, description }: ProfileCardProps) => {
  return (
    <Card>
      <Card.Image src={imageUrl} alt={`profile-${id}`} width={108} height={108} />
      <Card.Title className="font-montserrat font-bold text-xl lg:text-2xl leading-[1.5] mt-[40px]">
        {title}
      </Card.Title>
      <Card.Content>
        <p className="font-montserrat text-base leading-[26px] lg:text-lg lg:leading-[30px] text-black-text mt-[24px]">
          {description}
        </p>
        <button className="text-base leading-[26px] lg:text-lg lg:leading-[30px] font-bold text-blue-link hover:text-blue-hover mt-[24px] cursor-pointer">
          LEARN MORE
        </button>
      </Card.Content>
    </Card>
  );
};

const ProfileSection = async () => {
  await connection();
  const randomProfile = shuffleArray(profiles);

  return (
    <section className="flex flex-col content-start _container _tracking-base pb-[60px] lg:pb-[110px]">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.5] mt-[60px] lg:mt-[120px]">
        Snap photos and share like <br className="hidden lg:inline" />
        naver before
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-[40px] lg:mt-[70px] gap-[20px]">
        {randomProfile.map((profile, index) => (
          <ProfileCard
            key={`profile_${profile.id}_index`}
            id={profile.id}
            title={profile.title}
            imageUrl={profile.imageUrl}
            description={profile.description}
          />
        ))}
      </div>
    </section>
  );
};

export default ProfileSection;
