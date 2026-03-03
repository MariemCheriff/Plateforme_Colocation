require('dotenv').config();
const express = require("express");
const connect = require("./connection.js");
const cors = require("cors");
const app = express();
const userRoutes= require('./routes/userRoutes.js');
const { notFound,errorHandler } = require("./middlewares/errorMiddleware.js");
const path = require('path');



app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
connect();
// app.use(notFound())
// app.use(errorHandler())

app.use(userRoutes);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});