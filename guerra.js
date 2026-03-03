// Variables de estado
let guerreroTodos = []
let jugadorId = null 
let ataqueJugador
let ataqueEnemigo
let VidasJugador = 5
let vidasEnemigo = 5
let mascotaJugadorObjeto
let enemigoMascotaObjeto 
let intervalo
let lienzo

// Elementos del DOM
const sectionSeleccionarMascota = document.getElementById("seleccionar-mascota")
const sectionVerMapa = document.getElementById("ver-mapa")
const mapa = document.getElementById("mapa")
const contenedorTarjeta = document.getElementById("contenedorTarjeta")
const contenedorAtaques = document.getElementById("contenedorAtaques")
const sectionSeleccionarAtaque = document.getElementById("seleccionar-ataque")
const seccionReiniciar = document.getElementById("reiniciar")
const botonMascotaJugador = document.getElementById("boton-mascota")
const spanMascotaJugador = document.getElementById("mascota-jugador")
const spanMascotaEnemigo = document.getElementById("mascota-enemigo")

// Configuración del Mapa
let mapabackground = new Image()
mapabackground.src = "asse/mapa.jpg" 

let anchoDelMapa = window.innerWidth - 20
const anchoMaximoDelMapa = 600

if (anchoDelMapa > anchoMaximoDelMapa) {
    anchoDelMapa = anchoMaximoDelMapa
}

let alturaQueBuscamos = anchoDelMapa * 400 / 600
mapa.width = anchoDelMapa 
mapa.height = alturaQueBuscamos

class Guerreros {
    constructor(nombre, foto, vida) {
        this.nombre = nombre
        this.foto = foto
        this.vida = vida
        this.ataques = []
        this.x = aleatorio(0, mapa.width - 60)
        this.y = aleatorio(0, mapa.height - 60)
        this.ancho = 60
        this.alto = 60
        this.mapafoto = new Image()
        this.mapafoto.src = foto
        this.velocidadX = 0
        this.velocidadY = 0
    }

    pintar() {
        lienzo.drawImage(this.mapafoto, this.x, this.y, this.ancho, this.alto)
    }
}

// Creación de Personajes
let hipopotamo = new Guerreros("hipopotamo", "asse/Cute little Hippo.jpg", 5)
let dragon = new Guerreros("dragon", "asse/Animal sticker set with a green color scheme….jpg", 5)
let murcielago = new Guerreros("murcielago", "asse/Sweet kawaii bat artwork with rosy cheeks and big….jpg", 5)
let cebolla = new Guerreros("cebolla", "asse/Onions are a delicious and versatile vegetable….jpg", 5)
let humano = new Guerreros("humano", "asse/Fuerte guerrero espartano Vector Premium….jpg", 5)
let odin = new Guerreros("odin", "asse/Allfather Adorable 🦉 Wise, mighty, and just a….jpg", 5)

hipopotamo.ataques.push({ nombre: 'AGUA 💧', id: 'boton-agua' }, { nombre: 'PLANTA 🌱', id: 'boton-planta' }, { nombre: 'NEUTRO 🥈', id: 'boton-neutro' })
dragon.ataques.push({ nombre: 'FUEGO 🔥', id: 'boton-fuego' }, { nombre: 'ELECTRICO ⚡', id: 'boton-electrico' }, { nombre: 'OSCURIDAD 🕶', id: 'boton-oscuridad' })
murcielago.ataques.push({ nombre: 'OSCURIDAD 🕶', id: 'boton-oscuridad' }, { nombre: 'AGUA 💧', id: 'boton-agua' }, { nombre: 'NEUTRO 🥈', id: 'boton-neutro' })
cebolla.ataques.push({ nombre: 'PLANTA 🌱', id: 'boton-planta' }, { nombre: 'FUEGO 🔥', id: 'boton-fuego' }, { nombre: 'ELECTRICO ⚡', id: 'boton-electrico' })
humano.ataques.push({ nombre: 'NEUTRO 🥈', id: 'boton-neutro' }, { nombre: 'FUEGO 🔥', id: 'boton-fuego' }, { nombre: 'AGUA 💧', id: 'boton-agua' })
odin.ataques.push({ nombre: 'ELECTRICO ⚡', id: 'boton-electrico' }, { nombre: 'OSCURIDAD 🕶', id: 'boton-oscuridad' }, { nombre: 'PLANTA 🌱', id: 'boton-planta' })

guerreroTodos.push(hipopotamo, dragon, murcielago, cebolla, humano, odin)

function iniciarJuego() {
    sectionSeleccionarAtaque.style.display = 'none'
    seccionReiniciar.style.display = 'none'

    guerreroTodos.forEach((guerrero) => {
        let tarjeta = `
        <input type="radio" name="mascota" id="${guerrero.nombre}" />
        <label class="tarjeta-mascota" for="${guerrero.nombre}">
            <img src="${guerrero.foto}" alt="${guerrero.nombre}">
            <span>${guerrero.nombre}</span>
        </label>`
        contenedorTarjeta.innerHTML += tarjeta
    })

    botonMascotaJugador.addEventListener("click", seleccionarMascotaJugador)
    document.getElementById("boton-reiniciar").addEventListener("click", reiniciarJuego)
    
    unirseAlJuego()
}

function unirseAlJuego() {
    fetch("http://localhost:8080/unirse")
        .then(function (res) {
            if (res.ok) {
                res.text().then(function (respuesta) {
                    console.log("Tu ID de jugador es:", respuesta)
                    jugadorId = respuesta
                })
            }
        })
}

function seleccionarMascotaJugador() {
    let seleccionado = false
    guerreroTodos.forEach((guerrero) => {
        if (document.getElementById(guerrero.nombre).checked) {
            spanMascotaJugador.innerHTML = guerrero.nombre
            mascotaJugadorObjeto = guerrero
            seleccionado = true
        }
    })

    if (seleccionado) {
        seleccionarGuerreroServidor(mascotaJugadorObjeto.nombre)
        sectionSeleccionarMascota.style.display = "none"
        sectionVerMapa.style.display = "flex"
        iniciarMapa()
    } else {
        alert("¡Debes seleccionar una mascota!")
    }
}

function seleccionarGuerreroServidor(nombreGuerrero) {
    fetch(`http://localhost:8080/guerrero/${jugadorId}`, {
        method: "post",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            guerrero: nombreGuerrero
        })
    })
}

function iniciarMapa() {
    lienzo = mapa.getContext("2d")
    let indiceEnemigo = aleatorio(0, guerreroTodos.length - 1)
    enemigoMascotaObjeto = guerreroTodos[indiceEnemigo]
    
    intervalo = setInterval(pintarCanvas, 50)
    window.addEventListener('keydown', presionarTecla)
    window.addEventListener('keyup', detenerMovimiento)
}

function pintarCanvas() {
    mascotaJugadorObjeto.x += mascotaJugadorObjeto.velocidadX
    mascotaJugadorObjeto.y += mascotaJugadorObjeto.velocidadY
    
    lienzo.clearRect(0, 0, mapa.width, mapa.height)
    lienzo.drawImage(mapabackground, 0, 0, mapa.width, mapa.height)
    
    mascotaJugadorObjeto.pintar()
    enemigoMascotaObjeto.pintar()

    if (mascotaJugadorObjeto.velocidadX !== 0 || mascotaJugadorObjeto.velocidadY !== 0) {
        revisarColision(enemigoMascotaObjeto)
    }
}

function revisarColision(enemigo) {
    const arribaEnemigo = enemigo.y
    const abajoEnemigo = enemigo.y + enemigo.alto
    const derechaEnemigo = enemigo.x + enemigo.ancho
    const izquierdaEnemigo = enemigo.x

    const arribaJugador = mascotaJugadorObjeto.y
    const abajoJugador = mascotaJugadorObjeto.y + mascotaJugadorObjeto.alto
    const derechaJugador = mascotaJugadorObjeto.x + mascotaJugadorObjeto.ancho
    const izquierdaJugador = mascotaJugadorObjeto.x

    if(abajoJugador < arribaEnemigo || arribaJugador > abajoEnemigo || derechaJugador < izquierdaEnemigo || izquierdaJugador > derechaEnemigo) {
        return
    }

    detenerMovimiento()
    clearInterval(intervalo)
    sectionVerMapa.style.display = "none"
    sectionSeleccionarAtaque.style.display = "flex"
    spanMascotaEnemigo.innerHTML = enemigo.nombre
    extraerAtaques(mascotaJugadorObjeto.ataques)
}

// Funciones de Movimiento
window.moverDerecha = function() { mascotaJugadorObjeto.velocidadX = 5 }
window.moverIzquierda = function() { mascotaJugadorObjeto.velocidadX = -5 }
window.moverAbajo = function() { mascotaJugadorObjeto.velocidadY = 5 }
window.moverArriba = function() { mascotaJugadorObjeto.velocidadY = -5 }
window.detenerMovimiento = function() {
    mascotaJugadorObjeto.velocidadX = 0
    mascotaJugadorObjeto.velocidadY = 0
}

function presionarTecla(event) {
    switch (event.key.toLowerCase()) {
        case 'w': case 'arrowup': moverArriba(); break
        case 's': case 'arrowdown': moverAbajo(); break
        case 'a': case 'arrowleft': moverIzquierda(); break
        case 'd': case 'arrowright': moverDerecha(); break
    }
}

function extraerAtaques(ataques) {
    contenedorAtaques.innerHTML = ""
    ataques.forEach((ataque) => {
        let boton = document.createElement('button')
        boton.className = 'boton-ataque'
        boton.textContent = ataque.nombre
        boton.addEventListener('click', (e) => {
            ataqueJugador = e.target.textContent.split(' ')[0].toUpperCase()
            ataqueAleatorioEnemigo()
        })
        contenedorAtaques.appendChild(boton)
    })
}

function ataqueAleatorioEnemigo() {
    let ataques = ["FUEGO", "AGUA", "PLANTA", "OSCURIDAD", "NEUTRO", "ELECTRICO"]
    ataqueEnemigo = ataques[aleatorio(0, 5)]
    combate()
}

function combate() {
    let spanVJ = document.getElementById("vidas-Jugador")
    let spanVE = document.getElementById("Vidas-Enemigo")

    if (ataqueEnemigo == ataqueJugador) {
        crearMensaje("EMPATE 🤝")
    } else if (
        (ataqueJugador == "FUEGO" && (ataqueEnemigo == "PLANTA" || ataqueEnemigo == "NEUTRO")) ||
        (ataqueJugador == "AGUA" && (ataqueEnemigo == "FUEGO" || ataqueEnemigo == "ELECTRICO")) ||
        (ataqueJugador == "PLANTA" && (ataqueEnemigo == "AGUA" || ataqueEnemigo == "OSCURIDAD")) ||
        (ataqueJugador == "OSCURIDAD" && (ataqueEnemigo == "FUEGO" || ataqueEnemigo == "ELECTRICO")) ||
        (ataqueJugador == "NEUTRO" && (ataqueEnemigo == "ELECTRICO" || ataqueEnemigo == "OSCURIDAD")) ||
        (ataqueJugador == "ELECTRICO" && (ataqueEnemigo == "OSCURIDAD" || ataqueEnemigo == "AGUA"))
    ) {
        crearMensaje("GANASTE 🎉")
        vidasEnemigo--
        spanVE.innerHTML = vidasEnemigo
    } else {
        crearMensaje("PERDISTE 💀")
        VidasJugador--
        spanVJ.innerHTML = VidasJugador
    }
    revisarvidas()
}

function revisarvidas(){
    if (vidasEnemigo <= 0) {
        crearMensajefinal("¡GANASTE LA GUERRA! 🏆")
    } else if (VidasJugador <= 0) {
        crearMensajefinal("HAS SIDO DERROTADO... ❌")
    }
}

function crearMensaje(resultado) {
    document.getElementById("resultado").innerHTML = resultado
    let pJ = document.createElement("p"); pJ.innerHTML = ataqueJugador
    let pE = document.createElement("p"); pE.innerHTML = ataqueEnemigo
    document.getElementById("ataque-Del-Jugador").appendChild(pJ)
    document.getElementById("ataque-Del-Enemigo").appendChild(pE)
}

function crearMensajefinal(resultadofinal) {
    document.getElementById("mensaje").innerHTML = resultadofinal
    document.querySelectorAll('.boton-ataque').forEach(b => b.disabled = true)
    seccionReiniciar.style.display = "block"
}

function reiniciarJuego() { location.reload() }

function aleatorio(min, max) { return Math.floor(Math.random() * (max - min + 1) + min) }

window.addEventListener("load", iniciarJuego)