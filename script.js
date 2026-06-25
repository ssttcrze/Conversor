function Converter(){
let opcao, valor, total;

opcao=parseInt(document.getElementById("txtopcao").value);
valor=parseFloat(document.getElementById("txtvalor").value);

switch(opcao){
case 1:
total=valor/5.22;
resultado.innerHTML=("Seu valor convertido é US$" + total);
break;

case 2:
    total=valor/5.91;
resultado.innerHTML=("Seu valor convertido é €" + total);
break;
default:
    resultado.innerHTML=("Opção não encontrada, tente novamente");
}
}