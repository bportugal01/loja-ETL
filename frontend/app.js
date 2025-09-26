const API_URL = "http://localhost:3000"; // backend Node

// Upload genérico
async function uploadFile(formId, type) {
  const form = document.getElementById(formId);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fileInput = form.querySelector("input[type=file]");
    const file = fileInput.files[0];
    if (!file) return alert("Selecione um arquivo!");

    const formData = new FormData();
    formData.append("csvFile", file);

    const res = await fetch(`${API_URL}/upload/${type}`, {
      method: "POST",
      body: formData
    });
    const msg = await res.text();
    alert(msg);
  });
}

uploadFile("formClientes", "clientes");
uploadFile("formProdutos", "produtos");
uploadFile("formVendas", "vendas");

// Executar ETL
async function runETL(action) {
  const res = await fetch(`${API_URL}/etl`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action })
  });
  const data = await res.json();
  alert(data.message || data.error);
}

// Buscar dados
async function fetchData() {
  const table = document.getElementById("tabelas").value;
  const res = await fetch(`${API_URL}/fetch/${table}`);
  const data = await res.json();

  const tabela = document.getElementById("tabelaDados");
  tabela.innerHTML = "";

  if (!data.rows || data.rows.length === 0) {
    tabela.innerHTML = "<tr><td>Nenhum dado encontrado</td></tr>";
    return;
  }

  // Cabeçalho
  const headers = Object.keys(data.rows[0]);
  let headerRow = "<tr>";
  headers.forEach(h => headerRow += `<th>${h}</th>`);
  headerRow += "</tr>";
  tabela.innerHTML += headerRow;

  // Linhas
  data.rows.forEach(row => {
    let rowHtml = "<tr>";
    headers.forEach(h => rowHtml += `<td>${row[h]}</td>`);
    rowHtml += "</tr>";
    tabela.innerHTML += rowHtml;
  });
}



