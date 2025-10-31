import mongoose from "mongoose";

const connectDB = async () => {
    try {
       await mongoose.connect(process.env.MANGO_URI, {

       }) ;
       console.log("MangoDB Connected...!")
    } catch (error) {
        console.log("Error connecting to MangoDB:", error.message);
        process.exit(1);
    }
}

export default connectDB;
// module.exports={connectDB}