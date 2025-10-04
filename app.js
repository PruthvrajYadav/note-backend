const mongoose = require("mongoose")
const express = require("express")
require("dotenv/config")

const cors = require("cors")
const note = require("./route/noteroute")
const user = require("./route/userRoute")

const app = express()

app.use(express.json())
app.use(cors())

app.use('/api/note', note)
app.use('/api/user', user)

app.listen(process.env.PORT)

async function DB() {
    try {
        const res = await mongoose.connect(process.env.DB)
        const data = await res.default
        console.log(data.STATES.connected);

    } catch (error) {
        console.log(error.message);

    }
}

DB()