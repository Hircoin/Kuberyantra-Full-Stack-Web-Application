import mongoose from 'mongoose';
import { Schema } from 'mongoose';

const ClientCallSchema = new Schema({
  userid: { type: String}, // Remove unique: true
  stockticker: { type: String, required: true },
  stockname: { type: String, required: true },
  stockBuyprice: { type: Number, default: null },
  userstockBuyprice: { type: Number, required: true },
  buydate: { type: Date, default: null },
  userbuydate: { type: Date, required: true },
  action: { type: String, default: null },
  portfolioname: { type: String, required: true },
  sellprice: { type: Number, default: null },
  usersellprice: { type: Number, default: null },
  sellmaxprice: { type: Number, default: null },
  sellminprice: { type: Number, default: null },
  selldate: { type: Date, default: null },
  userselldate: { type: Date, default: null },
  bookpercentage: { type: Number, default: null },
  weekComplate: { type: String, default: null },
  target: { type: Number, required: true },//local target
  sttarget: { type: Number, default: null },//short term
  lttarget: { type: Number, default: null },//long term
  ptarget: { type: Number, default: null },//perfect target
  pstoploss: { type: Number, default: null },//portfolio stoploss
  stoploss: { type: Number, required: true },//local stoploss
  defaulttarget: { type: Number, default: null },//defoult user set target
  defaultstoploss: { type: Number, default: null },//default user set stop loss
  defaultquantity: { type: Number, default: null },//user set default buy quantity
  defaultbuyprice: { type: Number, default: null },//default buy price 
  defaultsellprice: { type: Number, default: null },//default sell price 
  notification: { type: String, default: null },
  expectedExitDate: { type: Date, default: null }, // Newly added field for expected exit date
});

const ClientCall = mongoose.model('ClientCall', ClientCallSchema);
export default ClientCall;
