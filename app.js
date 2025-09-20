let amigos = [];

function adicionarAmigo() {
    let inputAmigo = document.getElementById("amigo");
    let nomeAmigo = inputAmigo.value;
    
    if (nomeAmigo === "") {
        alert("Por favor, insira um nome.");
        return
    }
        
    amigos.push(nomeAmigo);
    inputAmigo.value = "";
    inputAmigo.focus();
}

function listarAmigo() {

    let listaAmigos = document.getElementById("listaAmigos");
    listaAmigos.innerHTML = "";

    for (let i = 0; i < amigos.length; i++) {
        listaAmigos.innerHTML += `<li><strong>Amigo ${i + 1}:</strong> ${amigos[i]}</li>`;
    
    }

}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Não há amigos para sortear.");
        return;
    }
    
    let indiceSorteado = Math.floor(Math.random() * amigos.length); 
    let amigoSorteado = amigos[indiceSorteado];

    document.getElementById("resultado").innerHTML = `<strong>Amigo sorteado:</strong> ${amigoSorteado}`;


}