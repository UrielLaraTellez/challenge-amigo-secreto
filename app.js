//Declarar las dos listas, la que incluira los amigos agregados y otra con los amigos sorteados
let amigos = [];
let amigosSorteados = [];

//Agregar amigo, checa en caso de que nombre no sea vacio y que no este agregado ya, se agrega a la lista y se muestra en el HTML
function agregarAmigo(){
    let nombreAmigo = document.getElementById("amigo").value;
    if (nombreAmigo.trim().length === 0){
        alert('Por favor, inserte un nombre.');
    }else if(amigos.includes(nombreAmigo)){
        alert(`El nombre ${nombreAmigo} ya ha sido agregado, por favor agregue otro`);
    }else{
        amigos.push(nombreAmigo);
    }
    limpiarCaja();
    mostrarLista();
}

//sortearAmigo verifica que la lista de amigos sea mayor o igual a 2 para hacer el sorteo y regresa una alerta en caso contrario
function sortearAmigo(){
    if(amigos.length >= 2){
        asignarTextoElemento('resultado', verificarAmigoSorteado());
    }else{
        alert(`${amigos.length == 0 ? 'No hay amigos en la lista para sortear' : 'Tiene que haber por lo menos dos amigos para sortear'}`);
    }
}

//verificarAmigoSorteado, verifica que el numero de amigos sorteados sea igual al numero de amigos en la lista, si es igual quiere decir que todos los amigos fueron sorteados
//caso contrario obtiene el nombre sorteado y verifica que no haya sido sorteado ya, si asi es obtiene otro nuevo.
function verificarAmigoSorteado(){
    if(amigosSorteados.length == amigos.length ){
        return 'Todos los amigos fueron sorteados';
    }else{
        let amigoSorteado = amigos[Math.floor(Math.random()*amigos.length)];
        if(amigosSorteados.includes(amigoSorteado)){
            return verificarAmigoSorteado();
        }else{
            amigosSorteados.push(amigoSorteado);
            return `El amigo secreto sorteado es ${amigoSorteado}`;
        }
    }
}

function limpiarCaja(){
    let valorCaja = document.getElementById("amigo");
    valorCaja.value = '';
}

//Muestra la lista en el HTML
function mostrarLista(){
    let listaAmigos = document.getElementById('listaAmigos');
    asignarTextoElemento("listaAmigos", "");
    for(let i = 0 ; i < amigos.length ; i++){
        let amigo = document.createElement("li");
        amigo.textContent = amigos[i];
        listaAmigos.appendChild(amigo); 
    }
}

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.getElementById(elemento);
    elementoHTML.innerHTML = texto;
    return;
}