        const socket = io()

        const formulario = document.getElementById('form')
        
        
        const mensaje = document.getElementById('mensaje')
        const nombre = document.getElementById('nombre')
        const texto = document.getElementById('input')
        //const mensaje = document.getElementById('mensaje')

        formulario.addEventListener('submit', (e)=>{
            e.preventDefault()

            const datos = {
            nombre: document.getElementById('nombre').value,
            texto: document.getElementById('input').value
        }
        //     if(texto.value){
        //         socket.emit('chat message', texto.value)
        //         texto.value = ''
        //     }
        // 

        socket.emit('mensaje completo', datos)
        texto.value = ''
        })

        let conteo = null

        socket.on('numero cliente', (numero) =>{
            conteo =numero
            console.log(`Eres el cliente numero es: ${conteo}`)
        })

        socket.on('chat', (mensaje) =>{
            const texto = mensaje.map(dato =>{
                return `<div>
                <strong>${dato.nombre}</strong>: 
                <em> ${dato.texto}</em>
                </div>`
            }).join('')
            document.getElementById('mensaje').innerHTML = texto
        })

        socket.on('chat message', (me)=>{ // capturamos los mensajes de los clientes (chat message)
            const item = document.createElement('li')
            item.textContent = me
            mensaje.appendChild(item)
            window.scrollTo(0, document.body.scrollHeight)      //calcular el alto de la pantalla y permitimos que haga scroll
        })
        