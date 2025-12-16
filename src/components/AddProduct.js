// Import React hooks for state management
import React, { useState } from 'react';
// Axios for making API calls to our backend
import axios from 'axios';

// AddProduct component for adding new fashion products
const AddProduct = () => {
    // State to manage form data - holds all input values
    const [formData, setFormData] = useState({
        productCategory: '',
        productName: '',
        unitsSold: 0,
        returns: 0,
        revenue: 0,
        customerRating: 1,
        stockLevel: 0,
        season: 'Spring',
        trendScore: 0
    });

    // State for showing success/error messages
    const [message, setMessage] = useState('');

    // Handle input changes - updates formData when user types
    const handleChange = (e) => {
        setFormData({
            ...formData, // Keep existing data
            [e.target.name]: e.target.value // Update only the changed field
        });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent page refresh
        
        try {
            // Send POST request to backend API
            const response = await axios.post('http://localhost:5000/api/products', formData);
            
            // Show success message
            setMessage('✅ Product added successfully!');
            
            // Reset form to empty values
            setFormData({
                productCategory: '',
                productName: '',
                unitsSold: 0,
                returns: 0,
                revenue: 0,
                customerRating: 1,
                stockLevel: 0,
                season: 'Spring',
                trendScore: 0
            });
            
        } catch (error) {
            // Show error message if API call fails
            setMessage('❌ Error adding product: ' + error.response.data.message);
        }
    };

    return (
        <div className="component">
            <h2>Add New Product</h2>
            
            {/* Product Form */}
            <form onSubmit={handleSubmit}>
                {/* Text input for Product Category */}
                <input 
                    type="text" 
                    name="productCategory" 
                    placeholder="Product Category (e.g., Dresses, Shoes)" 
                    value={formData.productCategory} 
                    onChange={handleChange} 
                    required 
                />
                
                {/* Text input for Product Name */}
                <input 
                    type="text" 
                    name="productName" 
                    placeholder="Product Name" 
                    value={formData.productName} 
                    onChange={handleChange} 
                    required 
                />
                
                {/* Number input for Units Sold */}
                <input 
                    type="number" 
                    name="unitsSold" 
                    placeholder="Units Sold" 
                    value={formData.unitsSold} 
                    onChange={handleChange} 
                    min="0"
                    required 
                />
                
                {/* Number input for Returns */}
                <input 
                    type="number" 
                    name="returns" 
                    placeholder="Returns" 
                    value={formData.returns} 
                    onChange={handleChange} 
                    min="0"
                    required 
                />
                
                {/* Number input for Revenue */}
                <input 
                    type="number" 
                    name="revenue" 
                    placeholder="Revenue ($)" 
                    value={formData.revenue} 
                    onChange={handleChange} 
                    min="0"
                    step="0.01"
                    required 
                />
                
                {/* Number input for Customer Rating with min/max limits */}
                <input 
                    type="number" 
                    name="customerRating" 
                    placeholder="Customer Rating (1-5)" 
                    min="1" 
                    max="5" 
                    value={formData.customerRating} 
                    onChange={handleChange} 
                    required 
                />
                
                {/* Number input for Stock Level */}
                <input 
                    type="number" 
                    name="stockLevel" 
                    placeholder="Stock Level" 
                    value={formData.stockLevel} 
                    onChange={handleChange} 
                    min="0"
                    required 
                />
                
                {/* Dropdown for Season selection */}
                <select name="season" value={formData.season} onChange={handleChange} required>
                    <option value="Spring">Spring</option>
                    <option value="Summer">Summer</option>
                    <option value="Fall">Fall</option>
                    <option value="Winter">Winter</option>
                </select>
                
                {/* Number input for Trend Score */}
                <input 
                    type="number" 
                    name="trendScore" 
                    placeholder="Trend Score (0-10)" 
                    min="0" 
                    max="10" 
                    value={formData.trendScore} 
                    onChange={handleChange} 
                    required 
                />
                
                {/* Submit button */}
                <button type="submit">Add Product</button>
            </form>
            
            {/* Display success/error messages */}
            {message && <p className="message">{message}</p>}
        </div>
    );
};

export default AddProduct;