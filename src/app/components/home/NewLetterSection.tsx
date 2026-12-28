import { ssrImagefetch } from 'src/utils/handler';
import { NewsletterForm } from '~components/home/NewsletterForm';

const NewLetterSection = async () => {
  const imageResult = await ssrImagefetch(`/photos/${process.env.NEXT_PUBLIC_IMAGE_ID}`);

  return (
    <section
      className="min-h-[740px] py-[60px] lg:py-0 flex flex-col items-center justify-center bg-cover bg-center text-white _tracking-base bg-black-bg_overlay bg-blend-multiply"
      style={{ backgroundImage: `url(${imageResult?.urls?.full})` }}
    >
      <div className="_container mt-[40px] lg:mt-[152px]">
        <h3 className="font-montserrat text-xl lg:text-2xl font-bold leading-[1.5]">
          Sed ut perspiciatis unde omnis
        </h3>
        {/* hr 선 border bottom으로 처리  */}
        <p className="font-montserrat text-base leading-[26px] lg:text-lg lg:leading-[30px] mt-[23px] pb-[32px] border-b-1 border-black-hr text-black-bg_text">
          There are many variations of passages of Lorem Ipsum available, but the majority have
          suffered alteration in some form, by injected humour, or randomised words which don&apos;t
          look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need
          to be sure there isn&apos;t anything embarrassing hidden in the middle of text. All the
          Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary.
        </p>
        <p className="font-montserrat pt-[32px] text-sm leading-[22px] text-black-bg_sub">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
          laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore.
        </p>
      </div>
      <NewsletterForm />
    </section>
  );
};

export default NewLetterSection;
