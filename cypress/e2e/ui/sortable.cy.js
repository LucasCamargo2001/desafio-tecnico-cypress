const { sortablePage } = require("../../support/pages/sortable.page.js");

const getOrder = () =>
  cy.get("#demo-tabpane-list .list-group-item").then(($els) =>
    [...$els].map((el) => el.innerText.trim())
  );

describe("DemoQA - Sortable (List)", () => {
  it("embaralha bem e depois ordena", () => {
    const expected = ["One", "Two", "Three", "Four", "Five", "Six"];

    sortablePage.visitViaHome();
    sortablePage.clickListTab();

    getOrder().as("initialOrder");

    sortablePage.shuffleList();

    cy.get("@initialOrder").then((initialOrder) => {
      getOrder().should((afterShuffle) => {
        expect(afterShuffle, "ordem depois do shuffle").to.not.deep.equal(
          initialOrder
        );
      });
    });

    sortablePage.sortToAscending();

    getOrder().should("deep.equal", expected);
  });
});