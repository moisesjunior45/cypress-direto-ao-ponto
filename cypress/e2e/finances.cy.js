describe("Transações", () => {
  beforeEach(() => {
    cy.visit("https://devfinance-agilizei.netlify.app/#");
  });

  it("Cadastrar uma entrada", () => {
    criarTransacao("Freelancer", 250);

    cy.get("tbody tr td.description").should("have.text", "Freelancer");
  });

  it("Cadastrar uma saída", () => {
    criarTransacao("Cinema", -50);

    cy.get("tbody tr td.description").should("have.text", "Cinema");
  });

  it("Excluir transação", () => {
    criarTransacao("Freelancer", 100);
    criarTransacao("Mesada", 10);

    // cy.contains(".description", "Freelancer").parent().find("img").click();

    // Outra alternativa - siblings - obtem os irmãos de um elemento
    cy.contains(".description", "Freelancer")
      .siblings()
      .children("img")
      .click();

    cy.get("tbody tr").should("have.length", 1);
  });
});

function criarTransacao(descricao, valor) {
  cy.contains("Nova Transação").click();
  cy.get("#description").type(descricao);
  cy.get("#amount").type(valor);
  cy.get("#date").type("2025-10-01");

  cy.contains("button", "Salvar").click();
}
