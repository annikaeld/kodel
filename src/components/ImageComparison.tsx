import { useId, useRef } from "react";

type ImageComparisonProps = {
  before: string;
  after: string;
  title: string;
};

export default function ImageComparison({
  before,
  after,
  title,
}: ImageComparisonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <div className="image-comparison">
        <button
          type="button"
          className="comparison-trigger"
          onClick={() => dialogRef.current?.showModal()}
          aria-label={`View before and after comparison: ${title}`}
        >
          <div className="comparison-thumbnails">
            <figure>
              <figcaption>Before</figcaption>
              <img src={before} alt="" loading="lazy" />
            </figure>

            <figure>
              <figcaption>After</figcaption>
              <img src={after} alt="" loading="lazy" />
            </figure>
          </div>

          <span className="comparison-action">
            View comparison <span aria-hidden="true">↗</span>
          </span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className="comparison-dialog"
        aria-labelledby={titleId}
      >
        <div className="comparison-dialog-header">
          <h3 id={titleId}>{title}</h3>

          <button
            type="button"
            className="comparison-close"
            onClick={() => dialogRef.current?.close()}
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="comparison-full">
          <figure>
            <figcaption>Before</figcaption>
            <img src={before} alt={`${title} before improvements`} />
          </figure>

          <figure>
            <figcaption>After</figcaption>
            <img src={after} alt={`${title} after improvements`} />
          </figure>
        </div>
      </dialog>
    </>
  );
}
