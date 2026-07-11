
import { Link, useLocation, useParams } from 'react-router-dom';

const Details = ({breweries}) => {
    const { id } = useParams();
    const location = useLocation();
    const brewery = breweries?.find(brew => brew.id ===id);
    return (
        <div className="details-page">
            <div className="title-dashboard">
                <h1>Brewery Details</h1>
            </div>
            <div className="content">
                <Link to="/" className="back-link">← Back to dashboard</Link>
                {brewery ? (
                    <div className="card">
                        <h2>{brewery.name}</h2>
                        <p><strong>State:</strong> {brewery.state_province || 'N/A'}</p>
                        <p><strong>City:</strong> {brewery.city || 'N/A'}</p>
                        <p><strong>Street:</strong> {brewery.street || 'No Phone Listed'}</p>
                        <p><strong>Postal Code:</strong> {brewery.postal_code || 'N/A'}</p>
                        <p><strong>Brewery Type:</strong> {brewery.brewery_type}</p>
                        <p><strong>Latitude:</strong> {brewery.latitude || 'N/A'}</p>
                        <p><strong>Longitude:</strong> {brewery.longitude || 'N/A'}</p>
                    </div>
                ) : (
                    <p>No brewery details available for ID {id}.</p>    
                )}
            </div>
        </div>
    );
};

export default Details