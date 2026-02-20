export class PracticeFormPage {
    visit() {
        cy.intercept(
            {
                method: "GET",
                url: /doubleclick|securepubads|gampad|googlesyndication|googleads|adsystem|adservice/i,
            },
            { statusCode: 204, body: "" }
        );

        cy.visit("/");

        cy.window().then((win) => {
            const style = win.document.createElement("style");
            style.innerHTML = `
        #fixedban,
        #adplus-anchor,
        iframe[id^="google_ads"],
        iframe[src*="doubleclick"],
        iframe[src*="securepubads"],
        iframe[src*="googlesyndication"],
        iframe[src*="googleads"],
        iframe[src*="adsystem"],
        iframe[src*="adservice"] {
          display: none !important;
          visibility: hidden !important;
          pointer-events: none !important;
        }
      `;
            win.document.head.appendChild(style);
        });

        cy.get('[href="/forms"] > .card').scrollIntoView().click({ force: true });

        cy.contains("span", "Practice Form").scrollIntoView().click({ force: true });
    }

    typeStable(selector, value) {
        cy.get(selector, { timeout: 10000 })
            .scrollIntoView()
            .should("be.visible")
            .and("not.be.disabled")
            .click({ force: true })
            .clear({ force: true })
            .type(String(value), { force: true, delay: 0 });
    }

    fillFirstName(value) {
        this.typeStable("#firstName", value);
    }

    fillLastName(value) {
        this.typeStable("#lastName", value);
    }

    fillEmail(value) {
        this.typeStable("#userEmail", value);
    }

    selectGender(label) {
        const id = { Male: 1, Female: 2, Other: 3 }[label] ?? 1;
        cy.get(`label[for="gender-radio-${id}"]`).click({ force: true });
        cy.get(`#gender-radio-${id}`).should("be.checked");
    }

    fillMobile(value) {
        this.typeStable("#userNumber", value);
    }

    setDateOfBirth(dateString) {
        cy.get("#dateOfBirthInput")
            .scrollIntoView()
            .click({ force: true })
            .type(`{selectall}${dateString}{enter}`, { force: true, delay: 0 });
    }

    addSubject(subject) {
        cy.get("#subjectsInput")
            .scrollIntoView()
            .click({ force: true })
            .type(subject, { force: true, delay: 0 });

        cy.get(".subjects-auto-complete__menu")
            .should("be.visible")
            .contains(subject)
            .click({ force: true });

        cy.get(".subjects-auto-complete__value-container").should("contain", subject);
    }

    selectHobby(label) {
        const id = { Sports: 1, Reading: 2, Music: 3 }[label] ?? 1;
        cy.get(`label[for="hobbies-checkbox-${id}"]`).click({ force: true });
        cy.get(`#hobbies-checkbox-${id}`).should("be.checked");
    }

    uploadFile(fixtureFileName) {
        cy.get("#uploadPicture")
            .scrollIntoView()
            .attachFile(fixtureFileName, { force: true });
    }

    fillAddress(value) {
        this.typeStable("#currentAddress", value);
    }

    selectState(state) {
        cy.get("#state").scrollIntoView().click({ force: true });
        cy.get("#react-select-3-input").type(`${state}{enter}`, { force: true, delay: 0 });
        cy.get("#state").should("contain", state);
    }

    selectCity(city) {
        cy.get("#city").scrollIntoView().click({ force: true });
        cy.get("#react-select-4-input").type(`${city}{enter}`, { force: true, delay: 0 });
        cy.get("#city").should("contain", city);
    }

    submit() {
        cy.get("#submit").scrollIntoView().should("be.enabled").click({ force: true });
    }

    assertModalOpened() {
        cy.get("#example-modal-sizes-title-lg", { timeout: 15000 })
            .should("be.visible")
            .and("contain", "Thanks for submitting the form");
        cy.get(".modal-content").should("be.visible");
    }

    assertSubmittedData({ firstName, lastName, email, gender, mobile, hobby, subject, fileName, address, state, city }) {
        const expectRow = (label, value) => {
            if (value === undefined || value === null) return;
            cy.contains(".table-responsive td", label)
                .next()
                .should("contain", value);
        };

        expectRow("Student Name", `${firstName} ${lastName}`);
        expectRow("Student Email", email);
        expectRow("Gender", gender);
        expectRow("Mobile", mobile);

        if (subject) expectRow("Subjects", subject);
        if (hobby) expectRow("Hobbies", hobby);
        if (fileName) expectRow("Picture", fileName);
        if (address) expectRow("Address", address);
        if (state && city) expectRow("State and City", `${state} ${city}`);
    }

    closeModal() {
        cy.get("#closeLargeModal").click({ force: true });
        cy.get(".modal-content").should("not.exist");
    }
}

export const practiceFormPage = new PracticeFormPage();