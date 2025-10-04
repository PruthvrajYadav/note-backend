const mongoose = require("mongoose")

const Note = require("../model/note")

exports.getNote = async (req, res) => {
    try {
        const data = await Note.find()
        return res.json({ errors: false, data: data })
    } catch (error) {
        return res.status(500).json({ errors: true, message: error.message })
    }
}


exports.postNote = async (req, res) => {
    try {
        const data = await Note.create(req.body)
        return res.json({ errors: false, data: data })
    } catch (error) {
        return res.status(500).json({ errors: true, message: error.message })
    }
}


exports.putNote = async (req, res) => {
    try {
        const data = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true })
        return res.json({ errors: false, data: data })
    } catch (error) {
        return res.status(500).json({ errors: true, message: error.message })
    }
}


exports.deleteNote = async (req, res) => {
    try {
        const data = await Note.findByIdAndDelete(req.params.id)
        return res.json({ errors: false, data: data })
    } catch (error) {
        return res.status(500).json({ errors: true, message: error.message })
    }
}