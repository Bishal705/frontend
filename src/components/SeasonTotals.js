import React, { useState } from 'react';
import axios from 'axios';

const SeasonTotals = () => {
    const [season, setSeason] = useState('Spring');
    const [totals, setTotals] = useState(null);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.get(`http://localhost:5000/api/season-totals/${season}`);
            setTotals(response.data.data);
            setMessage('');
        } catch (error) {
            setMessage('Error fetching totals: ' + error.response.data.message);
            setTotals(null);
        }
    };

    return (
        <div className="component">
            <h2>Season Totals</h2>
            <form onSubmit={handleSubmit}>
                <select value={season} onChange={(e) => setSeason(e.target.value)} required>
                    <option value="Spring">Spring</option>
                    <option value="Summer">Summer</option>
                    <option value="Fall">Fall</option>
                    <option value="Winter">Winter</option>
                </select>
                <button type="submit">Get Totals</button>
            </form>
            {message && <p>{message}</p>}
            {totals && (
                <div className="results">
                    <h3>Totals for {season}:</h3>
                    <p>Total Units Sold: {totals.totalUnitsSold}</p>
                    <p>Total Returns: {totals.totalReturns}</p>
                    <p>Total Revenue: ${totals.totalRevenue}</p>
                </div>
            )}
        </div>
    );
};

export default SeasonTotals;