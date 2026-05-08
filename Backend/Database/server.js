import mongoose from "mongoose";

const connectToDB = async () => {
try {
   await mongoose.connect('mongodb://localhost:27017/carthub');
   console.log('connected to DB!!');
} catch (error) {
    console.error(error.message || '');
}
}

export default connectToDB;