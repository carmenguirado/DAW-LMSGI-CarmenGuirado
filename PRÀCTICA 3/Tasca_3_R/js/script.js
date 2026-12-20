
// Exercici 1.1 - Comprovació de números parells

var numero = prompt("Introdueix un número sencer:");

if (numero == null || numero.length == 0 || isNaN(numero) || numero % 1 != 0) {
    alert("Entrada no vàlida");
} else {
    if (numero % 2 == 0) {
        alert("Número parell");
    } else {
        alert("Número senar");
    }
}

// Exercici 1.2 - Càlcul del preu amb descompte

var preuOriginal = prompt("Introdueix el preu original:");
var descompte = prompt("Introdueix el percentatge de descompte:");

if (preuOriginal == null || preuOriginal.length == 0 || isNaN(preuOriginal) || preuOriginal <= 0 ||
    descompte == null || descompte.length == 0 || isNaN(descompte) || descompte < 0 || descompte > 100) {
    alert("Valor no vàlid");
} else {
    var preuFinal = preuOriginal - (preuOriginal * descompte / 100);
    alert("Preu final: " + preuFinal.toFixed(2) + " €");
}

// Exercici 1.3 - Ordenar tres paraules alfabèticament

var paraula1 = prompt("Introdueix la primera paraula:");
var paraula2 = prompt("Introdueix la segona paraula:");
var paraula3 = prompt("Introdueix la tercera paraula:");

var paraules = [paraula1, paraula2, paraula3];

paraules.sort();

alert("Paraules ordenades: " + paraules);

// Exercici 1.4 - Estacions de l'any

var mes = prompt("Introdueix un número de mes (1-12):");

if (mes == null || mes.length == 0 || isNaN(mes) || mes % 1 != 0 || mes < 1 || mes > 12) {
    alert("Mes no vàlid");
} else if (mes == 12 || mes == 1 || mes == 2) {
    alert("Hivern");
} else if (mes == 3 || mes == 4 || mes == 5) {
    alert("Primavera");
} else if (mes == 6 || mes == 7 || mes == 8) {
    alert("Estiu");
} else {
    alert("Tardor");
}

// Exercici 1.5 - Salutació segons l'hora

var horaActual = new Date();
var hora = horaActual.getHours();

if (hora < 9) {
    console.log("Molt bon dia");
} else if (hora < 14) {
    console.log("Bon dia");
} else if (hora < 21) {
    console.log("Bona tarda");
} else {
    console.log("Bona nit");
}

// Exercici 2.1 - Canviar el subtítol

var subtitol = document.getElementById("subtitol");
subtitol.innerHTML = "Pràctica JS – DOM";

// Exercici 2.2 - Afegir i buidar elements de la llista

var botoAfegir = document.getElementById("btn-afegir");
var botoBuidar = document.getElementById("btn-buidar");
var llista = document.getElementById("llista-dom");

botoAfegir.onclick = function() {
    var textElement = prompt("Introdueix el text de l'element:");

    if (textElement != null && textElement.length > 0) {
        var nouElement = document.createElement("li");
        nouElement.innerHTML = textElement;

        nouElement.onclick = function() {
            console.log(this.innerHTML);
        };

        llista.appendChild(nouElement);
    }
};

botoBuidar.onclick = function() {
    llista.innerHTML = "";
};

// Exercici 2.3 - Afegir una nova fila a la taula

var botoFila = document.getElementById("btn-fila");
var taula = document.getElementById("taula-dades");

botoFila.onclick = function() {
    var novaFila = document.createElement("tr");

    var cellaDescripcio = document.createElement("td");
    cellaDescripcio.innerHTML = "Registre";

    var cellaValor = document.createElement("td");
    cellaValor.innerHTML = Math.floor(Math.random() * 50) + 1;

    var cellaData = document.createElement("td");
    var dataActual = new Date();

    var dia = dataActual.getDate();
    var mes = dataActual.getMonth() + 1;

    if (dia < 10) {
        dia = "0" + dia;
    }

    if (mes < 10) {
        mes = "0" + mes;
    }

    cellaData.innerHTML = dia + "/" + mes + "/" + dataActual.getFullYear();

    novaFila.appendChild(cellaDescripcio);
    novaFila.appendChild(cellaValor);
    novaFila.appendChild(cellaData);

    taula.getElementsByTagName("tbody")[0].appendChild(novaFila);
};

// Exercici 2.4 - Activar i desactivar el mode nit

var botoMode = document.getElementById("btn-mode");

botoMode.onclick = function() {
    document.body.classList.toggle("nit");
};

// Exercici 2.5 - Detectar clics als elements de la llista

var elementsLlista = document.getElementById("llista-dom");
var elementsLi = elementsLlista.getElementsByTagName("li");

for (var espaiActual = 0; espaiActual < elementsLi.length; espaiActual++) {
    elementsLi[espaiActual].onclick = function() {
        console.log(this.innerHTML);
    };
}

// Exercici 3.2 - Validació del nom d'usuari

var nomUsuari = document.getElementById("nomUsuari");
var errorNomUsuari = document.getElementById("error-nomUsuari");

function validarNomUsuari() {
    var nom = nomUsuari.value;

    if (nom.length == 0) {
        errorNomUsuari.innerHTML = "El nom d'usuari és obligatori";
        return false;
    } else if (nom.length < 5) {
        errorNomUsuari.innerHTML = "Ha de tenir com a mínim 5 caràcters";
        return false;
    } else if (!/^[a-zA-ZàáèéíòóúÀÁÈÉÍÒÓÚüÜïÏçÇñÑ0-9]+$/.test(nom)) {
        errorNomUsuari.innerHTML = "Només es permeten lletres i números";
        return false;
    } else {
        errorNomUsuari.innerHTML = "";
        return true;
    }
}

// Exercici 3.3 - Validació del correu electrònic

var emailUsuari = document.getElementById("emailUsuari");
var errorEmailUsuari = document.getElementById("error-emailUsuari");

function validarEmailUsuari() {
    var email = emailUsuari.value;

    if (email.length == 0) {
        errorEmailUsuari.innerHTML = "El correu electrònic és obligatori";
        return false;
    } else if (!/.+@.+\..+/.test(email)) {
        errorEmailUsuari.innerHTML = "El format del correu electrònic no és vàlid";
        return false;
    } else {
        errorEmailUsuari.innerHTML = "";
        return true;
    }
}

// Exercici 3.4 - Validació de la contrasenya

var pw1 = document.getElementById("pw1");
var errorPw1 = document.getElementById("error-pw1");

function validarPw1() {
    var contrasenya = pw1.value;

    if (contrasenya.length == 0) {
        errorPw1.innerHTML = "La contrasenya és obligatòria";
        return false;
    } else if (contrasenya.length < 8) {
        errorPw1.innerHTML = "La contrasenya ha de tenir com a mínim 8 caràcters";
        return false;
    } else {
        errorPw1.innerHTML = "";
        return true;
    }
}

// Exercici 3.5 - Validació de la repetició de la contrasenya

var pw2 = document.getElementById("pw2");
var errorPw2 = document.getElementById("error-pw2");

function validarPw2() {
    var contrasenya = pw1.value;
    var repetirContrasenya = pw2.value;

    if (repetirContrasenya.length == 0) {
        errorPw2.innerHTML = "Cal repetir la contrasenya";
        return false;
    } else if (repetirContrasenya != contrasenya) {
        errorPw2.innerHTML = "Les contrasenyes no coincideixen";
        return false;
    } else {
        errorPw2.innerHTML = "";
        return true;
    }
}

// Exercici 3.6 - Validació del codi postal

var codiPostal = document.getElementById("codiPostal");
var errorCodiPostal = document.getElementById("error-codiPostal");

function validarCodiPostal() {
    var codi = codiPostal.value;

    if (codi.length == 0) {
        errorCodiPostal.innerHTML = "El codi postal és obligatori";
        return false;
    } else if (!/^[0-9]{5}$/.test(codi)) {
        errorCodiPostal.innerHTML = "El codi postal ha de tenir exactament 5 dígits";
        return false;
    } else {
        errorCodiPostal.innerHTML = "";
        return true;
    }
}

// Exercici 3.7 - Validació de l'idioma

var idioma = document.getElementById("idioma");
var errorIdioma = document.getElementById("error-idioma");

function validarIdioma() {
    if (idioma.value == "") {
        errorIdioma.innerHTML = "Cal seleccionar un idioma";
        return false;
    } else {
        errorIdioma.innerHTML = "";
        return true;
    }
}

nomUsuari.onblur = function() {
    nomValid = validarNomUsuari();
    comprovarFormulari();
};

emailUsuari.onblur = function() {
    emailValid = validarEmailUsuari();
    comprovarFormulari();
};

pw1.onblur = function() {
    pw1Valid = validarPw1();

    if (pw2.value.length > 0) {
        pw2Valid = validarPw2();
    } else {
        pw2Valid = false;
    }

    comprovarFormulari();
};

pw2.onblur = function() {
    pw2Valid = validarPw2();
    comprovarFormulari();
};

codiPostal.onblur = function() {
    codiValid = validarCodiPostal();
    comprovarFormulari();
};

idioma.onchange = function() {
    idiomaValid = validarIdioma();
    comprovarFormulari();
};

// Exercici 3.8 - Control del botó de registre

var botoRegistre = document.getElementById("btn-registre");

var nomValid = false;
var emailValid = false;
var pw1Valid = false;
var pw2Valid = false;
var codiValid = false;
var idiomaValid = false;

function comprovarFormulari() {

    if (nomValid && emailValid && pw1Valid &&
        pw2Valid && codiValid && idiomaValid) {

        botoRegistre.disabled = false;
        return true;

    } else {
        botoRegistre.disabled = true;
        return false;
    }
}

// Exercici 3.9 - Control de l'enviament del formulari

var formRegistre = document.getElementById("form-registre");
var resultat = document.getElementById("resultat");

formRegistre.onsubmit = function(event) {

    event.preventDefault();

    if (comprovarFormulari()) {
        resultat.innerHTML = "Registre completat correctament";
    } else {
        resultat.innerHTML = "Revisa els camps obligatoris abans de registrar-te";
    }
};