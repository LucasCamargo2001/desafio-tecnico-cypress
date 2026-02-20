import { bookStoreService } from "../../support/api/bookstore.service";

describe("API - DemoQA BookStore", () => {
  it("Deve criar um usuário", () => {
    const user = {
      userName: `lucas_${Date.now()}`,
      password: "Teste@12345",
    };

    bookStoreService.createUser(user).then((res) => {
      expect(res.status).to.eq(201);
      expect(res.body).to.have.property("userID");
      expect(res.body.username).to.eq(user.userName);
    });
  });
});
