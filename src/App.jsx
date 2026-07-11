import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom';
import './App.css'
import Details from './components/Details';
import { BreweryBarChart, BreweryPieChart } from './components/BreweryTypeChart'

function App() {
  const [breweries, setBreweries] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedState, setSelectedState] = useState("");

  useEffect(() => {
    const fetchBreweries = async () => {
      try {
        const response = await fetch("https://api.openbrewerydb.org/v1/breweries?per_page=100");
        const data = await response.json();
        setBreweries(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchBreweries();
  }, []);

  const filteredBreweries = breweries.filter((brewery) => {
    const matchesSearch = brewery.name?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false;
    const matchesState = selectedState === "" || brewery.state_province === selectedState;

    return matchesSearch && matchesState;
  });

  const totalStops = breweries.length;
  const stopsWithWebsites = breweries.filter((b) => b.website_url).length;
  const uniqueStatesCount = new Set(breweries.map((b) => b.state_province)).size;

  const searchBar = (value) => {
    setSearchQuery(value);
  };

  const selected = (value) => {
    setSelectedState(value);
  };

  return (
    <div className="dashboard-container">
      <div className="title">
                <h1>Road Trip to Brewery</h1>
      </div>
       <div className="stats-row">
                  <div className="card"><h3>Total Pitstops</h3><p>{totalStops}</p></div>
                  <div className="card"><h3>Websites</h3><p>{stopsWithWebsites}</p></div>
                  <div className="card"><h3>States Explored</h3><p>{uniqueStatesCount}</p></div>
        </div>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <div className="title-dashboard">
                <h1>Dashboard</h1>
              </div>
              <div className="content">
               
                <div className="search_controls">
                  <input
                    type="text"
                    placeholder="Search by name..."
                    value={searchQuery}
                    onChange={(e) => searchBar(e.target.value)}
                  />
                  <select value={selectedState} onChange={(e) => selected(e.target.value)}>
                    <option value="">All States</option>
                    <option value="California">California</option>
                    <option value="Oregon">Oregon</option>
                    <option value="New York">New York</option>
                    <option value="Texas">Texas</option>
                    <option value="Colorado">Colorado</option>
                    <option value="Florida">Florida</option>
                    <option value="Washington">Washington</option>
                    <option value="Illinois">Illinois</option>
                    <option value="Pennsylvania">Pennsylvania</option>
                    <option value="Ohio">Ohio</option>
                    <option value="Michigan">Michigan</option>
                    <option value="Georgia">Georgia</option>
                    <option value="North Carolina">North Carolina</option>
                    <option value="Virginia">Virginia</option>
                    <option value="Arizona">Arizona</option>
                    <option value="Massachusetts">Massachusetts</option>
                    <option value="Tennessee">Tennessee</option>
                    <option value="Indiana">Indiana</option>
                    <option value="Missouri">Missouri</option>
                    <option value="Wisconsin">Wisconsin</option>
                    <option value="Minnesota">Minnesota</option>
                    <option value="South Carolina">South Carolina</option>
                    <option value="Alabama">Alabama</option>
                    <option value="Kentucky">Kentucky</option>
                    <option value="Louisiana">Louisiana</option>
                    <option value="Oklahoma">Oklahoma</option>
                    <option value="Connecticut">Connecticut</option>
                    <option value="Iowa">Iowa</option>
                    <option value="Arkansas">Arkansas</option>
                    <option value="Mississippi">Mississippi</option>
                    <option value="Kansas">Kansas</option>
                    <option value="Utah">Utah</option>
                    <option value="Nevada">Nevada</option>
                    <option value="New Jersey">New Jersey</option>
                    <option value="New Mexico">New Mexico</option>
                    <option value="Nebraska">Nebraska</option>
                    <option value="West Virginia">West Virginia</option>
                    <option value="Idaho">Idaho</option>
                    <option value="Hawaii">Hawaii</option>
                    <option value="Maine">Maine</option>
                    <option value="New Hampshire">New Hampshire</option>
                    <option value="Montana">Montana</option>
                    <option value="Rhode Island">Rhode Island</option>
                    <option value="Delaware">Delaware</option>
                    <option value="South Dakota">South Dakota</option>
                    <option value="North Dakota">North Dakota</option>
                    <option value="Alaska">Alaska</option>
                    <option value="Vermont">Vermont</option>
                    <option value="Wyoming">Wyoming</option>
                  </select>
                  <div className="list">
                    <table>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>State</th>
                          <th>Phone</th>
                          <th>Website</th>
                          <th>Details</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredBreweries?.map((brew) => (
                          <tr key={brew.id}>
                            <td className="tag_name">
                              <strong>{brew.name}</strong>
                            </td>
                            <td className="tag_location">
                              <span>📍 {brew.state_province}</span>
                            </td>
                            <td className="tag_contact">
                              <span>📞 {brew.phone || "No Phone Listed"}</span>
                            </td>
                            <td className="tag_url">
                              {brew.website_url ? (
                                <a href={brew.website_url} target="_blank" rel="noopener noreferrer">
                                  {brew.website_url}
                                </a>
                              ) : (
                                <a>N/A</a>
                              )}
                            </td>
                            <td className="tag_details">
                              <nav>
                                <Link to={`/details/${brew.id}`}>
                                  <span>📎</span>
                                </Link>
                              </nav>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="charts">
                        <BreweryBarChart breweries={filteredBreweries} /> 
                        <BreweryPieChart breweries={filteredBreweries} />
                  </div>
                </div>
              </div>
            </>
          }
        />
        <Route path="/details/:id" element={<Details breweries ={filteredBreweries}/>} />
        <Route path="*" element={<div className="content"><p>Page not found</p><Link to="/">Go back home</Link></div>} />
      </Routes>
    </div>
  )
}

export default App
