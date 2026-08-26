    // import { Button, Table, TableHead, TableRow, TableCell, TableBody, styled } from '@mui/material';
    // import { Link, useSearchParams } from 'react-router-dom';

    // import { categories } from '../../constants/data';

    // const StyledTable = styled(Table)`
    //     border: 1px solid rgba(224, 224, 224, 1);
    // `;

    // const StyledButton = styled(Button)`
    //     margin: 20px;
    //     width: 85%;
    //     background: #6495ED;
    //     color: #fff;
    //     text-decoration: none;
    // `;

    // const StyledLink = styled(Link)`
    //     text-decoration: none;
    //     color: inherit;
    // `;

    // const Categories = () => {
    //     const [searchParams] = useSearchParams();
    //     const category = searchParams.get('category');
    //     const market = searchParams.get('market');

    //     return (
    //         <>
    //         {/* to={`/create?category=${category || ''}`} */}
    //             <Link  to={`/create?category=${category || ''}&market=${market || ''}`} style={{ textDecoration: 'none' }}>
    //                 <StyledButton variant="contained">Create Blog</StyledButton>
    //             </Link>

    //             {/* <StyledButton variant="contained">Create Blog</StyledButton> */}
    //             <StyledTable>
    //                 <TableHead>
    //                     <TableRow>
    //                         <TableCell>
    //                             <StyledLink to={"/"}>
    //                                 All Categories
    //                             </StyledLink>
    //                         </TableCell>
    //                     </TableRow>
    //                 </TableHead>
    //                 <TableBody>
    //                     {
    //                         categories.map(category => (
    //                             <TableRow key={category.id}>
    //                                 <TableCell>
    //                                 {/* to={`/?category=${category.type}`} */}
    //                                     <StyledLink to={`/?category=${category.type}&market=${category.country}`}>
    //                                         {category.type}
    //                                     </StyledLink>
    //                                 </TableCell>
    //                             </TableRow>
    //                         ))
    //                     }
    //                 </TableBody>
    //             </StyledTable>
    //         </>
    //     )
    // }

    // export default Categories;

    import React, { useState } from "react";
    import { Link, useSearchParams, useNavigate } from "react-router-dom";
    import {
    Button,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    styled,
    } from "@mui/material"; // Import your styled components

    const StyledTable = styled(Table)`
    border: 1px solid rgba(224, 224, 224, 1);
    `;

    const StyledButton = styled(Button)`
    margin: 20px;
    width: 85%;
    background: #6495ed;
    color: #fff;
    text-decoration: none;
    `;

    const StyledLink = styled(Link)`
    text-decoration: none;
    color: inherit;
    `;
    const Categories = () => {
    const [selectedCountry, setSelectedCountry] = useState(""); // State to track selected country
    const [searchParams] = useSearchParams();
    const category = searchParams.get("category");
    const navigate = useNavigate();
    // Dummy data for categories
    const categoriest = [
        { id: 1, type: "Reccommended", country: "SquearOff" },
        { id: 2, type: "Reccommended", country: "Active" },
        { id: 3, type: "Shortterm", country: "SquearOff" },
        { id: 4, type: "Sortterm", country: "Active" },
        { id: 5, type: "Longterm", country: "SquearOff" },
        { id: 6, type: "Longterm", country: "Active" },
        { id: 7, type: "Riskever", country: "SquearOff" },
        { id: 8, type: "Riskever", country: "Active" },
        { id: 9, type: "Risklover", country: "SquearOff" },
        { id: 10, type: "Risklover", country: "Active" },
        { id: 11, type: "Reccommended", country: "Notification" },
        { id: 12, type: "Riskever", country: "Notification" },
        { id: 13, type: "Shortterm", country: "Notification" },
        { id: 14, type: "Risklover", country: "Notification" },
        { id: 15, type: "Longterm", country: "Notification" },
        { id: 16, type: "Local", country: "SquearOff" },
        { id: 17, type: "Local", country: "Active" },
        { id: 18, type: "Local", country: "Notification" },
    ];

    return (
        <>
        

        <StyledTable>
            <TableHead>
            <TableRow style={{ display: 'flex', justifyContent: 'space-between', flexDirection: 'column' }}>
                <TableCell>
                <StyledLink to={""} onClick={() => setSelectedCountry("")}>All Position</StyledLink>
                </TableCell>
                <div style={{ marginRight: "10px" }}>

                
                {selectedCountry !== "Active" && (
                <StyledButton
                    variant="contained"
                    onClick={() => {
                        setSelectedCountry("Active");
                        navigate(`?market=Active`);
                    }}
                >
                    Active
                </StyledButton>
                )}

                {selectedCountry !== "Notification" && (
                <StyledButton
                    variant="contained"
                    onClick={() => {
                        setSelectedCountry("Notification");
                        navigate(`?market=Notification`);
                    }}

                >
                    Notifications
                </StyledButton>
                )}
                
                {selectedCountry !== "SquearOff" && (
                <StyledButton
                    variant="contained"
                    onClick={() => {
                        setSelectedCountry("SquearOff");
                        navigate(`?market=SquearOff`);
                    }}

                >
                    Close Position
                </StyledButton>
                )}
                </div>
            </TableRow>
            </TableHead>
            <TableBody>
            {categoriest
                .filter((category) => category.country === selectedCountry) // Filter categories based on selected country
                .map((category) => (
                <TableRow key={category.id}>
                    <TableCell>
                    <StyledLink
                        to={`?category=${category.type}&market=${category.country}`}
                    >
                        {category.type}
                    </StyledLink>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
        </StyledTable>
        </>
    );
    };

    export default Categories;
