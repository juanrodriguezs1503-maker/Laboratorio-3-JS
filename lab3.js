//Ejercicio 1
function Libro(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
    this.prestado = false;

    this.prestar = function() {
        if (!this.prestado) {
            this.prestado = true;
            return `"${this.titulo}" ha sido prestado.`;
        } else {
            return `Error: "${this.titulo}" ya está prestado.`;
        }
    };

    this.devolver = function() {
        if (this.prestado) {
            this.prestado = false;
            return `"${this.titulo}" ha sido devuelto.`;
        } else {
            return `Error: "${this.titulo}" no estaba prestado.`;
        }
    };
}

let libro1 = new Libro("Poesia para hechizados", "Porfirio Barba Jacob");


console.log(libro1.prestar());
console.log(libro1.prestar());
console.log(libro1.devolver());
console.log(libro1.devolver());


//Ejercicio 2

function ListaCompras() {
    this.productos = []; 

    this.agregar = function(producto) {
        this.productos.push(producto);
    };

    this.mostrar = function() {
        console.log("Lista de Compras:");
        for (let i = 0; i < this.productos.length; i++) {
            console.log((i + 1) + ". " + this.productos[i]);
        }
    };
}

let miLista = new ListaCompras();

miLista.agregar("Manzanas");
miLista.agregar("Leche");
miLista.agregar("Pan");
miLista.mostrar();

//Ejercicio 3
function Reproductor() {
    this.estado = "detenido"; 

    this.play = function() {
        if (this.estado === "detenido" || this.estado === "pausado") {
            this.estado = "reproduciendo";
            console.log(" Reproduciendo música...");
        } else {
            console.log(" Ya se está reproduciendo.");
        }
    };

    this.pausar = function() {
        if (this.estado === "reproduciendo") {
            this.estado = "pausado";
            console.log(" Música pausada.");
        } else {
            console.log(" No hay música reproduciéndose.");
        }
    };

    this.detener = function() {
        this.estado = "detenido";
        console.log(" Música pqusada.");
    };
}

let miReproductor = new Reproductor();

miReproductor.play();   
miReproductor.play();    
miReproductor.pausar();  

//ejercicio 4
function Carrito() {
    this.productos = []; 
    this.total = 0;      

    this.agregarProducto = function(nombre, precio) {
        this.productos.push({ nombre: nombre, precio: precio });
        this.total += precio;
        console.log(` Producto agregado: ${nombre} ($${precio})`);
    };

    this.calcularDescuento = function() {
        if (this.total > 100) {
            let descuento = this.total * 0.10;
            let totalFinal = this.total - descuento;
            console.log(` 10% aplicado. Total: $${totalFinal}`);
        } else if (this.total > 50 && this.total <= 100) {
            let descuento = this.total * 0.05;
            let totalFinal = this.total - descuento;
            console.log(` 5% aplicado. Total: $${totalFinal}`);
        } else {
            console.log(`sin descuento: $${this.total}`);
        }
    };
}



