const app= require('./src/app.js');
require('dotenv').config();
const { connectDB}= require('./src/config/database.js');

const PORT= process.env.PORT || 3000;
const ai= require('./src/services/Ai.service.js');

// ai();

connectDB();
app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
})

