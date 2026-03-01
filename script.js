function loadControl() {
  document.getElementById("coalMass").value = 1096363;
  document.getElementById("coalAsh").value = 25.2;
  document.getElementById("coalQ").value = 20.47;

  document.getElementById("mazutMass").value = 70945;
  document.getElementById("mazutAsh").value = 0.15;
  document.getElementById("mazutQ").value = 40.4;

  document.getElementById("gasVolume").value = 84762;
  document.getElementById("eta").value = 0.985;
}

function loadVariant() {
  document.getElementById("coalMass").value = 759834.56;
  document.getElementById("coalAsh").value = 25.2;
  document.getElementById("coalQ").value = 20.47;

  document.getElementById("mazutMass").value = 99672.62;
  document.getElementById("mazutAsh").value = 0.15;
  document.getElementById("mazutQ").value = 40.4;

  document.getElementById("gasVolume").value = 115923.14;
  document.getElementById("eta").value = 0.985;
}

function calculate() {
  const coalMass = parseFloat(document.getElementById("coalMass").value);
  const coalAsh = parseFloat(document.getElementById("coalAsh").value) / 100;
  const coalQ = parseFloat(document.getElementById("coalQ").value);

  const mazutMass = parseFloat(document.getElementById("mazutMass").value);
  const mazutAsh = parseFloat(document.getElementById("mazutAsh").value) / 100;
  const mazutQ = parseFloat(document.getElementById("mazutQ").value);

  const eta = parseFloat(document.getElementById("eta").value);

  const E_coal = ((coalAsh * 1000000) / coalQ) * (1 - eta);
  const E_mazut = ((mazutAsh * 1000000) / mazutQ) * (1 - eta);
  const E_gas = 0;

  const M_coal = (E_coal * coalMass * coalQ) / 1e9;
  const M_mazut = (E_mazut * mazutMass * mazutQ) / 1e9;
  const M_gas = 0;

  document.getElementById("result").innerHTML = `
        <h3>Результати:</h3>
        Вугілля:<br>
        Показник емісії: ${E_coal.toFixed(2)} г/ГДж<br>
        Валовий викид: ${M_coal.toFixed(2)} т<br><br>

        Мазут:<br>
        Показник емісії: ${E_mazut.toFixed(2)} г/ГДж<br>
        Валовий викид: ${M_mazut.toFixed(2)} т<br><br>

        Природний газ:<br>
        Показник емісії: 0 г/ГДж<br>
        Валовий викид: 0 т
    `;
}
