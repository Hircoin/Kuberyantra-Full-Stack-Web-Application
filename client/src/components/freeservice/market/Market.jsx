
    // import * as React from 'react';
    // import { DataGridPremium, useGridApiRef, useKeepGroupedColumnsHidden } from '@mui/x-data-grid-premium';
    // // Importing useMovieData is not necessary if you're not using it anymore
    // // import { useMovieData } from '@mui/x-data-grid-generator';
    
    // const AiPortfolio = () => {
    //     // Assuming your data object looks something like this
    //     const rows = [
    //         { id: 1, company: 'Company A', revenue: 1000 },
    //         { id: 2, company: 'Company B', revenue: 1500 },
    //         { id: 3, company: 'Company A', revenue: 100 },
    //         // Add more rows as needed
    //     ];
    
    //     // Define your columns
    //     const columns = [
    //         { field: 'id', headerName: 'ID', width: 100 },
    //         { field: 'company', headerName: 'Company', width: 200 },
    //         { field: 'revenue', headerName: 'Revenue', width: 150 },
    //         // Add more columns as needed
    //     ];
    
    //     const apiRef = useGridApiRef();
    
    //     const initialState = useKeepGroupedColumnsHidden({
    //         apiRef,
    //         initialState: {
    //             rowGrouping: {
    //                 model: ['company'],
    //             },
    //         },
    //     });
    
    //     const onRowClick = React.useCallback(
    //         (params) => {
    //             const rowNode = apiRef.current.getRowNode(params.id);
    //             if (rowNode && rowNode.type === 'group') {
    //                 apiRef.current.setRowChildrenExpansion(params.id, !rowNode.childrenExpanded);
    //             }
    //         },
    //         [apiRef],
    //     );
    
    //     return (
    //         <div style={{ height: 400, width: '100%' }}>
    //             <DataGridPremium
    //                 rows={rows} // Pass your data to the rows prop
    //                 columns={columns} // Pass your columns definition to the columns prop
    //                 apiRef={apiRef}
    //                 initialState={initialState}
    //                 onRowClick={onRowClick}
    //             />
    //         </div>
    //     );
    // }
    
    // export default AiPortfolio;
    // Import React libraries
    // Import React libraries
    // Import React libraries
    // Import React libraries
    // Import React libraries
    // Import React libraries
    // Import React libraries




    import React, { useState, useCallback, useEffect} from 'react';
    import { useSpring, animated } from "react-spring";
    import Banner from '../../banner/Banner';
    import { Autocomplete, TextField } from "@mui/material";
    import { styled,Button } from '@mui/material';
    import { useNavigate,Link} from 'react-router-dom'; // Import useNavigate

    import './portfolioSection.css'; // Import CSS file

//     const EditButton = styled(Button)`
//     display: flex;
//     align-items: center;
//     border-radius: 15px;
//     background-color: none; 
// `;

const EditButton = styled(Button)`
display: flex;
align-items: center;
border-radius: 15px;
background-color: none; /* This line is causing the issue */
color: inherit; /* Ensuring the text color is inherited */
border: 1px solid transparent; /* Adding a border to maintain button appearance */
&:hover {
    border: 1px solid #000; /* Changing border color on hover */
}
`;


    // Define the DataGridPremium component
    function DataGridPremium({ rows, columns }) {
        const [selectedCompany, setSelectedCompany] = useState(null);
        const [portfoliosize, setportfoliosize] = useState(null);
        // Function to handle row click event
        const onRowClick = useCallback(
            (company, revenue) => {
                setSelectedCompany(selectedCompany === company ? null : company);
                
            },
            [selectedCompany]
        );
        


    
        // Extract unique company names
        const uniqueCompanies = [...new Set(rows.map(row => row.company))];
        
        const navigate = useNavigate(); // Get the navigate function from useNavigate hook
        // Function to render the DataGridPremium component
        return (
            
            <div className="data-grid-container">
                <table className="data-grid-table">
                    <tbody>
                        {uniqueCompanies.map(company => (
                            <React.Fragment key={company}>
                                <tr className="data-grid-row" onClick={() => onRowClick(company,rows.find(row => row.company === company).revenue)}>
                                    <td>{company}</td>
                                </tr>
                                {selectedCompany === company && rows.map(row => (
                                    row.company === company && (
                                        <tr key={row.id} className="data-grid-details-row">
                                            <>
                                            <td>{`${row.revenue}`}</td>
                                            
                                            {/* Pass the company to the onClick handler */}
                                            <td className="home-subscribe"><Link to={`/freewatch/?part=${row.revenue}`}><EditButton >VIEW</EditButton> </Link></td>
                                        
                                            </>
                                        </tr>
                                    )
                                ))}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }
    
    // Define your AiPortfolio component
    const Market = () => {
        // const [circles, setCircles] = useState([]);
    
        // useEffect(() => {
        //     // Initialize circles
        //     const initialCircles = Array.from({ length: 7 }, (_, index) => ({
        //     id: index,
        //     size: Math.random() * 300 + 150, // Random size between 50 and 100
        //     color: getRandomColor(), // Random color
        //     position: {
        //         x: Math.random() * window.innerWidth,
        //         y: Math.random() * window.innerHeight,
        //     },
        //     }));
        //     setCircles(initialCircles);
        
        //     // Set interval to update circles every 10 seconds
        //     const intervalId = setInterval(updateCircles, 100000);
        //     return () => clearInterval(intervalId);
        // }, []);
    
        // const updateCircles = () => {
        //     setCircles((prevCircles) => {
        //     return prevCircles.map((circle) => ({
        //         ...circle,
        //         position: {
        //         x: Math.random() * window.innerWidth,
        //         y: Math.random() * window.innerHeight,
        //         },
        //     }));
        //     });
        // };
        
        // const getRandomColor = () => {
        //     const letters = "0123456789ABCDEF";
        //     let color = "#";
        //     for (let i = 0; i < 6; i++) {
        //     color += letters[Math.floor(Math.random() * 16)];
        //     }
        //     return color;
        // };
    
        const [circles, setCircles] = useState([]);
    
        useEffect(() => {
            // Initialize circles
            const initialCircles = Array.from({ length: 150 }, (_, index) => ({
                id: index,
                size: Math.random() * (.5+.02)*25, // Random size between 150 and 450
                color: getRandomColor(), // Random color
                angle: Math.random() * Math.PI * 2, // Random initial angle
                speed: Math.random() * 0.005 + 0.001, // Random speed between 0.005 and 0.015
            }));
            setCircles(initialCircles);
        
            // Set interval to update circles every 10 milliseconds
            const intervalId = setInterval(updateCircles, 10);
            return () => clearInterval(intervalId);
        }, []);
        
        const updateCircles = () => {
            setCircles(prevCircles => 
                prevCircles.map(circle => {
                    const newAngle = circle.angle + circle.speed;
                    const centerX = window.innerWidth / 2;
                    const centerY = window.innerHeight / 2;
                    const radius = Math.min(centerX, centerY) * 0.8;
        
                    const newX = centerX + radius * Math.cos(newAngle);
                    const newY = centerY + radius * Math.sin(newAngle);
        
                    const newPosition = {
                        x: newX,
                        y: newY
                    };
        
                    return {
                        ...circle,
                        angle: newAngle,
                        position: newPosition
                    };
                })
            );
        };
        
        
        const getRandomColor = () => {
            const letters = "0123456789ABCDEF";
            let color = "#";
            for (let i = 0; i < 6; i++) {
                color += letters[Math.floor(Math.random() * 16)];
            }
            return color;
        };
    
    // Function to get a random direction
    
    
    
    
        const slideIn = useSpring({
            from: { transform: "translateY(100px)" },
            to: { transform: "translateY(0)" },
            config: { duration: 500 },
        });
        // Sample data
        const rows = [
            
            { id: 1, company: 'IMPORTENT', revenue: 'Global-markets'},
            { id: 2, company: 'IMPORTENT', revenue: 'US-Markets'},
            { id: 3, company: 'IMPORTENT', revenue: 'Big-Shark-Portfolios'},
            { id: 4, company: 'IMPORTENT', revenue: 'Indian-Indices' },
            { id: 5, company: 'IMPORTENT', revenue: 'Currencies' },
            { id: 6, company: 'IMPORTENT', revenue: 'CryptoCurrency' },
            { id: 7, company: 'IMPORTENT', revenue: 'Bonds' },
            { id: 8, company: 'IMPORTENT', revenue: 'Pre-Market' },
            { id: 9, company: 'Research', revenue: 'Advice' },
            { id: 10, company: 'Research', revenue: 'Broker-Research' },
            { id: 11, company: 'Research', revenue: 'Technicals' },
            { id: 12, company: 'Stock-Action', revenue: 'All-Stats' },
            { id: 13, company: 'Stock-Action', revenue: 'Top-Gainers' },
            { id: 14, company: 'Stock-Action', revenue: 'Top-Losers' },
            { id: 15, company: 'Stock-Action', revenue: "Only-Buyers" },
            { id: 16, company: 'Stock-Action', revenue: 'Only-Sellers' },
            { id: 17, company: 'Stock-Action', revenue: '52-Week-High' },
            { id: 18, company: 'Stock-Action', revenue: '52-Week-Low' },
            { id: 19, company: 'Stock-Action', revenue: 'Price-Shockers' },
            { id: 20, company: 'Stock-Action', revenue: 'Volume-Shockers' },
            { id: 21, company: 'Stock-Action', revenue: 'Most-Active-Stocks' },
            { id: 22, company: 'Stock-Scanner', revenue: 'Stock-Scanner'},
            { id: 23, company: 'USEFULL', revenue: 'Economic-Indicators'},
            { id: 24, company: 'USEFULL', revenue: 'Economy-Calendar'},
            { id: 25, company: 'Market-Action', revenue: 'Dashbord' },
            { id: 26, company: 'Market-Action', revenue: 'F&O' },
            { id: 27, company: 'Market-Action', revenue: 'FII-&-DII-Activity' },
            { id: 28, company: 'Market-Action', revenue: 'Corporate-Action' },
            { id: 29, company: 'USEFULL', revenue: 'Company-Earnings' },
            { id: 30, company: 'USEFULL', revenue: 'Commoditys' },
            { id: 31, company: 'USEFULL', revenue: 'Technical-Trends' },
            { id: 32, company: 'USEFULL', revenue: 'IPOs' },
            { id: 33, company: 'USEFULL', revenue: 'Webinar' },
            { id: 34, company: 'USEFULL', revenue: 'Interview-Series' },
            { id: 35, company: 'Others', revenue: 'Cryptocurrency-News' },
            { id: 36, company: 'Others', revenue: "Tools" },
            
            
            // Add more rows as needed
        ];
        // Define columns
        const columns = [
            { field: 'company', headerName: 'Company' },
        ];
    
        // Render the DataGridPremium component
        return (
            <div className="stock-market-background">
        {circles.map((circle) => (
            <div
            key={circle.id}
            className="circle"
            style={{
                width: `${circle.size}px`,
                height: `${circle.size}px`,
                backgroundColor: circle.color,
                left: `${circle.position ? circle.position.x : 0}px`,
            top: `${circle.position ? circle.position.y : 0}px`,
            }}
            />
        ))}
    
        <div className="stock-market-background">
            <div>
            <div>
            <Banner/>
            </div>
                <animated.div style={slideIn}>
            <DataGridPremium rows={rows} columns={columns} />
            </animated.div>
            </div>
            </div>
            </div>
        );
    };
    
    // Export the AiPortfolio component
    
    export default Market;
    
    