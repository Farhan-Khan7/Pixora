require('dotenv').config();
const app = require('./src/app');
const connectToDB = require('./src/config/databaseConnect');



// Database connection call
connectToDB();

const port = process.env.PORT;
app.listen(port , () => {
    console.log(`Server is running on port : ${port}`)
})


