const mongoose = require('mongoose');


const connectDB = async () => {
try {
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/car_market';
await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
console.log('connected to db');
} catch (err) {
console.error('error connected to Mongodb:', err.message);
process.exit(1);
}
};


module.exports = connectDB;