import express from "express"
// import router from "./routes/course-route.js";
// import { errorHandler } from "./middlewares/error-handler.js";

const app = express()
const port = 8080;
app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hello, Backend")
})

// app.use("/67130500105/api", router)

// app.use(errorHandler)

app.listen(port, () => {
    console.log(`Backend listening on port ${port}`);
})