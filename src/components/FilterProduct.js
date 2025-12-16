import React, { useState } from 'react';
import axios from 'axios';

const FilterProducts = () => {
    const [minUnitsSold, setMinUnitsSold] = useState(0);
    const [season, setSeason] = useState('Spring');
    const [products, setProducts] = useState([]);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.get('http://localhost:5000/api/products/filter', {
                params: { minUnitsSold, season }
            });
            setProducts(response.data.data);
            setMessage(`Found ${response.data.count} products`);
        } catch (error) {
            setMessage('Error filtering products: ' + error.response.data.message);
            setProducts([]);
        }
    };

    return (
        <div className="component">
            <h2>Filter Products by Units Sold</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="number" 
                    placeholder="Minimum Units Sold" 
                    value={minUnitsSold} 
                    onChange={(e) => setMinUnitsSold(e.target.value)} 
                    required 
                />
                <select value={season} onChange={(e) => setSeason(e.target.value)} required>
                    <option value="Spring">Spring</option>
                    <option value="Summer">Summer</option>
                    <option value="Fall">Fall</option>
                    <option value="Winter">Winter</option>
                </select>
                <button type="submit">Filter Products</button>
            </form>
            {message && <p>{message}</p>}
            {products.length > 0 && (
                <div className="results">
                    <h3>Top 10 Products:</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Product Name</th>
                                <th>Category</th>
                                <th>Units Sold</th>
                                <th>Revenue</th>
                                <th>Rating</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product, index) => (
                                <tr key={index}>
                                    <td>{product.productName}</td>
                                    <td>{product.productCategory}</td>
                                    <td>{product.unitsSold}</td>
                                    <td>${product.revenue}</td>
                                    <td>{product.customerRating}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default FilterProducts;