export function ProductSkeletonOverlay() {
  return (
    <div
      aria-hidden="true"
      className="product-skeleton"
      data-testid="product-skeleton"
    >
      <span className="product-skeleton__line product-skeleton__line--title" />
      <span className="product-skeleton__line product-skeleton__line--copy" />
      <span className="product-skeleton__line product-skeleton__line--copy-short" />
      <span className="product-skeleton__line product-skeleton__line--feature" />
      <span className="product-skeleton__line product-skeleton__line--feature" />
      <span className="product-skeleton__line product-skeleton__line--feature-short" />
    </div>
  );
}
