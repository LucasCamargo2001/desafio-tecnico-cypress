import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { webTablesPage } from "../pages/webTables.page";

const createdEmails = [];

Before(() => {
  createdEmails.length = 0;
});

Given("que estou na tela de Web Tables", () => {
  webTablesPage.visitViaHome();
});

When(
  "eu adiciono um novo registro com {string}, {string}, {string}, {int}, {int}, {string}",
  (firstName, lastName, email, age, salary, department) => {
    const uniqueEmail = email.replace("@", `_${Date.now()}@`);
    createdEmails.push(uniqueEmail);

    webTablesPage.clickAdd();
    webTablesPage.fillForm({
      firstName,
      lastName,
      email: uniqueEmail,
      age,
      salary,
      department,
    });
    webTablesPage.submitForm();

    cy.wrap(uniqueEmail).as("currentEmail");
  }
);

Then("devo ver o registro na tabela pelo email {string}", () => {
  cy.get("@currentEmail").then((email) => {
    webTablesPage.search(email);
    webTablesPage.assertRowContains(email);
  });
});

When("eu deleto todos os registros criados", () => {
  cy.wrap(createdEmails).each((email) => {
    webTablesPage.deleteByEmail(email);
  });
});

Then("nao devo encontrar nenhum dos emails criados na tabela", () => {
  cy.wrap(createdEmails).each((email) => {
    webTablesPage.search(email);
    webTablesPage.assertNoResults();
  });
});