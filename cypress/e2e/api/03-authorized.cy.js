import { bookStoreService } from "../../support/api/bookstore.service";

function authorizeWithRetry(user, attempts = 5, waitMs = 400) {
  return cy
    .request({
      method: "POST",
      url: "/Account/v1/Authorized",
      body: user,
      failOnStatusCode: false,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    })
    .then((res) => {
      // Se autorizou, beleza
      if (res.status === 200 && res.body === true) return res;

      // Se não autorizou e ainda temos tentativas, espera e tenta de novo
      if (attempts > 1) {
        return cy.wait(waitMs).then(() =>
          authorizeWithRetry(user, attempts - 1, waitMs + 300)
        );
      }

      // Estourou tentativas: falha com mensagem clara
      throw new Error(
        `Authorized não retornou true após várias tentativas. status=${res.status} body=${JSON.stringify(res.body)}`
      );
    });
}

describe("API - DemoQA BookStore", () => {
  it("Deve confirmar que o usuário criado está autorizado", () => {
    const user = {
      userName: `lucas_${Date.now()}`,
      password: "Teste@12345",
    };

    // 1) Criar usuário
    bookStoreService.createUser(user).then((createRes) => {
      expect(createRes.status).to.eq(201);

      // 2) Gerar token (ajuda a “firmar” o usuário no serviço de auth)
      bookStoreService.generateToken(user).then((tokenRes) => {
        expect(tokenRes.status).to.eq(200);
        expect(tokenRes.body.status).to.eq("Success");
        expect(tokenRes.body.token).to.be.a("string").and.not.be.empty;

        // 3) Authorized com retry
        authorizeWithRetry(user).then((authRes) => {
          expect(authRes.status).to.eq(200);
          expect(authRes.body).to.eq(true);
        });
      });
    });
  });
});
