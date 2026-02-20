export class BrowserWindowsPage {
  visitViaHome() {
    cy.visit("/");

    // remove banners que atrapalham clique
    cy.get("body").then(($body) => {
      if ($body.find("#fixedban").length) cy.get("#fixedban").invoke("remove");
      if ($body.find("#adplus-anchor").length) cy.get("#adplus-anchor").invoke("remove");
    });

    cy.contains("h5", "Alerts, Frame & Windows").scrollIntoView().click({ force: true });
    cy.contains("span", "Browser Windows").scrollIntoView().click({ force: true });
  }

  clickNewWindowCapturingUrl() {
    cy.window().then((win) => {
      cy.stub(win, "open").as("windowOpen");
    });

    cy.get("#windowButton").scrollIntoView().click({ force: true });

    return cy.get("@windowOpen").should("have.been.called").then((stub) => {
      const url = stub.getCall(0).args[0];
      return url;
    });
  }

  assertSamplePage() {
    cy.contains("This is a sample page").should("be.visible");
  }
}

export const browserWindowsPage = new BrowserWindowsPage();