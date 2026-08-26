import mongoose from 'mongoose'; // Ensure this line is present
import BHSdateData from '../model/bhsdatedata.js'; 
import Recommended from '../model/recommended.js'; 
import Longterm from '../model/longterm.js'; 
import Shortterm from '../model/shortterm.js'; 
import Risklover from '../model/risklover.js'; 
import Riskever from '../model/riskever.js'; 
import LastMonthData from '../model/lastmonthcall.js';
import ClientCall from '../model/clientcall.js';
export const lastmonthcall = async (req, res) => {
    const today = new Date();
    const last30Days = new Date(today);
    last30Days.setDate(today.getDate() - 120);
    
    try {
        const models = [BHSdateData, Recommended, Longterm, Shortterm, Risklover, Riskever];
        const allData = [];

        for (const model of models) {
            const data = await model.find({ date: { $gte: last30Days, $lte: today } });
            
            data.forEach(item => {
                if (item.TodayDate) {
                    // Process Buy actions
                    if (Array.isArray(item.TodayDate.Buy) && item.TodayDate.Buy.length > 0) {
                        item.TodayDate.Buy.forEach(buyItem => {
                            const buyDate = new Date(item.date); // Use the buy date from the item
                            let expectedExitDate = null;

                            // Determine expectedExitDate based on the model type and buy date
                            if (model === BHSdateData || model === Recommended) {
                                expectedExitDate = new Date(buyDate);
                                expectedExitDate.setDate(buyDate.getDate() + 3);  // Buy date + 3 days
                            } else if (model === Longterm) {
                                expectedExitDate = new Date(buyDate);
                                expectedExitDate.setDate(buyDate.getDate() + 91);  // Buy date + 91 days
                            } else if (model === Shortterm) {
                                expectedExitDate = new Date(buyDate);
                                expectedExitDate.setDate(buyDate.getDate() + 42);  // Buy date + 42 days
                            } else if (model === Risklover) {
                                expectedExitDate = new Date(buyDate);
                                expectedExitDate.setDate(buyDate.getDate() + 7);  // Buy date + 7 days
                            } else if (model === Riskever) {
                                expectedExitDate = new Date(buyDate);
                                expectedExitDate.setDate(buyDate.getDate() + 21);  // Buy date + 21 days
                            }

                            // Validate the expectedExitDate before adding it
                            if (!(expectedExitDate instanceof Date) || isNaN(expectedExitDate)) {
                                console.warn('Invalid expectedExitDate:', expectedExitDate);
                                expectedExitDate = null; // Set to null if invalid
                            }

                            // Add the buy data to allData
                            allData.push({
                                stockticker: buyItem.ticker,
                                stockname: buyItem.name,
                                stockBuyprice: buyItem.price,
                                buydate: buyDate,
                                action: 'Buy',
                                portfolioname: model.modelName,
                                target: buyItem.averageTarget * 1.05,
                                stoploss: buyItem.price * 0.98,
                                expectedExitDate // Use the corrected expectedExitDate
                            });
                        });
                    }

                    // Process Hold actions (same expectedExitDate logic can apply if needed)
                    if (Array.isArray(item.TodayDate.Hold) && item.TodayDate.Hold.length > 0) {
                        item.TodayDate.Hold.forEach(holdItem => {
                            const buyDate = new Date(item.date); // Use the buy date from the item
                            let expectedExitDate = null;

                            // Determine expectedExitDate based on the model type and buy date
                            if (model === BHSdateData || model === Recommended) {
                                expectedExitDate = new Date(buyDate);
                                expectedExitDate.setDate(buyDate.getDate() + 3);  // Buy date + 3 days
                            } else if (model === Longterm) {
                                expectedExitDate = new Date(buyDate);
                                expectedExitDate.setDate(buyDate.getDate() + 91);  // Buy date + 91 days
                            } else if (model === Shortterm) {
                                expectedExitDate = new Date(buyDate);
                                expectedExitDate.setDate(buyDate.getDate() + 42);  // Buy date + 42 days
                            } else if (model === Risklover) {
                                expectedExitDate = new Date(buyDate);
                                expectedExitDate.setDate(buyDate.getDate() + 7);  // Buy date + 7 days
                            } else if (model === Riskever) {
                                expectedExitDate = new Date(buyDate);
                                expectedExitDate.setDate(buyDate.getDate() + 21);  // Buy date + 21 days
                            }

                            // Validate the expectedExitDate before adding it
                            if (!(expectedExitDate instanceof Date) || isNaN(expectedExitDate)) {
                                console.warn('Invalid expectedExitDate:', expectedExitDate);
                                expectedExitDate = null; // Set to null if invalid
                            }

                            // Add the hold data to allData
                            allData.push({
                                stockticker: holdItem.ticker,
                                stockname: holdItem.name,
                                stockBuyprice: holdItem.price,
                                buydate: buyDate,
                                action: 'Hold',
                                portfolioname: model.modelName,
                                target: holdItem.averageTarget * 1.05,
                                stoploss: holdItem.price * 0.98,
                                expectedExitDate // Use the corrected expectedExitDate
                            });
                        });
                    }
                }
            });
        }

        // Delete old data from the lastmonthdatas collection
        await LastMonthData.deleteMany({});

        // Save all data to lastmonthdatas collection
        await LastMonthData.insertMany(allData);

        res.status(200).json({ message: 'Data fetched and saved successfully', count: allData.length });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching or saving data', error: error.message });
    }
};


// export const lastmonthcall = async (req, res) => {
//     const today = new Date();
//     const last30Days = new Date(today);
//     last30Days.setDate(today.getDate() - 120);
    
//     try {
//         const models = [BHSdateData, Recommended, Longterm, Shortterm, Risklover, Riskever];
//         const allData = [];

//         for (const model of models) {
//             const data = await model.find({ date: { $gte: last30Days, $lte: today } });
            
//             data.forEach(item => {
//                 if (item.TodayDate) {
//                     let expectedExitDate = null;
//                     const todayDate = new Date(item.TodayDate);

//                     // Determine the expectedExitDate based on the model type
//                     if (model === BHSdateData || model === Recommended) {
//                         expectedExitDate = new Date(todayDate);
//                         expectedExitDate.setDate(todayDate.getDate() + 3); // 3 days
//                     } else if (model === Longterm) {
//                         expectedExitDate = new Date(todayDate);
//                         expectedExitDate.setDate(todayDate.getDate() + 91); // 90 days
//                     } else if (model === Shortterm) {
//                         expectedExitDate = new Date(todayDate);
//                         expectedExitDate.setDate(todayDate.getDate() + 42); // 42 days
//                     } else if (model === Risklover) {
//                         expectedExitDate = new Date(todayDate);
//                         expectedExitDate.setDate(todayDate.getDate() + 7); // 7 days
//                     } else if (model === Riskever) {
//                         expectedExitDate = new Date(todayDate);
//                         expectedExitDate.setDate(todayDate.getDate() + 21); // 21 days
//                     }

//                     // Validate the expectedExitDate before adding it
//                     if (!(expectedExitDate instanceof Date) || isNaN(expectedExitDate)) {
//                         console.warn('Invalid expectedExitDate:', expectedExitDate);
//                         expectedExitDate = null; // Set to null if invalid
//                     }

//                     // Process Buy actions
//                     if (Array.isArray(item.TodayDate.Buy) && item.TodayDate.Buy.length > 0) {
//                         item.TodayDate.Buy.forEach(buyItem => {
//                             allData.push({
//                                 stockticker: buyItem.ticker,
//                                 stockname: buyItem.name,
//                                 stockBuyprice: buyItem.price,
//                                 buydate: item.date,
//                                 action: 'Buy',
//                                 portfolioname: model.modelName,
//                                 target: buyItem.averageTarget * 1.05,
//                                 stoploss: buyItem.price * 0.98,
//                                 expectedExitDate // Use the validated date
//                             });
//                         });
//                     }

//                     // Process Hold actions
//                     if (Array.isArray(item.TodayDate.Hold) && item.TodayDate.Hold.length > 0) {
//                         item.TodayDate.Hold.forEach(holdItem => {
//                             allData.push({
//                                 stockticker: holdItem.ticker,
//                                 stockname: holdItem.name,
//                                 stockBuyprice: holdItem.price,
//                                 buydate: item.date,
//                                 action: 'Hold',
//                                 portfolioname: model.modelName,
//                                 target: holdItem.averageTarget * 1.05,
//                                 stoploss: holdItem.price * 0.98,
//                                 expectedExitDate // Use the validated date
//                             });
//                         });
//                     }
//                 }
//             });
//         }

//         // Save to lastmonthdatas collection
//         await LastMonthData.deleteMany({});
//         await LastMonthData.insertMany(allData);

//         res.status(200).json({ message: 'Data fetched and saved successfully', count: allData.length });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: 'Error fetching or saving data', error: error.message });
//     }
// };

    
// export const updateSellPrice = async (req, res) => {
//     const today = new Date();
//     const last30Days = new Date(today);
//     last30Days.setDate(today.getDate() - 30);

//     try {
//         const models = [BHSdateData, Recommended, Longterm, Shortterm, Risklover, Riskever];

//         // Fetch data from each model
//         for (const model of models) {
//             const data = await model.find({ date: { $gte: last30Days, $lte: today } });

//             for (const item of data) {
//                 // Process Exit Buy action logic
//                 if (Array.isArray(item.TodayDate.exitbuy) && item.TodayDate.exitbuy.length > 0) {
//                     // Loop through all exitbuy items
//                     for (const exitItem of item.TodayDate.exitbuy) {
//                         const criteria = {
//                             stockticker: exitItem.ticker,
//                             stockBuyprice: exitItem.price,
//                             portfolioname: model.modelName
//                         };

//                         if (exitItem.Caverage === "sell" && exitItem.weekComplate === "sell") {
//                             try {
//                                 const existingRecord = await LastMonthData.findOne(criteria); // Await the promise

//                                 if (existingRecord) {
//                                     // Update existing record
//                                     existingRecord.sellprice = exitItem.PrevClose;
//                                     existingRecord.selldate = item.date;
//                                     existingRecord.weekComplate = exitItem.weekComplate;
//                                     existingRecord.bookpercentage = exitItem.change;
//                                     await existingRecord.save(); // Save updated record
//                                 } else {
//                                     // If the record doesn't exist, you can log or handle as needed
//                                     console.log(`Record not found for criteria:`, criteria);
//                                 }
//                             } catch (error) {
//                                 console.error('Error finding or updating record:', error);
//                             }
//                         }

//                         if (exitItem.Caverage === "sell" ) {
//                             try {
//                                 const existingRecord = await LastMonthData.findOne(criteria); // Await the promise

//                                 if (existingRecord) {
//                                     // Update existing record
//                                     const PrevClose = exitItem.PrevClose; // Assuming exitItem.PrevClose is defined
//                                     existingRecord.sellmaxprice = PrevClose * 1.03;
//                                     existingRecord.sellminprice = PrevClose * 0.99;
//                                     existingRecord.selldate = item.date;
//                                     existingRecord.notification = "sell";
                                    
//                                     await existingRecord.save(); // Save updated record
//                                 } else {
//                                     // If the record doesn't exist, you can log or handle as needed
//                                     console.log(`Record not found for criteria:`, criteria);
//                                 }
//                             } catch (error) {
//                                 console.error('Error finding or updating record:', error);
//                             }
//                         }

                        
//                     }
//                 }
//             }
//         }

//         res.status(200).json({ message: 'Data processed successfully' });
//     } catch (error) {
//         console.error('Error fetching or saving data:', error);
//         res.status(500).json({ message: 'Error occurred', error: error.message });
//     }
// };

export const updateSellPrice = async (req, res) => {
    const today = new Date();
    const last30Days = new Date(today);
    last30Days.setDate(today.getDate() - 30);

    try {
        const models = [BHSdateData, Recommended, Longterm, Shortterm, Risklover, Riskever];

        // Fetch data from each model
        for (const model of models) {
            const data = await model.find({ date: { $gte: last30Days, $lte: today } });

            for (const item of data) {
                // Process Exit Buy action logic
                if (Array.isArray(item.TodayDate.exitbuy) && item.TodayDate.exitbuy.length > 0) {
                    // Loop through all exitbuy items
                    for (const exitItem of item.TodayDate.exitbuy) {
                        const criteria = {
                            stockticker: exitItem.ticker,
                            stockBuyprice: exitItem.price,
                            portfolioname: model.modelName,
                        };

                        // Update LastMonthData if Caverage is "sell" and weekComplate is "sell"
                        if (exitItem.Caverage === "sell" && exitItem.weekComplate === "sell") {
                            try {
                                const existingRecord = await LastMonthData.findOne(criteria);

                                if (existingRecord) {
                                    // Update existing LastMonthData record
                                    existingRecord.sellprice = exitItem.PrevClose;
                                    existingRecord.selldate = item.date;
                                    existingRecord.weekComplate = exitItem.weekComplate;
                                    existingRecord.bookpercentage = exitItem.change;
                                    await existingRecord.save();
                                } else {
                                    console.log(`Record not found in LastMonthData for criteria:`, criteria);
                                }
                            } catch (error) {
                                console.error('Error finding or updating LastMonthData record:', error);
                            }
                        }

                        // Update LastMonthData for sell action
                        if (exitItem.Caverage === "sell") {
                            try {
                                const existingRecord = await LastMonthData.findOne(criteria);

                                if (existingRecord) {
                                    const PrevClose = exitItem.PrevClose; // Assuming exitItem.PrevClose is defined
                                    existingRecord.sellmaxprice = PrevClose * 1.03;
                                    existingRecord.sellminprice = PrevClose * 0.99;
                                    existingRecord.selldate = item.date;
                                    existingRecord.notification = "sell";

                                    await existingRecord.save();
                                } else {
                                    console.log(`Record not found in LastMonthData for criteria:`, criteria);
                                }
                            } catch (error) {
                                console.error('Error finding or updating LastMonthData record:', error);
                            }
                        }

                        // Check and update ClientCall as well
                        try {
                            const clientCallRecord = await ClientCall.findOne(criteria);

                            if (clientCallRecord) {
                                if (exitItem.Caverage === "sell" && exitItem.weekComplate === "sell") {
                                    clientCallRecord.sellprice = exitItem.PrevClose;
                                    clientCallRecord.selldate = item.date;
                                    clientCallRecord.weekComplate = exitItem.weekComplate;
                                    clientCallRecord.bookpercentage = exitItem.change;
                                    await clientCallRecord.save();
                                }

                                if (exitItem.Caverage === "sell") {
                                    const PrevClose = exitItem.PrevClose; // Assuming exitItem.PrevClose is defined
                                    clientCallRecord.sellmaxprice = PrevClose * 1.03;
                                    clientCallRecord.sellminprice = PrevClose * 0.99;
                                    clientCallRecord.selldate = item.date;
                                    clientCallRecord.notification = "sell";

                                    await clientCallRecord.save();
                                }
                            } else {
                                console.log(`Record not found in ClientCall for criteria:`, criteria);
                            }
                        } catch (error) {
                            console.error('Error finding or updating ClientCall record:', error);
                        }
                    }
                }
            }
        }

        res.status(200).json({ message: 'Data processed successfully' });
    } catch (error) {
        console.error('Error fetching or saving data:', error);
        res.status(500).json({ message: 'Error occurred', error: error.message });
    }
};


// export const createClientCall = async (req, res) => {
//     try {
//         console.log('Incoming request body:', req.body);
        
//         const { userid, stockticker, stockBuyprice, userstockBuyprice, buydate, userbuydate, portfolioname } = req.body;

//         // Check for missing fields
        

        

//         // Check LastMonthData collection for matching entries
//         const lastMonthData = await LastMonthData.findOne({
//             stockticker,
//             stockBuyprice,
//             portfolioname,
//         });
        
//         if (!lastMonthData) {
//             return res.status(404).json({ error: 'No matching data found in LastMonthData' });
//         }
        
//         // Create a new ClientCall object with values from LastMonthData
//         const clientCallData = {
//             userid,
//             stockticker,
//             stockBuyprice: Number(stockBuyprice),
//             userstockBuyprice: Number(userstockBuyprice),
//             buydate,
//             userbuydate,
//             portfolioname,
//             stockname: lastMonthData.stockname,
//             action: lastMonthData.action,
//             sellprice: lastMonthData.sellprice,
//             usersellprice: null,
//             sellmaxprice: lastMonthData.sellmaxprice,
//             sellminprice: lastMonthData.sellminprice,
//             selldate: lastMonthData.selldate,
//             userselldate: null,
//             bookpercentage: lastMonthData.bookpercentage,
//             weekComplate: lastMonthData.weekComplate,
//             target: lastMonthData.target,
//             stoploss: lastMonthData.stoploss,
//             notification: lastMonthData.notification,
//         };
        
//         // Use upsert to either update the existing document or insert a new one
//         await ClientCall.updateOne(
//             { userid }, // Filter for the existing document
//             { $set: clientCallData }, // Update fields
//             { upsert: true } // Create a new document if no match is found
//         );
        
//         res.status(201).json(clientCallData);
//     } catch (error) {
//         console.error('Error saving client call:', error);
//         res.status(400).json({ error: error.message });
//     }
// };

export const createClientCall = async (req, res) => {
    try {
        
        
        const { userid, stockticker, stockBuyprice, userstockBuyprice, buydate, userbuydate, portfolioname,defaulttarget, defaultstoploss,defaultquantity,defaultbuyprice,sttarget,lttarget,ptarget,pstoploss} = req.body;

        // Check for missing fields
        if (!userid || !stockticker || !stockBuyprice || !userstockBuyprice || !userbuydate || !portfolioname) {
            return res.status(400).json({ error: 'All fields are required.' });
        }

        // Check LastMonthData collection for matching entries
        const lastMonthData = await LastMonthData.findOne({
            stockticker,
            stockBuyprice,
            portfolioname,
        });
        
        if (!lastMonthData) {
            return res.status(404).json({ error: 'No matching data found in LastMonthData' });
        }
        
        // Create a new ClientCall object with values from LastMonthData
        const clientCallData = {
            userid,
            stockticker,
            stockBuyprice: Number(stockBuyprice),
            userstockBuyprice: Number(userstockBuyprice),
            buydate,
            userbuydate,
            portfolioname,
            stockname: lastMonthData.stockname,
            action: lastMonthData.action,
            sellprice: lastMonthData.sellprice,
            usersellprice: null,
            sellmaxprice: lastMonthData.sellmaxprice,
            sellminprice: lastMonthData.sellminprice,
            selldate: lastMonthData.selldate,
            userselldate: null,
            bookpercentage: lastMonthData.bookpercentage,
            weekComplate: lastMonthData.weekComplate,
            target: lastMonthData.target,
            stoploss: lastMonthData.stoploss,
            defaulttarget,
            defaultstoploss,
            defaultquantity,
            defaultbuyprice,
            sttarget,
            lttarget,
            ptarget,
            pstoploss,
            notification: lastMonthData.notification,
            expectedExitDate:lastMonthData.expectedExitDate
        };
        
        // Save the new ClientCall object
        const clientCall = new ClientCall(clientCallData);
        await clientCall.save();
        
        res.status(201).json(clientCall);
    } catch (error) {
        console.error('Error saving client call:', error);
        res.status(400).json({ error: error.message });
    }
};



export const createClientCallforlocal = async (req, res) => {
    try {
        
        
        const { userid, stockticker, stockBuyprice,stockname,cavg, userstockBuyprice, buydate, userbuydate, portfolioname,defaulttarget, defaultstoploss,defaultquantity,defaultbuyprice,sttarget,lttarget,ptarget,pstoploss} = req.body;

        // Check for missing fields
        if (!userid || !stockticker || !stockBuyprice || !userstockBuyprice || !userbuydate || !portfolioname) {
            return res.status(400).json({ error: 'All fields are required.' });
        }

        const target = Number(stockBuyprice) * (1 + (Number(cavg) + 0.05));
        const stoploss = Number(stockBuyprice) * 0.95;

        
        // Create a new ClientCall object with values from LastMonthData
        const clientCallData = {
            userid,
            stockticker,
            stockBuyprice: Number(stockBuyprice),
            userstockBuyprice: Number(userstockBuyprice),
            buydate,
            userbuydate,
            portfolioname,
            stockname,
            //stockname: lastMonthData.stockname,
            action: "buy",    // Set default action to "buy"
            //action: lastMonthData.action,
            //sellprice: lastMonthData.sellprice,
            usersellprice: null,
            //sellmaxprice: lastMonthData.sellmaxprice,
            //sellminprice: lastMonthData.sellminprice,
            //selldate: lastMonthData.selldate,
            userselldate: null,
            //bookpercentage: lastMonthData.bookpercentage,
            //weekComplate: lastMonthData.weekComplate,
            //target: lastMonthData.target,
            target,      // Calculated target
            stoploss,     // Calculated stoploss
            //stoploss: lastMonthData.stoploss,
            defaulttarget,
            defaultstoploss,
            defaultquantity,
            defaultbuyprice,
            sttarget,
            lttarget,
            ptarget,
            pstoploss,
            //notification: lastMonthData.notification,
            //expectedExitDate:lastMonthData.expectedExitDate
        };
        
        // Save the new ClientCall object
        const clientCall = new ClientCall(clientCallData);
        await clientCall.save();
        
        res.status(201).json(clientCall);
    } catch (error) {
        console.error('Error saving client call:', error);
        res.status(400).json({ error: error.message });
    }
};
// export const createClientCall = async (req, res) => {
//     try {
//         const { userid, stockticker, stockBuyprice, userstockBuyprice, buydate, userbuydate, portfolioname } = req.body;

//         // Return the values directly without saving
//         return res.status(200).json({
//             userid,
//             stockticker,
//             stockBuyprice: Number(stockBuyprice), // Ensure this is a number
//             userstockBuyprice: Number(userstockBuyprice), // Ensure this is a number
//             buydate,
//             userbuydate,
//             portfolioname
//         });
//     } catch (error) {
//         console.error('Error processing request:', error);
//         res.status(400).json({ error: error.message });
//     }
// };

// export const getAllPosition = async (request, response) => {
//     const username = request.query.username;
//     const category = request.query.category;
//     const market = request.query.market;
//     let posts;

//     try {
//         const query = { username };

//         if (category) {
//             query.portfolioname = category;
//         }

//         if (market === "SquareOff") {
//             query.weekComplete = "sell";
//         } else if (market === "Notification") {
//             query.notification = "sell";
//         } else if (market === "Active") {
//             query.weekComplete = { $ne: "sell" }; // Not equal to "sell"
//             query.notification = { $ne: "sell" }; // Not equal to "sell"
//         }

//         posts = await ClientCall.find(query);
        
//         response.status(200).json(posts);
//     } catch (error) {
//         response.status(500).json({ error: error.message });
//     }
// }

// export const getAllPosition = async (request, response) => {
//     let username = request.query.username;
//     let category = request.query.category;
//     let market = request.query.market;
//     let posts;
//     try {
//         if (category && market === "Active") {
//             posts = await ClientCall.find({username: username, portfolioname: category, weekComplete ==! "sell" && notification ==! "sell"});
//         }else if (category && market === "Notification") {
//             posts = await ClientCall.find({username: username, portfolioname: category, notification === "sell" });
//         }else if (category && market === "SquearOff") {
//             posts = await ClientCall.find({username: username, portfolioname: category, weekComplete === "sell"});
//         }else if (category) {
//             posts = await ClientCall.find({username: username, portfolioname: category });
//         }else if (market === "Active") {
//             posts = await ClientCall.find({username: username, weekComplete ==! "sell" && notification ==! "sell"});
//         }else if (market === "Notification") {
//             posts = await ClientCall.find({username: username, notification === "sell"});
//         }else if (market === "SquearOff") {
//             posts = await ClientCall.find({username: username, weekComplete === "sell" });
//         }else {
//             posts = await ClientCall.find({username: username});
//         }
        
//         response.status(200).json(posts);
//     } catch (error) {
//         response.status(500).json(error)
//     }
// };

// Function to get all positions based on query parameters
export const getAllPosition = async (req, res) => {
    const { userid, category, market } = req.query;  // Destructure query params
    let query = { userid };  // Initialize query object

    try {
        // Modify query based on optional parameters
        if (category) {
            query.portfolioname = category;
        }

        // Add filtering logic based on market value
        switch (market) {
            case "Active":
                query.action = { $ne: "sell" };
                query.notification = { $ne: "sell" };
                break;
            case "Notification":
                query.notification = "sell";
                break;
            case "SquearOff":
                query.action = "sell";
                break;
            default:
                // Optional: handle invalid market cases
                break;
        }

        // Fetch positions matching the query
        const positions = await ClientCall.find(query);
        
        // Return response with found positions
        res.status(200).json(positions);

    } catch (error) {
        // Error handling
        res.status(500).json({ error: error.message });
    }
};







// try {
//     if (category && market) {
//         posts = await ClientCall.find({username: username, portfolioname: category, market: market });
//     }else if (category) {
//         posts = await ClientCall.find({username: username, portfolioname: category });
//     }else if (market) {
//         posts = await ClientCall.find({username: username, market: market });
//     }else {
//         posts = await ClientCall.find({username: username});
//     }
    
//     response.status(200).json(posts);
// } catch (error) {
//     response.status(500).json(error)
// }


export const squareoffPosition = async (req, res) => {
    const { _id,usersellprice,userselldate ,defaultsellprice} = req.query;  // Assuming the ID is passed as a parameter
    try {
        // Find the object by _id and update the action to 'sell'
        const updatedClientCall = await ClientCall.findOneAndUpdate(
            { _id },  // Find by _id
            { 
                action: 'sell',  // Update action to 'sell'
                usersellprice: usersellprice,  // Update usersellprice
                userselldate: userselldate, // Update userselldate
                defaultsellprice:defaultsellprice//Update defaultsellprice
            },
            { new: true }  // Return the updated document
        );

        if (!updatedClientCall) {
            return res.status(404).json({ message: 'ClientCall not found' });
        }

        res.status(200).json({ message: 'Position squared off', updatedClientCall });
    } catch (error) {
        console.error('Error squaring off position:', error);
        res.status(500).json({ message: 'Server error' });
    }
};


// export const getdateReport = async (req, res) => {
//         try {
//         const { id, startingdate, endingdate } = req.query; // Get parameters from the query string
    
//         if (!id || !startingdate || !endingdate) {
//             return res.status(400).json({ message: 'Missing required parameters: userid, startingdate, endingdate' });
//         }
    
//         // Convert starting and ending dates to proper Date objects
//         const startDate = new Date(startingdate);
//         const endDate = new Date(endingdate);
    
//         // Find data that matches the user ID and has any of the specified dates between startDate and endDate
//         const results = await ClientCall.find({
//             userid: id, // Filter by userid
//             $or: [
//             { userbuydate: { $gte: startDate, $lte: endDate } }, // userbuydate is between the date range
//             { expectedExitDate: { $gte: startDate, $lte: endDate } }, // expectedExitDate is between the date range
//             { userselldate: { $gte: startDate, $lte: endDate } }, // userselldate is between the date range
//             ]
//         });
    
//         // If no data is found, return an appropriate message
//         if (results.length === 0) {
//             return res.status(404).json({ message: 'No records found for the given criteria' });
//         }
    
//         // Respond with the filtered data
//         res.status(200).json(results);
//         } catch (error) {
//         console.error('Error fetching data:', error);
//         res.status(500).json({ message: 'Server error, please try again later' });
//         }
//     };


export const getdateReport = async (req, res) => {
    try {
        const { id, startingdate, endingdate } = req.query; // Get parameters from the query string

        if (!id || !startingdate || !endingdate) {
            return res.status(400).json({ message: 'Missing required parameters: userid, startingdate, endingdate' });
        }

        // Convert starting and ending dates to proper Date objects
        const startDate = new Date(startingdate);
        const endDate = new Date(endingdate);

        // Validate date objects
        if (isNaN(startDate) || isNaN(endDate)) {
            return res.status(400).json({ message: 'Invalid date format' });
        }

        // Find data that matches the user ID and has any of the specified dates between startDate and endDate
        const results = await ClientCall.find({
            userid: id, // Filter by userid
            $or: [
                { userbuydate: { $gte: startDate, $lte: endDate } }, // userbuydate is between the date range
                { expectedExitDate: { $gte: startDate, $lte: endDate } }, // expectedExitDate is between the date range
                { userselldate: { $gte: startDate, $lte: endDate } }, // userselldate is between the date range
            ]
        });

        // If no data is found, return an appropriate message
        if (results.length === 0) {
            return res.status(404).json({ message: 'No records found for the given criteria' });
        }

        // Respond with the filtered data
        res.status(200).json(results);
    } catch (error) {
        console.error('Error fetching data:', error);
        res.status(500).json({ message: 'Server error, please try again later' });
    }
};