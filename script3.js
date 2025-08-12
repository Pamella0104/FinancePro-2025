document.addEventListener("DOMContentLoaded", function () {
    // todos os codigos virá aqui dentro 

    const renda = localStorage.getItem("renda");
    const valor = localStorage.getItem("valor");
    const saldo = localStorage.getItem("saldo");


    document.getElementById("renda").value = `R$ ${parseFloat(renda).toFixed(2)}`;
    document.getElementById("dividas").value = `R$ ${parseFloat(valor).toFixed(2)}`;
    document.getElementById("saldo").value = `R$ ${parseFloat(saldo).toFixed(2)}`;
// perguntar para o chat a onde que esta escrito no codigo que qunado eu clico no adicionar novo registro ele vai para a pag 2 , acabei de entender no html 3 eu colocoque no button index2.html da uma olhadinha lá....
});