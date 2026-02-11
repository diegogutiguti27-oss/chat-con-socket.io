console.clear()

const express = require('express')
const {join} = require('node:path')
//importamos exclusivamente la clase createsever del modulo http de node
const {createServer} = require('node:http')

const app = express()
const server = createServer(app)        // inicializamos la instancia para ser manejador de rutas del servidor http

const dotenv = require('dotenv')
dotenv.config()

const {Server} = require('socket.io')
const { emit } = require('node:process')

const io = new Server(server)            // creamos la instancia de socket io pasando el sevidor http

const os = require('os')

const puerto = process.env.PUERTO

app.use(express.static('public'))


// app.get('/', (req,resp)=>{              // creamos la ruta para comprobar la conexión
//     resp.send('<h1>Hola desde el servidor</h1>')
// })

app.get('/', (req,resp)=>{              // incorporar la interfaz de usuario
    resp.sendFile(join(__dirname, 'index.html'))
})

let contarclientes = 1  //variable de control de conexiones

io.on('connection', (socket)=>{                        // accedemos al evento de conexion de socket.io para conexiones entrantes para mostrarlas por consola
    console.log('un cliente nuevo se ha conectado')

    socket.contarclientes = contarclientes++              // asociamos el socket a la variable incrementada

    socket.emit('numero cliente', socket.contarclientes)   // establecer el evento de envio del numero de cliente

    socket.on('disconnect', ()=>{
        console.log('un cliente se ha desconectado')
    })
})


// io.on('connection', (socket)=>{                        // accedemos al evento de conexion de socket.io para conexiones entrantes para mostrarlas por consola
//     const usuario = os.hostname()
//     // console.log('un cliente nuevo se ha conectado')
//     socket.on('chat message', (mensaje)=>{
//         io.emit('chat message', usuario + '// ' + 'Cliente' + socket.contarclientes + ': ' + mensaje)
//     })
    
// })

let chat = [] 

io.on('connection', (socket) =>{
    socket.on('mensaje completo', (mensaje) =>{
        console.log('mensaje completo', mensaje)
        chat.push(mensaje)
        io.sockets.emit('chat', chat)
    })
})

server.listen(puerto, ( ) =>{
    console.log(`Servidor escuchando por el puerto en http://localhost:${puerto}`)
})

