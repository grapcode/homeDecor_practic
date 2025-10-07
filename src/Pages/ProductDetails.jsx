import React from 'react';
import { useParams } from 'react-router';
import useProducts from '../hooks/useProducts';

const ProductDetails = () => {
  const { id } = useParams();
  const { products, loading } = useProducts();
  // console.log(products);
  const product = products.find((p) => String(p.id) === id);

  if (loading) return <p>Loading....</p>;
  const { name, image, category, price, description } = product || {};
  // 💥 add to wishlist
  const handleAddToWishList = () => {
    const existingList = JSON.parse(localStorage.getItem('wishlist'));
    // console.log(existingList);
    let updatedList = [];
    if (existingList) {
      const isDuplicate = existingList.some((p) => p.id === product.id);
      if (isDuplicate) return alert('Sorry vai');
      updatedList = [...existingList, product];
    } else {
      updatedList.push(product);
    }
    localStorage.setItem('wishlist', JSON.stringify(updatedList));
  };

  return (
    <div className="card bg-base-100 border border-gray-500 shadow-sm w-3/4 mx-auto ">
      <figure className="h-60 overflow-hidden">
        <img className="w-full" src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>Description: {description}</p>
        <p>Category: {category}</p>
        <p>Price: ${price}</p>
        <div className="card-actions justify-end">
          <button onClick={handleAddToWishList} className="btn btn-primary">
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
