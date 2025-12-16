import React, { useState } from 'react';
import axios from 'axios';

const UpdateProduct = () => {
    // State for the product name we want to update
    const [productName, setProductName] = useState('');
    
    // State for the new data to update
    const [formData, setFormData] = useState({
        productCategory: '',
        unitsSold: 0,
        returns: 0,
        revenue: 0,
        customerRating: 1,
        stockLevel: 0,
        season: 'Spring',
        trendScore: 0
    });
    
    const [message, setMessage] = useState('');

    // Handle changes in update form fields
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle update submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            // Combine productName with update data
            const updateData = { 
                productName,  // Product to update
                ...formData   // New data
            };
            
            // Send update request to backend
            const response = await axios.post('http://localhost:5000/api/products/update', updateData);
            
            setMessage('✅ Product updated successfully!');
            
            // Optional: Clear form after successful update
            setProductName('');
            setFormData({
                productCategory: '',
                unitsSold: 0,
                returns: 0,
                revenue: 0,
                customerRating: 1,
                stockLevel: 0,
                season: 'Spring',
                trendScore: 0
            });
            
        } catch (error) {
            setMessage('❌ Error updating product: ' + error.response.data.message);
        }
    };

    return (
        <div className="component">
            <h2>Update Product</h2>
            
            <form onSubmit={handleSubmit}>
                {/* Input for product name to identify which product to update */}
                <input 
                    type="text" 
                    placeholder="Enter Product Name to Update" 
                    value={productName} 
                    onChange={(e) => setProductName(e.target.value)} 
                    required 
                />
                
                <h4>New Product Details:</h4>
                
                {/* Fields for new data - similar to Add Product but not required */}
                <input 
                    type="text" 
                    name="productCategory" 
                    placeholder="New Product Category" 
                    value={formData.productCategory} 
                    onChange={handleChange} 
                />
                
                <input 
                    type="number" 
                    name="unitsSold" 
                    placeholder="New Units Sold" 
                    value={formData.unitsSold} 
                    onChange={handleChange} 
                />
                
                <input 
                    type="number" 
                    name="returns" 
                    placeholder="New Returns" 
                    value={formData.returns} 
                    onChange={handleChange} 
                />
                
                <input 
                    type="number" 
                    name="revenue" 
                    placeholder="New Revenue" 
                    value={formData.revenue} 
                    onChange={handleChange} 
                />
                
                <input 
                    type="number" 
                    name="customerRating" 
                    placeholder="New Customer Rating" 
                    min="1" 
                    max="5" 
                    value={formData.customerRating} 
                    onChange={handleChange} 
                />
                
                <input 
                    type="number" 
                    name="stockLevel" 
                    placeholder="New Stock Level" 
                    value={formData.stockLevel} 
                    onChange={handleChange} 
                />
                
                <select name="season" value={formData.season} onChange={handleChange}>
                    <option value="Spring">Spring</option>
                    <option value="Summer">Summer</option>
                    <option value="Fall">Fall</option>
                    <option value="Winter">Winter</option>
                </select>
                
                <input 
                    type="number" 
                    name="trendScore" 
                    placeholder="New Trend Score" 
                    min="0" 
                    max="10" 
                    value={formData.trendScore} 
                    onChange={handleChange} 
                />
                
                <button type="submit">Update Product</button>
            </form>
            
            {message && <p className="message">{message}</p>}
        </div>
    );
};

export default UpdateProduct;