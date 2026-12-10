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
  return (
    <div className="image-comparison">
      <figure>
        <figcaption>Before</figcaption>
        <img src={before} alt={`${title} before improvements`} />
      </figure>

      <figure>
        <figcaption>After</figcaption>
        <img src={after} alt={`${title} after improvements`} />
      </figure>
    </div>
  );
}
