import React, { useState } from 'react';
import axios from 'axios';

const RatingFilter = () => {
    const [season, setSeason] = useState('Spring');
    const [condition, setCondition] = useState('greater');
    const [ratingValue, setRatingValue] = useState(3);
    const [products, setProducts] = useState([]);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.get('http://localhost:5000/api/products/rating', {
                params: { season, condition, value: ratingValue }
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
            <h2>Filter Products by Customer Rating</h2>
            <form onSubmit={handleSubmit}>
                <select value={season} onChange={(e) => setSeason(e.target.value)} required>
                    <option value="Spring">Spring</option>
                    <option value="Summer">Summer</option>
                    <option value="Fall">Fall</option>
                    <option value="Winter">Winter</option>
                </select>
                <select value={condition} onChange={(e) => setCondition(e.target.value)} required>
                    <option value="greater">Greater Than</option>
                    <option value="less">Less Than</option>
                    <option value="equal">Equal To</option>
                </select>
                <input 
                    type="number" 
                    min="1" 
                    max="5" 
                    step="0.1"
                    placeholder="Rating Value" 
                    value={ratingValue} 
                    onChange={(e) => setRatingValue(e.target.value)} 
                    required 
                />
                <button type="submit">Filter Products</button>
            </form>
            {message && <p>{message}</p>}
            {products.length > 0 && (
                <div className="results">
                    <h3>Filtered Products:</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Product Name</th>
                                <th>Category</th>
                                <th>Rating</th>
                                <th>Season</th>
                                <th>Units Sold</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product, index) => (
                                <tr key={index}>
                                    <td>{product.productName}</td>
                                    <td>{product.productCategory}</td>
                                    <td>{product.customerRating}</td>
                                    <td>{product.season}</td>
                                    <td>{product.unitsSold}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default RatingFilter;