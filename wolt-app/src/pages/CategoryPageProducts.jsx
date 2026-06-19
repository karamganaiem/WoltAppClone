import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

function CategoryPageProducts() {
    const { categoryName } = useParams();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        // Fetch all restaurants to get all product lists
        fetch('http://localhost:3000/api/restaurants')
            .then(res => res.json())
            .then(async (restaurants) => {
                const allProducts = [];
                // Fetch products for every restaurant
                for (let rest of restaurants) {
                    const res = await fetch(`http://localhost:3000/api/restaurants/${rest.id}/products`);
                    const items = await res.json();
                    allProducts.push(...items);
                }
                // Filter by the requested category
                setProducts(allProducts.filter(p => p.category === categoryName));
            });
    }, [categoryName]);

    return (
        <div className="home-container">
            <h1 className="section-title">Explore {categoryName}</h1>
            <div className="grid-layout">
                {products.map(prod => (
                    <ProductCard key={prod.id} data={prod} />
                ))}
            </div>
        </div>
    );
}
export default CategoryPageProducts;