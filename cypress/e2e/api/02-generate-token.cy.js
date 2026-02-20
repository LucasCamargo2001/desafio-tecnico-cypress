import { bookStoreService } from "../../support/api/bookstore.service";

describe("API - DemoQA BookStore", () => {
  it("Deve gerar um token de acesso para o usuário criado", () => {
    const user = {
      userName: `lucas_${Date.now()}`,
      password: "Teste@12345",
    };

    // 1) Criar usuário
    bookStoreService.createUser(user).then((createRes) => {
      expect(createRes.status).to.eq(201);
      expect(createRes.body).to.have.property("userID");

      // 2) Gerar token
      bookStoreService.generateToken(user).then((tokenRes) => {
        expect(tokenRes.status).to.eq(200);

        // validações principais (contrato)
        expect(tokenRes.body).to.have.property("token");
        expect(tokenRes.body.token).to.be.a("string").and.not.be.empty;

        expect(tokenRes.body).to.have.property("status", "Success");
        expect(tokenRes.body).to.have.property("result");
      });
    });
  });
});
