import { connection } from 'next/server';

import { Card } from '~components/common/atom/Card';
import { profiles } from '~data/profiles';
import { shuffleArray } from '~lib/utils';

type ProfileCardProps = {
  id: number;
  title: string;
  imageUrl: string;
  description: string;
};

const ProfileCard = ({ id, title, imageUrl, description }: ProfileCardProps) => {
  return (
    <Card>
      <Card.Image src={imageUrl} alt={`profile-${id}`} width={108} height={108} />
      <Card.Title className="font-montserrat font-bold text-2xl leading-[36px] mt-[40px]">
        {title}
      </Card.Title>
      <Card.Content>
        <p className="font-montserrat text-lg leading-[30px] text-black-text mt-[24px]">
          {description}
        </p>
        <button className="text-lg font-bold leading-[30px] text-blue-link hover:text-blue-hover mt-[24px]">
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
    <section className="flex flex-col content-start px-20  _tracking-base pb-[110px]">
      <h2 className="text-5xl font-normal leading-[1.5] mt-[120px]">
        Snap photos and share like <br />
        naver before
      </h2>
      <div className="flex mt-[70px] gap-[20px]">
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
