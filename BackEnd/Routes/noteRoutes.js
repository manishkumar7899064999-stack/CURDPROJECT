const express = require('express')
const { createNotes, getAllNotes, updatedNotes, delteNotes } = require('../Controllers/notesCtrl')


const noteRoutes = express.Router()

noteRoutes.post('/createNote', createNotes)
noteRoutes.get('/getNotes',getAllNotes)
noteRoutes.put('/updateNote/:id', updatedNotes)
noteRoutes.delete('/deleteNotes/:id',delteNotes)

module.exports = noteRoutes