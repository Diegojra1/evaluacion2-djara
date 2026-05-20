const arrayHobbies = [];

function agregar() {
    const input = document.getElementById("hobby");
    const hobby = input.value;
    if (hobby != "") {
        arrayHobbies.push(hobby);
        actualizar();
        input.value = "";
    }
}

function actualizar() {
    const ul = document.getElementById("hobby-list");
    ul.innerHTML = ""; 
    
    for (let i = 0; i < arrayHobbies.length; i++) {
        const li = document.createElement("li");
        
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerText = arrayHobbies[i];

        const btnEliminar = document.createElement("button");
        btnEliminar.innerText = "Eliminar"; 
        btnEliminar.className = "btn btn-danger btn-sm";

        btnEliminar.onclick = function() {
            eliminar(i);
        }
        
        li.appendChild(btnEliminar);
        ul.appendChild(li);
    }
}

function eliminar(indice) {
    arrayHobbies.splice(indice, 1);

    actualizar();

}
// Validar direccion 
function validarDireccion() {
    const input = document.getElementById("direccion");
    const div = document.getElementById("direccion-msg");
    
    if (input.value.trim() === "") {
        div.innerText = "La dirección es obligatoria.";
        return false;
    } else {
        div.innerText = ""; 
        return true;
    }
}

// Minimo dos aficiones 
function validarAficion() {
    const input = document.getElementById("hobby");
    const div = document.getElementById("hobby-msg");
    
    if (arrayHobbies.length < 2) {
        div.innerText = "debe tener por lo menos 2 aficiones";
        return false;
    }
    else {
        div.innerText = ""; 
        return true;
    }
}


// Validar comuna 
function comunaValida() {
    const input = document.getElementById("comuna");
    const div = document.getElementById("comuna-msg");
    
    if (input.value === "") {
        div.innerText = "debe seleccionar una comuna";
        return false;
    } else {
        div.innerText = ""; 
        return true;
    }
}


// Validar telefono 
function telfonoValido() {
    const input = document.getElementById("telefono");
    const div = document.getElementById("telefono-msg");
    
    if (input.value.trim() === "") { // el trim nos sirve para elilimar espacios vacios
        div.innerText = "el telefono no es valido";
        return false;
    } else {
        div.innerText = ""; 
        return true;
    }
}

// Validaciones complejas
// Username: 
// Requisito: Obligatorio y longitud entre 5 y 10 caracteres
// Requisito: Sin caracteres especiales ni acentos
// Requisito: Debe comenzar obligatoriamente con una letra
// Requisito: Si contiene números, solo pueden ir al final
function validarUsername(){
    const input = document.getElementById("username");
    const div = document.getElementById("username-msg");
    const username = input.value;

    // Requisito: Obligatorio y longitud entre 5 y 10 caracteres
    if (username.length < 5 || username.length > 10) {
        div.innerText = "la longitud es incorrecta";
        return false; }

    let numerosEmpezaron = false;

     // Requisito: Sin caracteres especiales ni acentos
    for (let i = 0; i < username.length; i++) {
        let caracter = username.charAt(i).toLowerCase(); 
        let Letraa = (caracter >= "a" && caracter <= "z");
        let Numro = (caracter >= "0" && caracter <= "9");
    

    if(!Letraa && !Numro) {
        div.innerText = "no pueden haber caracteres especiales";
        return false;
    }
    // Requisito: Debe comenzar obligatoriamente con una letra
    if(i === 0 && !Letraa) {
        div.innerText = "debe empezar por una letra";
        return false;
    }

    // Requisito: Si contiene números, solo pueden ir al final
    if(Numro) {
    numerosEmpezaron = true;
    }

    if (numerosEmpezaron && Letraa) {
            div.innerText = "Los números solo pueden ir al final.";
            return false;
        }
    }
    div.innerText = "";
    return true;
    }

 
// Password: 
// Requisito: Obligatorio y longitud entre 3 y 6 caracteres
// Requisito: La contraseña no puede contener el nombre de usuario
// Requisito: Debe contener al menos un dígito y una letra
function ValidarContra() {
    const input = document.getElementById("password");
    const div = document.getElementById("password-msg");
    const username = document.getElementById("username").value;
    const pass = input.value;

    // Requisito: Obligatorio y longitud entre 3 y 6
    if (pass.length < 3 || pass.length > 6) {
        div.innerText = "la longitud es incorrecta";
        return false; 
    }

    // Requisito: La contraseña no puede contener el nombre de usuario
    if (username !== "" && pass.includes(username)) {
        div.innerText = "la contraseña esta vacia o incluye el nombre de usuario";
        return false; 
    }

    // Requisito: Debe contener al menos un dígito y una letra
    let tieneletra = false; 
    let tienenum = false;

    for (let i = 0; i < pass.length; i++) {
        let caracter = pass.charAt(i).toLowerCase(); 
        if (caracter >= "a" && caracter <= "z") tieneletra = true;
        if (caracter >= "0" && caracter <= "9") tienenum = true;
    }
    
    if(!tieneletra || !tienenum) { 
        div.innerText = "la contraseña debe tener un numero/letra1";
        return false; 
    } 

    div.innerText = ""; 
    return true;
}


// Validar Password
// Requisito: Confirmación de contraseña obligatoria
// Requisito: Debe coincidir de forma exacta con la contraseña ingresada
function Validarcontra() {
    const pass = document.getElementById("password").value;
    const valpass = document.getElementById("re-password").value;
    const div = document.getElementById("re-password-msg");

    // Requisito: Confirmación de contraseña obligatoria
    if(valpass.trim() === "") {
        div.innerText = "debes confirmar tu contraseña";
        return false; 
    } 
    // Requisito: Debe coincidir de forma exacta con la contraseña ingresada
    if(pass !== valpass) {
        div.innerText = "las contraseñas no coinsiden";
        return false; }

    div.innerText = "";
    return true;
}

// validacion del url 

// Validar formato de URL
// Requisito: Debe empezar con http:// o https:// y contener un punto
function validarURL() {
    const input = document.getElementById("url");
    const div = document.getElementById("url-msg");
    const url = input.value.trim();

    // Si no es obligatoria, y está vacía, la dejamos pasar. 
    // (Si el profe pide que sea obligatoria, cambia esto a un return false con su mensaje de error)
    if (url === "") {
        div.innerText = "debe poner una url personal";
        return true; 
    }

    // Usamos startsWith para verificar cómo comienza el texto
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        div.innerText = "La URL debe comenzar con http:// o https://";
        return false;
    }

    let tienePunto = false;
    // Empezamos a buscar desde el carácter 7 (después del http://)
    for (let i = 7; i < url.length; i++) {
        if (url.charAt(i) === ".") {
            tienePunto = true;
        }
    }

    if (!tienePunto) {
        div.innerText = "La URL debe contener un dominio válido (ej: .com, .cl).";
        return false;
    }

    div.innerText = "";
    return true;
}







function validar() {
const ValidarContra1 = ValidarContra();
const validarDireccion1 = validarDireccion();
const ValidarAficion = validarAficion();
const ComunaValida =comunaValida();
const TelefonoValido = telfonoValido();
const Validarcontras = Validarcontra();
const validarUsernamess = validarUsername();
const validarURLw = validarURL();

    if (validarDireccion1 && ValidarAficion && ComunaValida && TelefonoValido && ValidarContra1 && Validarcontras && validarUsernamess && validarURLw) {
    
    const DatosUsu =  {
        usuario: document.getElementById("username").value,
        email:  document.getElementById("email").value,
        direccion: document.getElementById("direccion").value,
        comuna: document.getElementById("comuna").value,
        url: document.getElementById("url").value,
        telefono: document.getElementById("telefono").value,
        aficion: arrayHobbies
    };
    console.log(DatosUsu);
    alert("¡Éxito! Datos validados en la consola");

    document.querySelector("form").reset(); // 1. Borra todo el texto de las cajas
    arrayHobbies.length = 0;              
    actualizar();
    return false;
}
return false; }
