
// const express = require("express");
const { getNote, postNote, putNote, deleteNote } = require("../controller/noteCon")
const isAdmin = require("../middleware/admin")

const route = require("express").Router()

route.get("/", getNote)
route.post("/", isAdmin, postNote)
route.put("/:id", isAdmin, putNote)
route.delete("/:id", isAdmin, deleteNote)

module.exports = route
