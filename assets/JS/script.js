class AdministradorUsuarios {
    constructor() {
        this.usuarios = []; //aquí se crea la propiedad(mi ayuda memoria)


        const xhr = new XMLHttpRequest(); //// esto es lo que conecta con el servidor
//metodo del http para traer la info con el get y el sitio que estaba en la tarea.
        xhr.open("GET", "https://jsonplaceholder.typicode.com/users");

        xhr.onload = () => {
            if (xhr.status === 200) {  
                this.usuarios = JSON.parse(xhr.responseText);
                console.log("Datos cargados correctamente:", this.usuarios);
            } else {
                console.log("Error al cargar los datos");
            }
        };

        xhr.send(); //aquí si se envía la solicitud
    }

    listarNombres() {
        this.usuarios.forEach(usuario => {
            console.log(usuario.name);
        });
    }

    buscarUsuarioPorNombre() {
        const nombreBuscado = prompt("Ingresa el nombre del usuario:");

        const usuarioEncontrado = this.usuarios.find(usuario =>
            usuario.name.toLowerCase() === nombreBuscado.toLowerCase()
        );

        return usuarioEncontrado;
    }

    buscarInfoBasica() {
        const usuario = this.buscarUsuarioPorNombre();

        if (usuario) {
            console.log("Username:", usuario.username);
            console.log("Correo:", usuario.email);
        } else {
            console.log("Usuario no encontrado");
        }
    }

    buscarDireccion() {
        const usuario = this.buscarUsuarioPorNombre();

        if (usuario) {
            console.log("Dirección:");
            console.log("Calle:", usuario.address.street);
            console.log("Suite:", usuario.address.suite);
            console.log("Ciudad:", usuario.address.city);
            console.log("Código postal:", usuario.address.zipcode);
            console.log("Geo lat:", usuario.address.geo.lat);
            console.log("Geo lng:", usuario.address.geo.lng);
        } else {
            console.log("Usuario no encontrado");
        }
    }

    buscarInfoAvanzada() {
        const usuario = this.buscarUsuarioPorNombre();

        if (usuario) {
            console.log("Teléfono:", usuario.phone);
            console.log("Sitio web:", usuario.website);

            console.log("Compañía:");
            console.log("Nombre:", usuario.company.name);
            console.log("Catchphrase:", usuario.company.catchPhrase);
            console.log("BS:", usuario.company.bs);
        } else {
            console.log("Usuario no encontrado");
        }
    }

    listarCompanias() {
        this.usuarios.forEach(usuario => {
            console.log("Compañía:", usuario.company.name);
            console.log("Frase clave:", usuario.company.catchPhrase);
        });
    }

    listarNombresOrdenados() {
        const nombresOrdenados = this.usuarios
            .map(usuario => usuario.name)
            .sort(); //ordena los usuarios 

        nombresOrdenados.forEach(nombre => {
            console.log(nombre);
        });
    }
}

const usuarios = new AdministradorUsuarios();

