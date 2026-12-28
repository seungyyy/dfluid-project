import NewLetterSection from '~components/home/NewLetterSection';
import PlaceSection from '~components/home/PlaceSection';
import ProfileSection from '~components/home/ProfileSection';

export default async function Home() {
  return (
    <main className="flex flex-col">
      <ProfileSection />
      <NewLetterSection />
      <PlaceSection />
    </main>
  );
}
