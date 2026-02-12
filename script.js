const api = "https://viacep.com.br/ws/";
const dataType = "/json";

document.addEventListener("DOMContentLoaded", () => {
  const submit = document.getElementById("submit");

  submit.addEventListener("click", (s) => {
    s.preventDefault();
    getCep();
  });

  async function getCep() {
    const cep = document.getElementById("cep").value;

    if (!verifyCep(cep, null)) {
      submit.disabled = false;
      return;
    }

    const url = api + cep + dataType;
    loading(1);

    try {
      const response = await fetch(url);

      if (!response.ok) {
        console.error("Erro HTTP: " + response.status);
        return;
      }

      const dados = await response.json();

      console.log(dados);

      if (!verifyCep(null, dados)) {
        submit.disabled = false;
        return;
      }
      updateData(dados);
    } catch (erro) {
      console.error("Falha ao buscar CEP: ", erro.message);
    } finally {
      loading(0);
    }
  }

  async function updateData(dados) {
    document.getElementById("cidade").value = dados.localidade;
    document.getElementById("estado").value = dados.estado;
    document.getElementById("lograd").value = dados.logradouro;
    document.getElementById("bairro").value = dados.bairro;
    document.getElementById("ddd").value = dados.ddd;
    document.getElementById("regiao").value = dados.regiao;
  }

  function resetCampos() {
    const camposDados = document.querySelectorAll(".dado");

    camposDados.forEach((cd) => {
      cd.value = "";
    });
  }

  function verifyCep(cep, dados) {
    const cepInput = document.getElementById("cep");
    const cepLabel = document.getElementById("cep-label");

    if (cep != null && cep.length !== 8) {
      cepInput.classList.add("invalid");
      cepLabel.classList.add("invalid");
      cepLabel.textContent = "Digite 8 caracteres.";
      resetCampos();
      return false;
    } else if (dados?.erro) {
      cepLabel.classList.add("invalid");
      cepLabel.textContent = "CEP incorreto.";
      resetCampos();
      return false;
    }
    cepInput.classList.remove("invalid");
    cepLabel.classList.remove("invalid");
    cepLabel.textContent = "Digite o CEP";
    return true;
  }

  function loading(status) {
    if (status) {
      document.getElementById("submit").textContent = "Carregando...";
    } else {
      document.getElementById("submit").textContent = "LOCALIZAR";
    }
  }
});
