    // import { styled, Box, Typography } from "@mui/material";

    //     import  { React,useState } from "react";
    //     import  './Aistock.css';
    //     const Aistock = () => {

    //     const [stockName, setStockName] = useState("");
    //     const [responseData, setResponseData] = useState([]);
    //     const [showResult, setShowResult] = useState(false);

    //     const handleInputChange = (event) => {
    //         setStockName(event.target.value);
    //     };

    //     const getStock = () => {
    //       // Simulating API call with timeout
    //         setTimeout(() => {
    //         // Mock response data
    //         const mockResponseData = [
    //             { stock: "RCL", name: "BSD", user: "Vinay", price: 32 },
    //         ];
    //         setResponseData(mockResponseData);
    //         setShowResult(true);
    //         }, 1000);
    //     };

    //     const handleOkButtonClick = () => {
    //         setStockName("");
    //         setResponseData([]);
    //         setShowResult(false);
    //     };

    //     return (
    //         <div className="stock-market-background">
    //           <div className="search-container">
    //             {showResult ? (
    //               <div>
    //                 <button className="ok-button" onClick={handleOkButtonClick}>OK</button>
    //                 <ul>
    //                   {responseData.map((item, index) => (
    //                     <li key={index}>
    //                       Stock: {item.stock}, Name: {item.name}, User: {item.user}, Price: {item.price}
    //                     </li>
    //                   ))}
    //                 </ul>
    //               </div>
    //             ) : (
    //               <div>
    //                 <input
    //                   className="search-input"
    //                   type="text"
    //                   placeholder="Enter stock name"
    //                   value={stockName}
    //                   onChange={handleInputChange}
    //                 />
    //                 <button className="search-button" onClick={getStock}>Search</button>
    //               </div>
    //             )}
    //           </div>
    //         </div>
    //       );
    // };

    // export default Aistock;
    import React, { useState, useEffect } from "react";
import { useSpring, animated } from "react-spring";
import { Autocomplete, TextField } from "@mui/material";
import { Link } from "react-router-dom";
import "./AiWeek.css"; // Import CSS file for custom styling

const SearchStock = () => {
    const [weekSignal, setWeekSignal] = useState("");
    const [circles, setCircles] = useState([]);

    useEffect(() => {
        // Initialize circles
        const initialCircles = Array.from({ length: 15 }, (_, index) => ({
            id: index,
            size: Math.random() * 300 + 15, // Random size between 15 and 315
            color: getRandomColor(), // Random color
            angle: Math.random() * Math.PI * 2, // Random initial angle
            speed: Math.random() * 0.01 + 0.005, // Random speed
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

                return {
                    ...circle,
                    angle: newAngle,
                    position: { x: newX, y: newY }
                };
            })
        );
    };

    const getRandomColor = () => {
        const letters = "0123456789ABCDEF";
        return `#${Array.from({ length: 6 }, () => letters[Math.floor(Math.random() * 16)]).join('')}`;
    };

    const slideIn = useSpring({
        from: { transform: "translateY(100px)" },
        to: { transform: "translateY(0)" },
        config: { duration: 500 },
    });

    const handleInputChange = (event, value) => {
        setWeekSignal(value ? value.label : ""); // Assuming value is an object with a 'label' property
    };

    const top100Films = [
        { label: "0", year: "Low Risk With Low Profit" },
        { label: "yes", year: "Medium Risk With Fixed Profit" },
        { label: "N", year: "Stable Profit With Fluctuating Risk" },
        { label: "HOLD", year: "High Profit With Long Term" },
        { label: "YES", year: "High Profit With High Risk" },
    ];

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
                        left: `${circle.position?.x || 0}px`,
                        top: `${circle.position?.y || 0}px`,
                    }}
                />
            ))}

            <animated.div style={slideIn}>
                <div className="home-left4">
                    <span className="home-text115">Market Moves This Week: Buy, Sell, or Hold Signals Unveiled</span>
                    
                    <div>
                        <Autocomplete
                            disablePortal
                            id="combo-box-demo"
                            className="home-textinput input"
                            options={top100Films}
                            getOptionLabel={(option) => option.year}
                            sx={{ width: 300 }}
                            onChange={handleInputChange}
                            renderInput={(params) => (
                                <TextField {...params} label="Stock Name or Ticker" />
                            )}
                        />
                    </div>
                    <Link to={`${weekSignal}`}>
                        <div className="home-subscribe">
                            <span className="home-text116">Search-Week-Position</span>
                        </div>
                    </Link>
                    <span className="home-text117">
                        Maximize Your Investments: Weekly Stock Signals to Buy, Sell, or Hold.
                    </span>
                </div>
            </animated.div>
        </div>
    );
};

export default SearchStock;