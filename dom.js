
//Manupulção de Dom 
// DOM -> Document Object Model
// é a forma como o navegador organiza o html para o js consiga aceesar os elementos 

// Principais méodos de seleção de elementos do Dom 


/*

   getElementById -> serve para selecionar um elemento pelo seu ID

   querySelector -> serve para selecionar o 1 elemento que corresponde a um seletor CSS (tag(ex. h1, h2), ID, nome de classe)

   querySelectorAll -> serve para selecionar TODOS os elementos que correspondem a um seletor.

   getElementsByClassName -> seve para selecionar TODOS os elementos que correspondem a uma classe.
 */

//    const titulo = document.getElementById("titulo");
//    const valor  = document.getElementById("titulo").innerText;
                                        
//    console.log(titulo);
//    console.log(valor);


// querySelector
// const titulo = document.querySelector("#titulo"); // chamando id -> #nome id -> #nomeid
// const paragrafo = document.querySelector(".paragrafo"); // chamado classes -> .nomeclasse
// const tituloH2 = document.querySelector("h2"); // chamando tags -> h2 

// console.log(titulo);
// console.log(paragrafo);
// console.log(tituloH2);


// querySelectorAll 
// const elementos = document.querySelectorAll(".texto");
// console.log(elementos);

// elementos.forEach(elemento => console.log(elemento.innerText));

// // trocando o texto que está dentro do elemento 
// elementos.forEach(elemento => elemento.innerText = "Alterado")

// // trocando a tag 
// elementos.forEach(elemento => elemento.innerHTML = "<h2Item</h2>")

// elementos.forEach(elemento => elemento.style.color = "#6944f0ff")


// Eventos 
// //Eventos sao ações do usuario
// const botao = document.getElementById("btn");

// botao.addEventListener("click", () => {
//     alert("Voce clicou!");
// })


// // Eventos de digitacao (input / keyup)
// // evento input -> dispara o evento sempre que digita , em tempo real
// const campo = document.getElementById("campo");
// const resultado = document.getElementById("resultado");

// campo.addEventListener("input", () => {
//     resultado.innerText = campo.value;
// });

// Eventokeyup -> dispara quando solta a tecla
// campo.addEventListener("keyup", () => {
//     resultado.innerText = campo.value;
//     console.log("Tecla pressionada");
// })

// EVENTO DE MOUSE 
const elemento = document.getElementById("troca-cor");
const botao = document.getElementById("btn");

// mouseouver -> quando passa o mouse em cima do elemento 

elemento.addEventListener("mouseover", () => {
    elemento.style.backgroundColor = "#c19affff"
})