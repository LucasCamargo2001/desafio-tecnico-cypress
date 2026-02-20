export class WebTablesPage {
  visitViaHome() {
    cy.visit("/");

    cy.contains("h5", "Elements").scrollIntoView().click({ force: true });
    cy.contains("span", "Web Tables").scrollIntoView().click({ force: true });

    cy.url({ timeout: 20000 }).should("include", "/webtables");
    cy.get("#addNewRecordButton", { timeout: 20000 })
      .scrollIntoView()
      .should("be.visible");
    cy.get("#searchBox", { timeout: 20000 }).should("be.visible");
  }

  waitTableReady() {
    cy.get(".web-tables-wrapper", { timeout: 20000 }).should("be.visible");

    cy.get("body").then(($body) => {
      const hasLoading = $body.find(".-loading").length > 0;
      if (hasLoading) {
        cy.get(".-loading", { timeout: 20000 }).should("not.have.class", "-active");
      }
    });
  }

  clickAdd() {
    cy.get("#addNewRecordButton", { timeout: 20000 })
      .scrollIntoView()
      .should("be.visible")
      .click({ force: true });
  }

  fillForm({ firstName, lastName, email, age, salary, department }) {
    cy.get("#firstName").clear().type(firstName);
    cy.get("#lastName").clear().type(lastName);
    cy.get("#userEmail").clear().type(email);
    cy.get("#age").clear().type(String(age));
    cy.get("#salary").clear().type(String(salary));
    cy.get("#department").clear().type(department);
  }

  submitForm() {
    cy.get("#submit").click({ force: true });
    this.waitTableReady();
  }

  search(value) {
  this.waitTableReady();

  cy.get("#searchBox", { timeout: 20000 })
    .scrollIntoView()
    .should("be.visible")
    .and("not.be.disabled")
    .clear({ force: true })
    .type(value, { force: true, delay: 0 });
}

  assertRowContains(text) {
    this.waitTableReady();
    cy.get(".web-tables-wrapper")
      .contains(text, { timeout: 20000 })
      .should("be.visible");
  }

  openEditByEmail(email) {
    this.search(email);
    cy.get(".web-tables-wrapper")
      .contains(email, { timeout: 20000 })
      .should("be.visible");
    cy.get('span[title="Edit"]').first().click({ force: true });
  }

  deleteByEmail(email) {
    this.search(email);
    cy.get(".web-tables-wrapper")
      .contains(email, { timeout: 20000 })
      .should("be.visible");
    cy.get('span[title="Delete"]').first().click({ force: true });
    this.waitTableReady();
  }

  assertNoResults(email) {
  this.waitTableReady();

  cy.get(".web-tables-wrapper", { timeout: 20000 })
    .should("not.contain", email);
}
}

export const webTablesPage = new WebTablesPage();