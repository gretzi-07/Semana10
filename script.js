const inputNombre = document.getElementById("inputAltura");
const inputApellido = document.getElementById("inputBase");
const button = document.getElementById("idbutton");
const result = document.getElementById("idresult");

button.addEventListener("click", () => {
    let altura = parseInt(inputAltura.value);
    let base = parseInt(inputBase.value);
    let $area = altura * base;
    result.innerText = "El área es " +$area ;
});

const inputA = document.getElementById("inputA");
const inputB = document.getElementById("inputB");
const buttonSuma = document.getElementById("idbutton2");
const resultSuma = document.getElementById("idresult2");

buttonSuma.addEventListener("click", () => {
    let a = parseInt(inputA.value);
    let b = parseInt(inputB.value);
    let suma = a + b;
    resultSuma.innerText = "La suma es " + suma;
});










/*button.addEventListener("click", () => {
    result.innerText = input.value **2;
});*/