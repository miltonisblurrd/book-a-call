import { BUSINESS_TESTIMONIALS, TESTIMONIALS } from "@/data/testimonials";
import TestimonialsSlider from "@/components/TestimonialsSlider";

type TestimonialsSectionProps = {
  businessOnly?: boolean;
};

export default function TestimonialsSection({
  businessOnly = false,
}: TestimonialsSectionProps) {
  const items = businessOnly ? BUSINESS_TESTIMONIALS : TESTIMONIALS;

  return (
    <section className="section u-pt-0 home-band">
      <div className="container home">
        <div className="wrapper-orange">
          <h2 className="h2">Testimonials</h2>
        </div>
        <TestimonialsSlider items={items} />
      </div>
    </section>
  );
}
