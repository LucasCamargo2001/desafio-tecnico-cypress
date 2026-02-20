import "./commands";
import '@4tw/cypress-drag-drop';

beforeEach(() => {
  cy.viewport(1920, 1080);
});

Cypress.on("uncaught:exception", (err) => {
  const msg = err.message || "";

  if (
    msg.includes("Script error") ||
    msg.includes("cross origin") ||
    msg.includes("findDOMNode is not a function")
  ) {
    return false;
  }

  return true;
});