import BHSdateData from '../model/bhsdatedata.js'; // Import your model here
import Recommended from '../model/recommended.js'; // Import your model here
import Longterm from '../model/longterm.js'; // Import your model here
import Shortterm from '../model/shortterm.js'; // Import your model here
import Risklover from '../model/risklover.js'; // Import your model here
import Riskever from '../model/riskever.js'; // Import your model here

// Controller function to fetch stock data
export const getstockByallportfolio = async (request, response) => {
    try {
        // Fetch data from the model
        const data = await BHSdateData.find();

        // Check if data is empty
        if (!data || data.length === 0) {
            return response.status(404).json({ message: 'Data not found' });
        }

        // Map the fetched data to the desired response structure
        const responseData = data.map(item => ({
            date: item.date,
            TodayDate: {
                Buy: item.TodayDate.Buy,
                Hold: item.TodayDate.Hold,
                exitbuy: item.TodayDate.exitbuy
            }
        }));

        // If data is found, return it
        return response.status(200).json(responseData);
    } catch (error) {
        // Handle errors
        return response.status(500).json({ error: error.message });
    }
};


export const getstockBytodayportfolio = async (request, response) => {
    try {
        // Fetch the last document (record) from the collection
        const data = await BHSdateData.find().sort({ date: -1 }).limit(1);

        // Check if data is empty
        if (data.length === 0) {
            return response.status(404).json({ message: 'Data not found' });
        }

        // If data is found, return it
        return response.status(200).json(data[0]); // Return the first (and only) element
    } catch (error) {
        // Handle errors
        return response.status(500).json({ error: error.message });
    }
};

export const getstockByallworld = async (request, response) => {
    try {
        // Fetch data from the model
        const data = await Recommended.find();

        // Check if data is empty
        if (!data || data.length === 0) {
            return response.status(404).json({ message: 'Data not found' });
        }

        // Map the fetched data to the desired response structure
        const responseData = data.map(item => ({
            date: item.date,
            TodayDate: {
                Buy: item.TodayDate.Buy,
                Hold: item.TodayDate.Hold,
                exitbuy: item.TodayDate.exitbuy
            }
        }));
        // If data is found, return it
        return response.status(200).json(responseData);
    } catch (error) {
        // Handle errors
        return response.status(500).json({ error: error.message });
    }
};

export const getstockBysortterm = async (request, response) => {
    try {
        // Fetch data from the model
        const data = await Shortterm.find();

        // Check if data is empty
        if (!data || data.length === 0) {
            return response.status(404).json({ message: 'Data not found' });
        }

        // Map the fetched data to the desired response structure
        const responseData = data.map(item => ({
            date: item.date,
            TodayDate: {
                Buy: item.TodayDate.Buy,
                Hold: item.TodayDate.Hold,
                exitbuy: item.TodayDate.exitbuy
            }
        }));
        // If data is found, return it
        return response.status(200).json(responseData);
    } catch (error) {
        // Handle errors
        return response.status(500).json({ error: error.message });
    }
};

export const getstockBylongterm = async (request, response) => {
    try {
        // Fetch data from the model
        const data = await Longterm.find();

        // Check if data is empty
        if (!data || data.length === 0) {
            return response.status(404).json({ message: 'Data not found' });
        }

        // Map the fetched data to the desired response structure
        const responseData = data.map(item => ({
            date: item.date,
            TodayDate: {
                Buy: item.TodayDate.Buy,
                Hold: item.TodayDate.Hold,
                exitbuy: item.TodayDate.exitbuy
            }
        }));
        // If data is found, return it
        return response.status(200).json(responseData);
    } catch (error) {
        // Handle errors
        return response.status(500).json({ error: error.message });
    }
};

export const getstockByrisklover = async (request, response) => {
    try {
        // Fetch data from the model
        const data = await Risklover.find();

        // Check if data is empty
        if (!data || data.length === 0) {
            return response.status(404).json({ message: 'Data not found' });
        }

        // Map the fetched data to the desired response structure
        const responseData = data.map(item => ({
            date: item.date,
            TodayDate: {
                Buy: item.TodayDate.Buy,
                Hold: item.TodayDate.Hold,
                exitbuy: item.TodayDate.exitbuy
            }
        }));
        // If data is found, return it
        return response.status(200).json(responseData);
    } catch (error) {
        // Handle errors
        return response.status(500).json({ error: error.message });
    }
};

export const getstockByriskever = async (request, response) => {
    try {
        // Fetch data from the model
        const data = await Riskever.find();

        // Check if data is empty
        if (!data || data.length === 0) {
            return response.status(404).json({ message: 'Data not found' });
        }

        // Map the fetched data to the desired response structure
        const responseData = data.map(item => ({
            date: item.date,
            TodayDate: {
                Buy: item.TodayDate.Buy,
                Hold: item.TodayDate.Hold,
                exitbuy: item.TodayDate.exitbuy
            }
        }));
        // If data is found, return it
        return response.status(200).json(responseData);
    } catch (error) {
        // Handle errors
        return response.status(500).json({ error: error.message });
    }
};