import { practiceFormPage } from "../../support/pages/practiceForm.page";
import { makeUser, makeAdultBirthDate } from "../../support/utils/dataFactory";

describe("UI - DemoQA Practice Form", () => {
  it("Deve preencher o formulário com dados válidos, enviar e validar modal", () => {
    const user = makeUser();
    const birthDate = makeAdultBirthDate();

    const gender = "Male";
    const subject = "Maths";
    const hobby = "Sports";
    const fileName = "upload.txt";
    const address = "Rua de teste, 123";
    const state = "NCR";
    const city = "Delhi";

    practiceFormPage.visit();

    practiceFormPage.fillFirstName(user.firstName);
    practiceFormPage.fillLastName(user.lastName);
    practiceFormPage.fillEmail(user.email);

    practiceFormPage.selectGender(gender);
    practiceFormPage.fillMobile(user.mobile);
    practiceFormPage.setDateOfBirth(birthDate);

    practiceFormPage.addSubject(subject);
    practiceFormPage.selectHobby(hobby);

    practiceFormPage.uploadFile(fileName);
    practiceFormPage.fillAddress(address);

    practiceFormPage.selectState(state);
    practiceFormPage.selectCity(city);

    practiceFormPage.submit();

    practiceFormPage.assertModalOpened();
    practiceFormPage.assertSubmittedData({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      gender,
      mobile: user.mobile,
      subject,
      hobby,
      fileName,
      address,
      state,
      city,
    });
  });
});