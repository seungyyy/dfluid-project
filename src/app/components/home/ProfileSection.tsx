import { connection } from 'next/server';

import { Card } from '~components/common/atom/Card';
import { profiles } from '~data/profiles';
import { shuffleArray } from '~lib/utils';

type ProfileCardProps = {
  id: number;
  title: string;
  imageUrl: string;
  description: string;
  className?: string;
};

const ProfileCard = ({ id, title, imageUrl, description, className }: ProfileCardProps) => {
  return (
    <Card className={className}>
      <Card.Image src={imageUrl} alt={`profile-${id}`} width={108} height={108} />
      <Card.Title>{title}</Card.Title>
      <Card.Content>
        <p>{description}</p>
        <button>LEARN MORE</button>
      </Card.Content>
    </Card>
  );
};

const ProfileSection = async () => {
  await connection();
  const randomProfile = shuffleArray(profiles);

  return (
    <section className="flex flex-col content-start px-20">
      <h2 className="text-5xl font-normal leading-[1.5] tracking-[-0.015em] mt-[120px]">
        Snap photos and share like <br />
        naver before
      </h2>
      <div className="flex mt-[70px]">
        {randomProfile.map((profile, index) => (
          <ProfileCard
            className={randomProfile.length - 1 !== index ? '' : 'mr-[20px]'}
            key={profile.id}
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
