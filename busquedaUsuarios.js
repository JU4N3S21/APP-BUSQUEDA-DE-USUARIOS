const usuariosContainer = document.getElementById("usuariosContainer");

let usuarios = [];

export const traerUsuarios = async () => {
    const api = await fetch("https://jsonplaceholder.typicode.com/users");
    usuarios = await api.json();
}

export const buscarUsuarios = async (busqueda) => {
    try{
        const resultado = usuarios.filter(usuario => usuario.name.toLowerCase().includes(busqueda.toLowerCase()));

        usuariosContainer.innerHTML = "";

        if (resultado.length === 0){
            const noUsuarios = document.createElement("h2");
            noUsuarios.textContent = "No se encontraron usuarios";
            usuariosContainer.appendChild(noUsuarios);
        }else{
            resultado.forEach(({name, email, address: {city}}) => {
                const tarjeta = document.createElement("div");
                tarjeta.classList.add ("tarjeta");
                const nombre = document.createElement("h2");
                const correo = document.createElement("h2");
                const ciudad = document.createElement("h2");
                nombre.textContent = `Nombre: ${name}`;
                correo.textContent = `Correo: ${email}`;
                ciudad.textContent = `Ciudad: ${city}`;
                tarjeta.appendChild(nombre);
                tarjeta.appendChild(correo);
                tarjeta.appendChild(ciudad);
                usuariosContainer.appendChild(tarjeta);
            });
        }
    } catch (error) {
        console.log(`Error : ${error}`)
    }
}
