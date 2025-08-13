const express = require('express')

const {getAllPlanets} = require('./planetsController') // planets array, GET giving 200

const planetRouter = express.Router()

planetRouter.get('/planets', getAllPlanets)

module.exports = planetRouter