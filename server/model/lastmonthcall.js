import mongoose from 'mongoose';
import { Schema } from 'mongoose';

const LastMonthDataSchema = new Schema({
  // uniqid: { type: String, required: true }, // Unique identifier for the entry
  
  stockticker: { type: String, required: true }, // Ticker
  stockname: { type: String, required: true }, // Stock name
  stockBuyprice: { type: Number, required: true }, // Price
  buydate: { type: Date, required: true }, // Buy date
  action: { type: String, required: true }, // Buy, Hold, or Exit Buy
  portfolioname: { type: String, required: true }, // Name of the portfolio (e.g., BHSdateData)
  sellprice: { type: Number, default: null }, // Initially empty
  sellmaxprice: { type: Number, default: null }, // Initially empty
  sellminprice: { type: Number, default: null }, // Initially empty
  selldate: { type: Date, default: null }, // Initially empty
  bookpercentage: { type: Number, default: null }, // Initially empty
  weekComplate: { type: String, default: null},
  target: { type: Number, required: true }, // Target price
  stoploss: { type: Number, required: true }, // Stop loss price
  notification: { type: String, default: null},
  expectedExitDate: { type: Date, default: null }, // Newly added field for expected exit date
});

const LastMonthData = mongoose.model('LastMonthData', LastMonthDataSchema);
export default LastMonthData;
