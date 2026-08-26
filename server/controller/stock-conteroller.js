    import axios from "axios"; // Import axios for making HTTP requests
    
    import schedule from "node-schedule";
    // Global variables to store data from the first API for each day
    let yesmon = null;
    let yestues = null;
    let yeswed = null;
    let yesthurs = null;
    let yesfri = null;
    // yes variables =yesmon,yestues,yeswed,yesthurs,yesfri
    // Global variables to store data from the second API for each day
    let holdmon = null;
    let holdtues = null;
    let holdwed = null;
    let holdthurs = null;
    let holdfri = null;
    // hold variables =holdmon,holdtues,holdwed,holdthurs,holdfri

    import dotenv from "dotenv";
    dotenv.config();
    export const getstockNamedata = async (request, response) => {
    try {
        const stocknameEncoded = request.params.stockName;
        const stockname = decodeURIComponent(stocknameEncoded);
        const apiUrl = `${process.env.google_api_url_link}?ticker=${stockname}`;

        const fetchData = await fetch(apiUrl);
        const stockdata = await fetchData.json();

        return response.status(200).json(stockdata);
    } catch (error) {
        return response.status(500).json(error);
    }
    };

    export const getstockSignaldata = async (request, response) => {
    try {
        const signalEncoded = request.params.signal;
        const signal = decodeURIComponent(signalEncoded);
        const apiUrl = `${process.env.google_api_url_link}?signal=${signal}`;

        const fetchData = await fetch(apiUrl);
        const stockdata = await fetchData.json();

        return response.status(200).json(stockdata);
    } catch (error) {
        return response.status(500).json(error);
    }
    };

    export const getstockweekSignaldata = async (request, response) => {
    try {
        const weekSignalEncoded = request.params.weekSignal;
        const weekSignal = decodeURIComponent(weekSignalEncoded);
        const apiUrl = `${process.env.google_api_url_link}?weekSignal=${weekSignal}`;

        const fetchData = await fetch(apiUrl);
        const stockdata = await fetchData.json();

        return response.status(200).json(stockdata);
    } catch (error) {
        return response.status(500).json(error);
    }
    };


    // app.get('/proxy', async (req, res) => {
    //     try {
    //     const response = await fetch('https://example.com');
    //     const data = await response.text();
    //     res.send(data);
    //     } catch (error) {
    //     console.error('Error fetching external content:', error);
    //     res.status(500).send('Error fetching external content');
    //     }
    // });
    export const getProxyData = async (request, response) => {
        try {
            const response = await fetch('https://example.com');
            const data = await response.text();
            res.send(data);
            } catch (error) {
            console.error('Error fetching external content:', error);
            res.status(500).send('Error fetching external content');
            }
        };


    ////////////////////////////////////////
    const dayWiseStockController = {
    // Function to update data at 3:15 PM Indian time
    updateDataAtSpecifiedTime: async () => {
        try {
        // Get current date and time
        const currentDate = new Date();

        // Check if it's 3:15 PM Indian time
        if (
            currentDate.getUTCHours() === 9 &&
            currentDate.getUTCMinutes() === 45
        ) {
            await fetchDataAndStore(
            currentDate.getDay(),
            "parameter"
            );
            await fetchDataAndStore(
            currentDate.getDay(),
            "parameter"
            );
        }
        } catch (error) {
        console.error("Error updating data:", error);
        }
    },
    };

    // Function to fetch data from the HTTP API and store it based on the day of the week
    async function fetchDataAndStore(dayOfWeek, parameter) {
    try {
        // Make HTTP request to fetch data
        const apiUrl ="api + (parameter)";
        const response = await axios.get(apiUrl);
        const responseData = response.data; // Store fetched data

        // Store fetched data based on the day of the week and API
        switch (dayOfWeek) {
        case 1: // Monday
            switch (parameter) {
            case "parameter":
                yesmon = responseData;
                
                break;
            case "parameter":
                holdmon = responseData;
                
                break;
            default:
                break;
            }
            break;
        case 2: // Tuesday
        switch (parameter) {
            case "parameter":
                yestues = responseData;
                break;
            case "parameter":
                holdtues = responseData;
                break;
            default:
                break;
            }
            break;
        case 3: // Wednesday
        switch (parameter) {
            case "parameter":
                yeswed = responseData;
                break;
            case "parameter":
                holdwed = responseData;
                break;
            default:
                break;
            }
            break;
        case 4: // Thursday
        switch (parameter) {
            case "parameter":
                yesthurs = responseData;
                break;
            case "parameter":
                holdthurs = responseData;
                break;
            default:
                break;
            }
            break;
        case 5: // Friday
        switch (parameter) {
            case "parameter":
                yesfri = responseData;
                break;
            case "parameter":
                holdfri = responseData;
                break;
            default:
                break;
            }
            break;
        default:
            break;
        }

        // Save data to the database
        await saveDataToDatabase();

        console.log(`Data updated successfully for ${getDayName(dayOfWeek)}.`);
    } catch (error) {
        console.error(`Error updating data for ${getDayName(dayOfWeek)}:`, error);
    }
    }

    // Helper function to get the day name
    function getDayName(dayOfWeek) {
    switch (dayOfWeek) {
        case 1:
        return "Monday";
        case 2:
        return "Tuesday";
        case 3:
        return "Wednesday";
        case 4:
        return "Thursday";
        case 5:
        return "Friday";
        default:
        return "";
    }
    }

    // Function to save data to the database
    async function saveDataToDatabase() {
    try {
        // Connect to the database
        // const db = await connectToDatabase();
        // const StockData = require('./models/StockData'); // Assuming the model file is in './models/StockData'

        // Save updated values to the database based on the current day
        const currentDate = new Date();
        const currentDay = currentDate.getDay();
        switch (currentDay) {
        case 1: // Monday
            await StockData.updateOne({}, { $set: { yesmon, holdmon } },{ upsert: true });
            break;
        case 2: // Tuesday
            await StockData.updateOne({}, { $set: { yestues, holdtues } },{ upsert: true });
            break;
        case 3: // Wednesday
            await StockData.updateOne({}, { $set: { yeswed, holdwed } },{ upsert: true });
            break;
        case 4: // Thursday
        await StockData.updateOne(
            {},
            { $set: { yesthurs, holdthurs } },
            { upsert: true }
        );
        
        case 5: // Friday
            await StockData.updateOne({}, { $set: { yesfri, holdfri } },{ upsert: true });
            break;
        default:
            break;
        }

        console.log("Data saved to database successfully.");
    } catch (error) {
        console.error("Error saving data to database:", error);
    }
    }

    // Schedule the updateDataAtSpecifiedTime method to run every day at 3:15 PM Indian time (UTC 9:45)
        schedule.scheduleJob('45 9 * * 1-5', async () => {
            await dayWiseStockController.updateDataAtSpecifiedTime();
        });

// export default dayWiseStockController;

    /////////////////////////
    

    const dayWiseDataController = {
    // Function to get day-wise data from the database and save it
    getAndSaveDayWiseData: async () => {
        try {
        // Get current date and time in Indian time zone
        const currentDate = new Date().toLocaleString("en-US", {
            timeZone: "Asia/Kolkata",
        });
        const currentHour = new Date(currentDate).getHours();
        const currentMinute = new Date(currentDate).getMinutes();

        // Check if it's between 3:20 PM and 3:22 PM Indian time
        if (currentHour === 15 && currentMinute >= 20 && currentMinute <= 22) {
            // Call the function to get day-wise data and save it
            await dayWiseDataController.getDayWiseData();
        }
        } catch (error) {
        console.error("Error in scheduling:", error);
        }
    },
    getDayWiseData: async () => {
        try {
        // Connect to the database
        // const db = await connectToDatabase();

        // Fetch day-wise data from the database
        const dayWiseData = {};

        // Get yes variables
        const yesVariables = [
            "yesmon",
            "yestues",
            "yeswed",
            "yesthurs",
            "yesfri",
        ];
        for (const variable of yesVariables) {
            const data = await StockData.findOne({}, { [variable]: 1 });
            dayWiseData[variable] = data ? data[variable] : null;
        }

        // Get hold variables
        const holdVariables = [
            "holdmon",
            "holdtues",
            "holdwed",
            "holdthurs",
            "holdfri",
        ];
        for (const variable of holdVariables) {
            const data = await StockData.findOne({}, { [variable]: 1 });
            dayWiseData[variable] = data ? data[variable] : null;
        }


        // Combine arrays dayWiseData["yestues"] and dayWiseData["holdmon"]
        const combinedArraymondayindianData = Array.from(new Set([...dayWiseData["yesmon"], ...dayWiseData["holdfri"]]));
        const combinedArraytuesdayindianData = Array.from(new Set([...dayWiseData["yestues"], ...dayWiseData["holdmon"]]));
        const combinedArrayweddayindianData = Array.from(new Set([...dayWiseData["yeswed"], ...dayWiseData["holdtues"]]));
        const combinedArraythursdayindianData = Array.from(new Set([...dayWiseData["yesthurss"], ...dayWiseData["holdwed"]]));
        const combinedArrayfridayindianData = Array.from(new Set([...dayWiseData["yesfri"], ...dayWiseData["holdthurs"]]));
        
        // Create new variable arrays
        const mondayindianData = combinedArraymondayindianData;
        const tuesdayindianData = combinedArraytuesdayindianData;
        const weddayindianData = combinedArrayweddayindianData;
        const thursdayindianData = combinedArraythursdayindianData;
        const fridayindianData = combinedArrayfridayindianData;
        // Save new variable arrays to the database
        // await db.collection("stockdatadaywise").updateOne(
        //     {},
        //     {
        //     $set: {
        //         mondayindianData,
        //         tuesdayindianData,
        //         weddayindianData,
        //         thursdayindianData,
        //         fridayindianData,
        //     },
        //     },
        //     { upsert: true }
        // );
        
        ////////////////////////////
        // const StockDataDayWise = require('./models/StockDataDayWise'); // Assuming the model file is in './models/StockDataDayWise'

await StockDataDayWise.updateOne(
    {},
    { 
        $set: { 
            mondayindianData,
            tuesdayindianData,
            weddayindianData,
            thursdayindianData,
            fridayindianData,
        } 
    },
    { upsert: true }
);


        // Log or process the new variable arrays
        // console.log("mondayindianData:", mondayindianData);
        // console.log("tuesdayindianData:", tuesdayindianData);
        // console.log("weddayindianData:", weddayindianData);
        // console.log("thursdayindianData:", thursdayindianData);
        // console.log("fridayindianData:", fridayindianData);

        // If needed, you can return the new variable arrays
        return {
            mondayindianData,
            tuesdayindianData,
            weddayindianData,
            thursdayindianData,
            fridayindianData,
        };
        } catch (error) {
        console.error("Error retrieving day-wise data:", error);
        throw error; // You can choose to handle the error differently if needed
        }
    },
    };

    // Schedule the function to run every minute
    schedule.scheduleJob("* * * * *", async () => {
    await dayWiseDataController.getAndSaveDayWiseData();
    });
    // Example of correct export default statement
    export default dayWiseDataController;
    

    /////////////////////////////////////////////
