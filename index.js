const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json()) // Esto permite que el servidor lea datos JSON

const jugadores = []

class Jugador {
    constructor(id) {
        this.id = id
        this.guerrero = null
    }

    asignarGuerrero(guerrero) {
        this.guerrero = guerrero
    }
}

class Guerrero {
    constructor(nombre) {
        this.nombre = nombre
    }
}

app.get("/unirse", (req, res) => {
    const id = `${Math.random()}`
    const jugador = new Jugador(id)
    jugadores.push(jugador)
    
    res.setHeader("Access-Control-Allow-Origin", "*")
    res.send(id)
})

app.post("/guerrero/:jugadorId", (req, res) => {
    const jugadorId = req.params.jugadorId || ""
    const nombre = req.body.guerrero || ""
    const guerrero = new Guerrero(nombre)
    
    const jugadorIndex = jugadores.findIndex((jugador) => jugadorId === jugador.id)

    if (jugadorIndex >= 0) {
        jugadores[jugadorIndex].asignarGuerrero(guerrero)
    }
    
    console.log("Jugadores actuales:", jugadores)
    res.end()
})

app.listen(8080, () => {
    console.log("Servidor funcionando en http://localhost:8080")
})

const express = require("express")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

const jugadores = []

class Jugador {
    constructor(id) {
        this.id = id
        this.x = 0
        this.y = 0
        this.guerrero = null
    }

    actualizarPosicion(x, y) {
        this.x = x
        this.y = y
    }
}

app.get("/unirse", (req, res) => {
    const id = `${Math.random()}`
    const jugador = new Jugador(id)
    jugadores.push(jugador)
    res.send(id)
})

app.post("/guerrero/:jugadorId", (req, res) => {
    const jugadorId = req.params.jugadorId || ""
    const nombre = req.body.guerrero || ""
    const jugadorIndex = jugadores.findIndex((j) => j.id === jugadorId)
    if (jugadorIndex >= 0) {
        jugadores[jugadorIndex].guerrero = nombre
    }
    res.end()
})

// NUEVO: Recibir posición del jugador y devolver la de los demás
app.post("/guerrero/:jugadorId/posicion", (req, res) => {
    const jugadorId = req.params.jugadorId || ""
    const x = req.body.x || 0
    const y = req.body.y || 0
    
    const jugadorIndex = jugadores.findIndex((j) => j.id === jugadorId)
    if (jugadorIndex >= 0) {
        jugadores[jugadorIndex].actualizarPosicion(x, y)
    }

    // Filtramos para no enviarte a ti mismo, solo a los rivales
    const enemigos = jugadores.filter((j) => j.id !== jugadorId)
    res.send({ enemigos })
})

app.listen(8080, () => console.log("Servidor en línea en el puerto 8080"))