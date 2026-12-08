import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  actions?: ReactNode;
  note?: ReactNode;
  image: string;
  imageAlt: string;
  // The picture's real pixel size, so the browser reserves the right box before it loads.
  imageWidth: number;
  imageHeight: number;
  imageSide?: "left" | "right";
};

// The top of a page: text on one side, a picture on the other. The text slides in from its own
// side, the picture slides in from the opposite side and then floats gently. The motion is in globals.css.
export default function PageHero({
  eyebrow,
  title,
  text,
  actions,
  note,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  imageSide = "right",
}: PageHeroProps) {
  return (
    <section className={imageSide === "left" ? "page-hero is-image-left" : "page-hero"}>
      <div className="wrap page-hero-grid">
        <div className="page-hero-copy">
          {eyebrow ? <p className="page-hero-eyebrow">{eyebrow}</p> : null}
          <h1>{title}</h1>
          {text ? <p className="lead muted">{text}</p> : null}
          {actions ? <div className="actions page-hero-actions">{actions}</div> : null}
          {note ? <p className="page-hero-note">{note}</p> : null}
        </div>
        <div className="page-hero-visual">
          <span className="page-hero-glow" aria-hidden="true" />
          <img className="page-hero-shot" src={image} alt={imageAlt} width={imageWidth} height={imageHeight} />
        </div>
      </div>
    </section>
  );
}
