document.querySelector("button").addEventListener("click", function(){
const renda = parseFloat(document.getElementById("renda").value.replace(",", "."));
const descricao = document.getElementById("descricao").value;
const valor = parseFloat(document.getElementById("valor").value.replace(",","."));

if(isNaN(renda) || isNaN(valor)){
    alert("Preencha corretamente os campos de renda e valor da dívida.");
    return;
}
const saldo = renda - valor;
//Salva os dados no localStorage
localStorage.setItem("renda", renda);
localStorage.setItem("descricao", descricao);
localStorage.setItem("valor", valor);
localStorage.setItem("saldo", saldo);

//Redirenciona para a proxima pagina (resumo)
window.location.href = "index3.html";
});

