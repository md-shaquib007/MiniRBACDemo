const mongoose = require('mongoose');

const dbConnect = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);

        console.log(`Database connected : ${conn.connection.host}, ${conn.connection.name}`);
    } catch (error) {
        console.log('Error caught : ', error);
        process.exit(1);
    }
};

module.exports = dbConnect;
