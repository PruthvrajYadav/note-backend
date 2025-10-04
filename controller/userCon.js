const User = require("../model/user")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

exports.getUser = async (req, res) => {
    try {
        const data = await User.find().populate("noteId")
        return res.json({ errors: false, data: data })
    } catch (error) {
        return res.status(500).json({ errors: true, message: error.message })
    }
}


exports.register = async (req, res) => {
    try {
        const userExit = await User.findOne({ email: req.body.email })
        if (userExit) return res.status(500).json({ errors: true, message: error.message })

        req.body.password = await bcrypt.hash(req.body.password, 10)

        const data = await User.create(req.body)
        return res.json({ errors: false, data: data })

    } catch (error) {
        return res.status(500).json({ errors: true, message: error.message })
    }
}




exports.login = async (req, res) => {
    try {
        const userExit = await User.findOne({ email: req.body.email })
        if (!userExit) return res.status(500).json({ errors: true, message: "email or password is already exit" })

        const validPassword = await bcrypt.compare(req.body.password, userExit.password)
        if (!validPassword) return res.status(500).json({ errors: true, message: "email or password is invalid" })

        const token = await jwt.sign({ _id: userExit._id }, process.env.SEC)


        return res.json({ errors: false, data: { user: userExit, token: token } })

    } catch (error) {
        return res.status(500).json({ errors: true, message: error.message })
    }
}