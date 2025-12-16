import React, { useState } from 'react';
import axios from 'axios';

const DeleteProduct = () => {
    // State for product name to delete
    const [productName, setProductName] = useState('');
    const [message, setMessage] = useState('');

    // Handle delete submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            // Send delete request with product name in request body
            const response = await axios.post('http://localhost:5000/api/products/delete', { 
                productName 
            });
            
            setMessage('✅ Product deleted successfully!');
            setProductName(''); // Clear input after success
            
        } catch (error) {
            setMessage('❌ Error deleting product: ' + error.response.data.message);
        }
    };

    return (
        <div className="component">
            <h2>Delete Product</h2>
            
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder="Enter Product Name to Delete" 
                    value={productName} 
                    onChange={(e) => setProductName(e.target.value)} 
                    required 
                />
                <button type="submit" className="delete-btn">Delete Product</button>
            </form>
            
            {message && <p className="message">{message}</p>}
        </div>
    );
};

export default DeleteProduct;