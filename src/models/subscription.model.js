import mongoose, { Schema } from "mongoose";

const subscriptionSchema = new Schema({
  subscriber: {
    type: Schema.Types.ObjectId,
    ref: "User",    
  },
  Channel: {
    type: Schema.Types.ObjectId,
    ref: "User",   
  }
  
}, { timestamps: true });



const Subscription = mongoose.model("Subscription", subscriptionSchema);

export default Subscription;
