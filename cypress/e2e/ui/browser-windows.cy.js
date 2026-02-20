    import { browserWindowsPage } from "../../support/pages/browserWindows.page";

describe("UI - DemoQA Browser Windows", () => {
  it('Deve abrir "New Window" e validar a mensagem "This is a sample page"', () => {
    browserWindowsPage.visitViaHome();

    browserWindowsPage.clickNewWindowCapturingUrl().then((url) => {
      cy.visit(url);
      browserWindowsPage.assertSamplePage();
    });
  });
});