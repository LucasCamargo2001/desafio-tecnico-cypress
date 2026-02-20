import { bookStoreService } from "../../support/api/bookstore.service";

describe("API - DemoQA BookStore", () => {
  it("Deve retornar o usuário com os 2 livros adicionados", () => {
    const user = {
      userName: `lucas_${Date.now()}`,
      password: "Teste@12345",
    };

    let userId;
    let token;
    let chosenIsbns = [];

    bookStoreService.createUser(user).then((createRes) => {
      expect(createRes.status).to.eq(201);
      userId = createRes.body.userID;

      return bookStoreService.generateToken(user);
    }).then((tokenRes) => {
      expect(tokenRes.status).to.eq(200);
      token = tokenRes.body.token;

      return bookStoreService.getBooks();
    }).then((booksRes) => {
      chosenIsbns = booksRes.body.books.slice(0, 2).map((b) => b.isbn);

      return bookStoreService.rentBooks({ userId, token, isbns: chosenIsbns });
    }).then(() => {
      return bookStoreService.getUser(userId, token);
    }).then((userRes) => {
      expect(userRes.status).to.eq(200);
      expect(userRes.body).to.have.property("userId", userId);
      expect(userRes.body.books).to.be.an("array");

      const userIsbns = userRes.body.books.map((b) => b.isbn);
      expect(userIsbns).to.include.members(chosenIsbns);
    });
  });
});
