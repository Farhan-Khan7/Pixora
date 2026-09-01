const mongoose = require('mongoose');


async function connectToDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
            .then(() => {
                console.log("Database connected Successfully!")
            })
    } catch (error) {
        console.log(`This is Database Connection Error : ${error}`)
    }
}

module.exports = connectToDB