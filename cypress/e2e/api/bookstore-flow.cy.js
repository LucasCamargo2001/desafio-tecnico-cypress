import { bookStoreService } from "../../support/api/bookstore.service";

describe("API - DemoQA BookStore (Fluxo Completo)", () => {
  it("Deve criar usuário, autenticar, listar livros, alugar 2 e validar no usuário", () => {
    const user = {
      userName: `lucas_${Date.now()}`,
      password: "Teste@12345",
    };

    let userId;
    let token;
    let chosenIsbns = [];

    // 1) Criar usuário
    bookStoreService.createUser(user)
      .then((createRes) => {
        expect(createRes.status).to.eq(201);
        userId = createRes.body.userID;

        // 2) Gerar token
        return bookStoreService.generateToken(user);
      })
      .then((tokenRes) => {
        expect(tokenRes.status).to.eq(200);
        expect(tokenRes.body.status).to.eq("Success");
        token = tokenRes.body.token;

        // 3) Authorized
        return bookStoreService.authorize(user);
      })
      .then((authRes) => {
        expect(authRes.status).to.eq(200);
        expect(authRes.body).to.eq(true);

        // 4) Listar livros
        return bookStoreService.getBooks();
      })
      .then((booksRes) => {
        expect(booksRes.status).to.eq(200);
        expect(booksRes.body.books).to.be.an("array").and.not.be.empty;

        // escolhe 2 ISBNs
        chosenIsbns = booksRes.body.books.slice(0, 2).map((b) => b.isbn);
        expect(chosenIsbns).to.have.length(2);

        // 5) Alugar/adicionar 2 livros
        return bookStoreService.rentBooks({ userId, token, isbns: chosenIsbns });
      })
      .then((rentRes) => {
        expect([201, 204]).to.include(rentRes.status);

        // 6) Buscar usuário e validar os livros
        return bookStoreService.getUser(userId, token);
      })
      .then((userRes) => {
        expect(userRes.status).to.eq(200);
        expect(userRes.body).to.have.property("userId", userId);
        expect(userRes.body.books).to.be.an("array");

        const userIsbns = userRes.body.books.map((b) => b.isbn);
        expect(userIsbns).to.include.members(chosenIsbns);
      });
  });
});
