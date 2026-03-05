const ProductSkeleton = () => {
  return (
    <div className="bg-card rounded-xl overflow-hidden shadow-card animate-pulse">
      <div className="aspect-square bg-muted" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-muted rounded w-3/4" />
        <div className="h-5 bg-muted rounded w-1/3" />
        <div className="h-10 bg-muted rounded" />
      </div>
    </div>
  );
};

export default ProductSkeleton;
