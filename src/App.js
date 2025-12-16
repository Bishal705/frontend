// Import necessary React and routing components
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Import all the components we'll create
import AddProduct from './components/AddProduct';
import UpdateProduct from './components/UpdateProduct';
import DeleteProduct from './components/DeleteProduct';
import SeasonTotals from './components/SeasonTotals';
import FilterProduct from './components/FilterProduct';
import RatingFilter from './components/RatingFilter';

// Import CSS for styling
import './App.css';

// Main App component - this is the root of our application
function App() {
    return (
        // Router enables navigation between different pages
        <Router>
            <div className="App">
                {/* Navigation Bar */}
                <nav className="navbar">
                    <h1>Fashion Shop Management System</h1>
                    <ul className="nav-links">
                        {/* Links to different components/pages */}
                        <li><Link to="/add">Add Product</Link></li>
                        <li><Link to="/update">Update Product</Link></li>
                        <li><Link to="/delete">Delete Product</Link></li>
                        <li><Link to="/season-totals">Season Totals</Link></li>
                        <li><Link to="/filter-units">Filter by Units</Link></li>
                        <li><Link to="/filter-rating">Filter by Rating</Link></li>
                    </ul>
                </nav>

                {/* Main content area where components will be displayed */}
                <div className="content">
                    {/* Routes define which component to show for each URL path */}
                    <Routes>
                        {/* Default route shows Add Product */}
                        <Route path="/" element={<AddProduct />} />
                        {/* Individual routes for each component */}
                        <Route path="/add" element={<AddProduct />} />
                        <Route path="/update" element={<UpdateProduct />} />
                        <Route path="/delete" element={<DeleteProduct />} />
                        <Route path="/season-totals" element={<SeasonTotals />} />
                        <Route path="/filter-units" element={<FilterProduct />} />
                        <Route path="/filter-rating" element={<RatingFilter />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

export default App;