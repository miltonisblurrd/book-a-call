"use client";

import type { Testimonial } from "@/data/testimonials";
import { useEffect, useState } from "react";

const DURATION = 500;

type TestimonialsSliderProps = {
  items: Testimonial[];
};

export default function TestimonialsSlider({ items }: TestimonialsSliderProps) {
  const count = items.length;
  const slides = count > 1 ? [items[count - 1], ...items, items[0]] : items;
  const [index, setIndex] = useState(count > 1 ? 1 : 0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    if (animate) return;
    const frame = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(frame);
  }, [animate]);

  const go = (direction: number) => {
    if (!animate || count < 2) return;
    setIndex((current) => current + direction);
  };

  const onTransitionEnd = () => {
    if (count < 2) return;
    if (index === 0) {
      setAnimate(false);
      setIndex(count);
    } else if (index === slides.length - 1) {
      setAnimate(false);
      setIndex(1);
    }
  };

  const shift = (index * 100) / slides.length;

  return (
    <div className="testimonials-slider">
      <div className="testimonials-mask">
        <div
          className="testimonials-track"
          onTransitionEnd={onTransitionEnd}
          style={{
            width: `${slides.length * 100}%`,
            transform: `translateX(-${shift}%)`,
            transition: animate ? `transform ${DURATION}ms ease` : "none",
          }}
        >
          {slides.map((testimonial, slideIndex) => (
            <div
              key={`${testimonial.name}-${slideIndex}`}
              className="testimonials-slide"
              style={{ width: `${100 / slides.length}%` }}
            >
              <div className="wrapper-blue testimonials-card u-scroll-none">
                <div className="wrapper-blue-header u-p-20-around">
                  <div className="wrapper-header u-mb-0">
                    <img
                      src={testimonial.avatar}
                      loading="lazy"
                      alt=""
                      className="image-header"
                    />
                    <p className="text-paragraph u-extra-bold u-text-white u-mb-0 u-mr-2">
                      {testimonial.name}
                    </p>
                    {testimonial.logo ? (
                      <>
                        <div className="line-divider-vertical u-bg-white" />
                        <img
                          src={testimonial.logo.src}
                          loading="lazy"
                          sizes={testimonial.logo.sizes}
                          srcSet={testimonial.logo.srcSet}
                          alt=""
                          className={
                            testimonial.logo.cover
                              ? "image-blurrd testimonial-logo u-cover"
                              : "image-blurrd testimonial-logo"
                          }
                        />
                      </>
                    ) : null}
                  </div>
                </div>
                <p
                  className="text-paragraph u-text-gray u-margin-20-around"
                  dangerouslySetInnerHTML={{ __html: testimonial.quoteHtml }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      {count > 1 ? (
        <>
          <button
            type="button"
            className="left-arrow"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
          >
            <div className="text-paragraph">[previous</div>
          </button>
          <button
            type="button"
            className="right-arrow"
            onClick={() => go(1)}
            aria-label="Next testimonial"
          >
            <div className="text-paragraph">next]</div>
          </button>
        </>
      ) : null}
    </div>
  );
}
