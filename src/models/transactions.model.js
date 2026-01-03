import mongoose from "mongoose";


const TransactionSchema = new mongoose.Schema({
    amount: Number,
    type: String,
    description: String,
    category: String,
    userId: String
})

export default mongoose.model("Transaction", TransactionSchema)