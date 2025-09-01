
function calcularIMC() {
  const peso = parseFloat(document.getElementById("peso").value);
  const alturaCm = parseFloat(document.getElementById("altura").value);

  if (isNaN(peso) || isNaN(alturaCm)) {
    document.getElementById("resultado").innerText = "Preencha todos os campos corretamente.";
    return;
  }

  const altura = alturaCm / 100;
  const imc = peso / (altura * altura);
  const resultado = imc.toFixed(2);

  let classificacao = "";

  if (imc < 18.5) classificacao = "Abaixo do peso";
  else if (imc < 24.9) classificacao = "Peso normal";
  else if (imc < 29.9) classificacao = "Sobrepeso";
  else if (imc < 34.9) classificacao = "Obesidade Grau 1";
  else if (imc < 39.9) classificacao = "Obesidade Grau 2";
  else classificacao = "Obesidade Grau 3";

  document.getElementById("resultado").innerText = `IMC: ${resultado} (${classificacao})`;
}
