import React, { useState, useContext } from 'react';
import { TextField, Button, Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { DataContext } from "../../context/DataProvider";
import { API } from '../../service/api';
import Calldata from './calldata'; // Import the new component

const DateSearchPage = () => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const { account } = useContext(DataContext);
    const [responseData, setResponseData] = useState([]); // State to store API response

    const handleSearch = async () => {
        // Check if both start and end dates are selected
        if (startDate && endDate) {
            try {
                // Construct the query string using the account username and date range
                const queryString = `?id=${account.username}&startingdate=${startDate}&endingdate=${endDate}`;
                const response = await API.dateReport(queryString);
                console.log('API Response:', response); // Log the entire response
    
                // Check if the response is successful and contains data
                if (response.isSuccess && Array.isArray(response.data)) {
                    console.log('Setting responseData:', response.data); // Log the data being set
                    setResponseData(response.data); // Set the state with the array from data
                } else {
                    console.error('Fetched data is not valid:', response);
                    setResponseData([]); // Set to an empty array if not valid
                }
            } catch (error) {
                // Catch any errors during the fetch and alert the user
                console.error('Error fetching data:', error);
                alert(`Error fetching data: ${error.message}`); // Display the error message
            }
        } else {
            // Alert the user if start and end dates are not selected
            alert('Please select both start and end dates.');
        }
    };
    

    return (
        <Box sx={{ padding: '20px' }}>
            <h2>Date Range Search</h2>

            <Box sx={{ marginBottom: '15px' }}>
                <TextField
                    label="Starting Date"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    fullWidth
                />
            </Box>

            <Box sx={{ marginBottom: '15px' }}>
                <TextField
                    label="Ending Date"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    fullWidth
                />
            </Box>

            <Button variant="contained" onClick={handleSearch}>
                Search
            </Button>

            {/* Render Table only if there is response data */}
            <TableContainer  sx={{ marginTop: '20px' }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Stock Ticker</TableCell>
                            <TableCell>Stock Name</TableCell>
                            <TableCell>Live Price</TableCell>
                            <TableCell>User Buy Price</TableCell>
                            <TableCell>Target</TableCell>
                            <TableCell>Stoploss</TableCell>
                            <TableCell>Buy Date</TableCell>
                            <TableCell>Portfolio Name</TableCell>
                            <TableCell>Sell Price</TableCell>
                            <TableCell>User Sell Date</TableCell>
                            <TableCell>Expected Exit Date</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {Array.isArray(responseData) ? (
                            responseData.map((row) => (
                                <TableRow key={row._id}>
                                <Calldata  post={row} /> 
                                </TableRow>
                                // <TableRow key={row._id}>
                                //     <TableCell>{row.stockticker}</TableCell>
                                //     <TableCell>{row.stockname}</TableCell>
                                //     <TableCell>{row.userstockBuyprice}</TableCell>
                                //     <TableCell>{row.target?.toFixed(2)}</TableCell>
                                //     <TableCell>{row.stoploss?.toFixed(2)}</TableCell>
                                //     <TableCell>{new Date(row.userbuydate).toLocaleDateString()}</TableCell> {/* Corrected field */}
                                //     <TableCell>{row.portfolioname}</TableCell>
                                //     <TableCell>{row.usersellprice ? row.usersellprice : "N/A"}</TableCell>
                                //     <TableCell>{row.userselldate ? new Date(row.userselldate).toLocaleDateString() : "N/A"}</TableCell>
                                //     <TableCell>{row.expectedExitDate ? new Date(row.expectedExitDate).toLocaleDateString() : "N/A"}</TableCell>
                                // </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={10} style={{ textAlign: 'center' }}>
                                    No data available
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default DateSearchPage;
