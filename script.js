// Recupera o contêiner do modal de criação de acordos.
const modal = document.getElementById("modal");
// Recupera o botão que abre o formulário de novo acordo.
const newAgreement = document.getElementById("newAgreement");
// Recupera o botão de fechar do cabeçalho do modal.
const closeModal = document.getElementById("closeModal");
// Recupera o botão de cancelar do rodapé do modal.
const cancelModal = document.getElementById("cancelModal");
// Recupera o botão que confirma e salva o novo acordo.
const saveAgreement = document.getElementById("saveAgreement");
// Recupera o botão responsável por aplicar os filtros.
const filterBtn = document.getElementById("filterBtn");
// Recupera o botão responsável por limpar os filtros.
const clearFilters = document.getElementById("clearFilters");
// Exibe o modal removendo a classe que o mantém oculto.
function openModal() { modal.classList.remove("hidden"); }
// Oculta o modal adicionando a classe de estado oculto.
function closeAgreementModal() { modal.classList.add("hidden"); }
// Abre o modal quando o usuário solicita um novo acordo.
newAgreement.addEventListener("click", openModal);
// Fecha o modal pelo botão de fechar.
closeModal.addEventListener("click", closeAgreementModal);
// Fecha o modal pelo botão de cancelar.
cancelModal.addEventListener("click", closeAgreementModal);
// Permite fechar o modal clicando na área escura fora do conteúdo.
modal.addEventListener("click", (event) => { if (event.target === modal) closeAgreementModal(); });
// Processa o envio do formulário de criação de acordo.
saveAgreement.addEventListener("click", () => {
  // Lê a descrição e remove espaços desnecessários nas extremidades.
  const description = document.getElementById("newDescription").value.trim();
  // Impede o cadastro quando a descrição não foi informada.
  if (!description) { alert("Informe uma descrição."); return; }
  // Localiza o corpo da tabela onde a nova linha será inserida.
  const tbody = document.getElementById("agreementsTable");
  // Cria e preenche uma nova linha para representar o acordo cadastrado.
  const row = document.createElement("tr");
  row.innerHTML = `<td>00000.000000/2026-RNG-06</td><td>${escapeHtml(description)}</td><td>${new Date().toISOString().slice(0, 10)}</td><td><span class="status-broken">Em aberto</span></td><td><button class="edit-btn" title="Editar">✎</button></td>`;
  // Coloca o novo acordo no início da lista, limpa o campo e fecha o modal.
  tbody.prepend(row);
  document.getElementById("newDescription").value = "";
  closeAgreementModal();
});
// Aplica os critérios informados nos campos de filtro.
filterBtn.addEventListener("click", () => {
  // Lê e normaliza os filtros de número e anuidade.
  const number = document.getElementById("agreementNumber").value.trim().toLowerCase();
  const year = document.getElementById("year").value.trim().toLowerCase();
  // Seleciona as linhas e mantém visíveis apenas as que coincidem com todos os filtros.
  document.querySelectorAll("#agreementsTable tr").forEach((row) => {
    const text = row.textContent.toLowerCase();
    row.style.display = (!number || text.includes(number)) && (!year || text.includes(year)) ? "" : "none";
  });
});
// Remove todos os filtros e restaura a visualização completa da tabela.
clearFilters.addEventListener("click", () => {
  document.getElementById("agreementNumber").value = "";
  document.getElementById("agreementDate").value = "";
  document.getElementById("year").value = "";
  document.querySelectorAll("#agreementsTable tr").forEach((row) => { row.style.display = ""; });
});
// Escapa caracteres especiais antes de inserir texto dentro de HTML.
function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}
