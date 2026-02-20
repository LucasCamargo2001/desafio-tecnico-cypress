class SortablePage {
  visitViaHome() {
    cy.visit("https://demoqa.com/");

    cy.contains("h5", "Interactions")
      .scrollIntoView()
      .should("be.visible")
      .click({ force: true });

    cy.url().should("include", "/interaction");

    cy.get(".left-pannel")
      .contains("span", "Sortable")
      .scrollIntoView()
      .should("be.visible")
      .click({ force: true });

    cy.url().should("include", "/sortable");
  }

  clickListTab() {
    return cy.get("#demo-tab-list").click({ force: true });
  }

  getListItems() {
    return cy.get("#demo-tabpane-list .list-group-item");
  }

  getItemByText(text) {
    return this.getListItems().contains(text);
  }

  // ✅ DRAG com plugin @4tw/cypress-drag-drop (mais estável)
  dragByText(fromText, toText) {
    const listSelector = "#demo-tabpane-list .list-group-item";

    return cy
      .contains(listSelector, fromText)
      .scrollIntoView()
      .should("be.visible")
      .drag(`${listSelector}:contains("${toText}")`, {
        force: true,
        log: true,
        target: { position: "center" },
      });
  }

  // ✅ Shuffle bem visível (zig-zag)
  shuffleList() {
    return this.dragByText("One", "Six")
      .then(() => cy.wait(200))
      .then(() => this.dragByText("Six", "One"))
      .then(() => cy.wait(200))
      .then(() => this.dragByText("Two", "Five"))
      .then(() => cy.wait(200))
      .then(() => this.dragByText("Five", "Two"))
      .then(() => cy.wait(200))
      .then(() => this.dragByText("Three", "Six"))
      .then(() => cy.wait(200))
      .then(() => this.dragByText("Four", "One"));
  }

  // ✅ Ordena em ordem crescente de forma estável (sem forEach)
  sortToAscending() {
    const expected = ["One", "Two", "Three", "Four", "Five", "Six"];

    const placeAtIndex = (targetIndex) => {
      if (targetIndex >= expected.length) return;

      const wantedText = expected[targetIndex];

      this.getListItems().then(($els) => {
        const currentOrder = [...$els].map((el) => el.innerText.trim());
        const currentIndex = currentOrder.indexOf(wantedText);

        if (currentIndex === -1) {
          throw new Error(`Item "${wantedText}" não encontrado`);
        }

        // já está no lugar
        if (currentIndex === targetIndex) {
          return placeAtIndex(targetIndex + 1);
        }

        // arrasta o item desejado para o item que está HOJE na posição alvo
        const targetTextNow = currentOrder[targetIndex];

        this.dragByText(wantedText, targetTextNow);

        // ✅ valida e espera estabilizar
        this.getListItems()
          .eq(targetIndex)
          .should("have.text", wantedText);

        // segue pro próximo
        placeAtIndex(targetIndex + 1);
      });
    };

    placeAtIndex(0);
  }
}

const sortablePage = new SortablePage();
module.exports = { sortablePage };