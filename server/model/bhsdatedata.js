import mongoose from 'mongoose';
import { Schema } from 'mongoose';

// Define the schema for BHSdateData
const BHSdateDataSchema = new Schema({
  date: { type: Date, required: true, unique: true }, // Add date field
  TodayDate: {
    Buy: [{ type: Schema.Types.Mixed }], // Assuming the structure of Buy, Hold, and Sell arrays
    Hold: [{ type: Schema.Types.Mixed }],
    exitbuy: [{ type: Schema.Types.Mixed }]
  }
});

// Create and export the model for BHSdateData
const BHSdateData = mongoose.model('BHSdateData', BHSdateDataSchema);

export default BHSdateData;