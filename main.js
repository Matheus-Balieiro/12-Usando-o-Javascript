window.onload = function () {
  function corAleatoria() {
    const cores = ['#FF6B6B', '#4ECDC4', '#556270', '#FFD93D', '#6A0572', '#00A8E8', '#FF9F1C', '#B5179E'];
    return cores[Math.floor(Math.random() * cores.length)];
  }

  function criarDivForma(classe, estiloExtra = {}) {
    const div = document.createElement("div");
    div.classList.add("forma", classe);

    const tamanho = Math.floor(Math.random() * 50) + 30;
    const left = Math.random() * (window.innerWidth - tamanho);
    const top = Math.random() * (window.innerHeight - tamanho);

    div.style.left = `${left}px`;
    div.style.top = `${top}px`;
    div.style.backgroundColor = corAleatoria();
    div.style.width = `${tamanho}px`;
    div.style.height = `${tamanho}px`;

    // Aplica estilos adicionais, se houver
    for (const prop in estiloExtra) {
      div.style[prop] = estiloExtra[prop];
    }

    document.body.appendChild(div);
  }

  function desenharFormaAleatoria() {
    const tipo = Math.floor(Math.random() * 5); // 0 a 4

    switch (tipo) {
      case 0: // Retângulo
        criarDivForma("");
        break;
      case 1: // Círculo
        criarDivForma("circulo");
        break;
      case 2: // Triângulo
        const triangulo = document.createElement("div");
        triangulo.className = "forma triangulo";
        triangulo.style.left = `${Math.random() * (window.innerWidth - 60)}px`;
        triangulo.style.top = `${Math.random() * (window.innerHeight - 60)}px`;
        triangulo.style.borderBottomColor = corAleatoria();
        document.body.appendChild(triangulo);
        break;
      case 3: // Estrela
        const estrela = document.createElement("div");
        estrela.className = "forma estrela";
        const size = Math.floor(Math.random() * 40) + 40;
        estrela.style.width = `${size}px`;
        estrela.style.height = `${size}px`;
        estrela.style.left = `${Math.random() * (window.innerWidth - size)}px`;
        estrela.style.top = `${Math.random() * (window.innerHeight - size)}px`;
        estrela.style.backgroundColor = corAleatoria();
        document.body.appendChild(estrela);
        break;
      case 4: // Polígono aleatório (simulado com border-radius)
        criarDivForma("", {
          borderRadius: "20%",
          transform: `rotate(${Math.random() * 360}deg)`
        });
        break;
    }
  }

  // A cada clique na tela, adiciona uma figura
  document.body.addEventListener("click", desenharFormaAleatoria);
};