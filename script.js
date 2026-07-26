const resultado = document.getElementById("resultado");

function adicionar(valor){
    resultado.value += valor;
}

function limpar(){
    resultado.value = "";
}

function calcular(){

    if(resultado.value === ""){
        return;
    }

    try{
        resultado.value = eval(resultado.value);
    }catch{
        resultado.value = "Erro";
    }

}

document.addEventListener("keydown",(e)=>{

    if((e.key >= "0" && e.key <= "9") ||
       e.key=="+" ||
       e.key=="-" ||
       e.key=="*" ||
       e.key=="/" ||
       e.key=="." ||
       e.key=="(" ||
       e.key==")"){

        adicionar(e.key);
    }

    if(e.key==="Enter"){
        calcular();
    }

    if(e.key==="Backspace"){
        resultado.value = resultado.value.slice(0,-1);
    }

    if(e.key==="Escape"){
        limpar();
    }

});