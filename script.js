document.querySelector("button").addEventListener("click", function ()
 {//captura os valores digitados
const renda = parseFloat(document.getElementById("mensal").value.replace(",",".")
);
const divida = parseFloat(document.getElementById("divida").value.replace(",","."));

if (isNaN(renda) || isNaN(divida)){
    alert("Preencha os campos de renda e dívida.");
    return;
}

const saldo = renda - divida;
document.getElementById("saldo").value = ` R$ ${saldo.toFixed(2)}`;

localStorage.setItem("renda", renda);
localStorage.setItem("divida", divida);
localStorage.setItem("saldo",saldo);
});
