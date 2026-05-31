const busca = document.getElementById("busca");

busca.addEventListener("keyup", () => {

const texto = busca.value.toLowerCase();

document.querySelectorAll(".item").forEach(item => {

const nome = item.innerText.toLowerCase();

item.style.display =
nome.includes(texto)
? "flex"
: "none";

});

});

function filtrar(categoria, botao){

const itens = document.querySelectorAll(".item");

itens.forEach(item=>{

if(categoria==="todos"){
item.style.display="flex";
return;
}

if(item.classList.contains(categoria)){
item.style.display="flex";
}else{
item.style.display="none";
}

});

document.querySelectorAll(".categorias button").forEach(btn=>{
btn.classList.remove("ativo");
});

botao.classList.add("ativo");

}

