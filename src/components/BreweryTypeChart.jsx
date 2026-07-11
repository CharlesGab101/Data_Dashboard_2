import { BarChart, Pie, PieChart, Cell, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

const BreweryBarChart = ({ breweries }) => {
    console.log("BreweryBarChart received breweries:", breweries);
    
    const allTypes = breweries.map((brewery) => brewery.brewery_type);

    const microCount = allTypes.filter((type) => type === 'micro').length;
    const brewpubCount = allTypes.filter((type) => type === 'brewpub').length;
    const largeCount = allTypes.filter((type) => type === 'large').length;
    const nanoCount = allTypes.filter((type) => type === 'nano').length;
    const regionalCount = allTypes.filter((type) => type === 'regional').length;
    const planningCount = allTypes.filter((type) => type === 'planning').length;
    const barCount = allTypes.filter((type) => type === 'bar').length;
    const contractCount = allTypes.filter((type) => type === 'contract').length;
    const proprietorCount = allTypes.filter((type) => type === 'proprietor').length;
    const closedCount = allTypes.filter((type) => type === 'closed').length;

    //e.g Key Value pair for chart data
    const chartData = [
    { name: 'Micro', count: microCount },
    { name: 'Brewpub', count: brewpubCount },
    { name: 'Large', count: largeCount },
    { name: 'Nano', count: nanoCount}, 
    { name: 'Regional', count: regionalCount},
    { name: 'Planning', count: planningCount}, 
    { name: 'Bar', count: barCount},
    { name: 'Contract', count: contractCount}, 
    { name: 'Proprietor', count: proprietorCount},
    { name: 'Closed', count: closedCount}
    ];

    console.log("Chart Counts:", { microCount, brewpubCount, largeCount });
    console.log("Chart Data:", chartData);
    return (
    <div className="charts_container">
      <h3>
        Brewery Types Distribution
      </h3>
      
      <div style={{ width: '100%', height: '100%', flex: 1 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444444" />
            
            <XAxis dataKey="name" stroke="#ffffff" />
            <YAxis stroke="#ffffff" />
            
            <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', color: '#fff' }} />
            
            <Bar dataKey="count" fill="#4fa8ff" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const BreweryPieChart = ({ breweries }) => {
    
    const allWebsites = breweries.map((brewery) => brewery.website_url);
    const hasWebsites = allWebsites.filter((url) => url && url.trim !== '').length;
    const noWebsite = allWebsites.length - hasWebsites;

    const chartData = [
    { name: 'Has Website', count: hasWebsites },
    { name: 'No Website', count: noWebsite }
    ];

    const COLORS = ['#4fa8ff', '#ff5c5c'];

    return (
        <div className="pie-chart">
            <h3>
                Website Availability
            </h3>

            <PieChart width={300} height={220}>
                <Pie
                    data={chartData}
                    dataKey="count"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    isAnimationActive={true}
                >

                {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>
        </div>
    )
}

export { BreweryBarChart, BreweryPieChart };
export default BreweryBarChart;