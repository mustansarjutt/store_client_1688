import NoProduct from './NoProduct';
import ProductCard from './ProductCard';

export default function ProductGrid({ products }) {
  
  if (products.length === 0) return <NoProduct />;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
      {products.map(product => (
        <div key={product.id}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
};