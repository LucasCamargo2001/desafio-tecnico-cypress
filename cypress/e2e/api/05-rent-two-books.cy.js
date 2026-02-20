import { bookStoreService } from "../../support/api/bookstore.service";

describe("API - DemoQA BookStore", () => {
  it("Deve adicionar 2 livros ao usuário (alugar 2 livros)", () => {
    const user = {
      userName: `lucas_${Date.now()}`,
      password: "Teste@12345",
    };

    let userId;
    let token;

    // 1) cria usuário
    bookStoreService.createUser(user).then((createRes) => {
      expect(createRes.status).to.eq(201);
      userId = createRes.body.userID;

      // 2) gera token
      return bookStoreService.generateToken(user);
    }).then((tokenRes) => {
      expect(tokenRes.status).to.eq(200);
      expect(tokenRes.body.status).to.eq("Success");
      token = tokenRes.body.token;

      // 3) lista livros
      return bookStoreService.getBooks();
    }).then((booksRes) => {
      expect(booksRes.status).to.eq(200);
      expect(booksRes.body.books).to.be.an("array").and.not.be.empty;

      const isbns = booksRes.body.books.slice(0, 2).map((b) => b.isbn);
      expect(isbns).to.have.length(2);

      // 4) aluga/adiciona 2 livros
      return bookStoreService.rentBooks({ userId, token, isbns });
    }).then((rentRes) => {
      // DemoQA pode responder 201 ou 204 dependendo do comportamento
      expect([201, 204]).to.include(rentRes.status);
    });
  });
});
