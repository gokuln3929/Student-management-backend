
require("dotenv").config();

const express = require("express");
const dbConnect = require("./config/dbConnect");
const studentRoute = require("./routes/studentRoutes");

const app = express();

app.use(express.json());

// Connect MongoDB before handling API requests
app.use(async (req, res, next) => {
    try {
        await dbConnect();
        next();
    } catch (error) {
        console.log("Database Error:", error.message);
        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

// Home route
app.get("/", (req, res) => {
    res.send("Backend is running successfully");
});

// Student routes
app.use("/students", studentRoute);

// Export Express app for Vercel
module.exports = app;

// Run local server only
if (require.main === module) {
    app.listen(3000, () => {
        console.log("Server Running on Port 3000");
    });
}


// require("dotenv").config();

// const express = require("express");
// const dbConnect = require("./config/dbConnect");
// const studentRoute = require("./routes/studentRoutes");

// const app = express();

// app.use(express.json());
// app.use("/students", studentRoute);

// app.get("/", (req, res) => {
//     res.send("Backend is running successfully");
// });

// const startServer = async () => {
//     try {
//         await dbConnect();

//         app.listen(3000, () => {
//             console.log("Server Running on Port 3000");
//         });
//     } catch (error) {
//         console.log("Unable to start server:", error.message);
//         process.exit(1);
//     }
// };

// startServer();
// require("dotenv").config();

// const express = require("express");
// const dbConnect = require("./config/dbConnect");
// const studentRoute = require("./routes/studentRoutes");

// const app = express();

// app.use(express.json());

// // Database connection
// app.use(async (req, res, next) => {
//     try {
//         await dbConnect();
//         next();
//     } catch (error) {
//         res.status(500).json({
//             message: "Database connection failed"
//         });
//     }
// });

// // Student routes
// app.use("/students", studentRoute);

// // Home route
// app.get("/", (req, res) => {
//     res.send("Backend is running successfully");
// });

// // Local server execution
// if (require.main === module) {
//     app.listen(3000, async () => {
//         try {
//             await dbConnect();
//             console.log("MongoDB connection established");
//             console.log("Server running on port 3000");
//         } catch (error) {
//             console.log("Database connection failed:", error.message);
//             process.exit(1);
//         }
//     });
// }

// Export Express app for Vercel
// module.exports = app;


// require("dotenv").config();
// const express = require("express");
// const dbConnect = require("./config/dbConnect");
// const studentRoute = require("./routes/studentRoutes");

// const app = express();

// app.use(express.json());

// app.use(async (req, res, next) => {
//     try {
//         await dbConnect();
//         next();
//     } catch (error) {
//         res.status(500).json({
//             message: "Database connection failed"
//         });
//     }
// });

// app.use("/students", studentRoute);

// app.get("/", (req, res) => {
//     res.send("Backend is running successfully");
// });

// module.exports = app;


// const express=require("express");
// const  dbConnect = require("./config/dbConnect");
// const studentRoute=require("./routes/studentRoutes");

// const app=express();

// app.use(express.json());
// app.use("/students",studentRoute);

// const startServer =async()=>{
// await dbConnect();
// app.listen(3000,()=>{
//     console.log("Server Starting 3000");
    
// });
// }
// startServer();