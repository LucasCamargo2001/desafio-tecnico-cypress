import { bookStoreService } from "../../support/api/bookstore.service";

describe("API - DemoQA BookStore", () => {
  it("Deve listar os livros disponíveis", () => {
    bookStoreService.getBooks().then((res) => {
      expect(res.status).to.eq(200);

      expect(res.body).to.have.property("books");
      expect(res.body.books).to.be.an("array").and.not.be.empty;

      // valida o contrato mínimo do primeiro item
      const first = res.body.books[0];
      expect(first).to.have.property("isbn");
      expect(first).to.have.property("title");
    });
  });
});
