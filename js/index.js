const container = document.getElementById('gridContainer')


fetch('https://hp-api.onrender.com/api/characters')
    .then(response => response.json())
    .then(data => {
           
        data.forEach(character => {
            const miElemento = document.createElement('div')
            miElemento.classList.add('potter-card', character.house)
            miElemento.innerHTML = `
                <img src="${character.image}" alt="" class="potter__image">
                <h4>${character.name}</h4>
                <p>${character.house}</p>
                
            `
            container.appendChild(miElemento)
        })
    })
    
    .catch(error => console.error(error))

    // Pasos para crear un elemento en JavaScript:
        // 1. creamos el elemento dentro de una variable
            //const miElemento = document.createElement('div')
        // 2. estilizamos el elemento recién creado
            //miElemento.classList.add('potter-card')
        // 3. dar contenido al nuevo elemento
            //miElemento.innerHTML = `<img src="${data.image}" alt="" class="potter__image">`
        // 4. asignarle este elemento hijo a un contenedor que lo muestre en la web
            //container.appendChild(miElemento) - no se pone '' porque no queremos adjuntarle una palabra, queremos adjuntarle un objeto