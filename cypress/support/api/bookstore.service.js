export class BookStoreService {
  createUser(payload) {
    return cy.request("POST", "/Account/v1/User", payload);
  }

  generateToken(payload) {
    return cy.request("POST", "/Account/v1/GenerateToken", payload);
  }

  authorize(payload) {
    return cy.request("POST", "/Account/v1/Authorized", payload);
  }

  getBooks() {
    return cy.request("GET", "/BookStore/v1/Books");
  }

  rentBooks({ userId, token, isbns }) {
    return cy.request({
      method: "POST",
      url: "/BookStore/v1/Books",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: {
        userId,
        collectionOfIsbns: isbns.map((isbn) => ({ isbn })),
      },
    });
  }

  getUser(userId, token) {
    return cy.request({
      method: "GET",
      url: `/Account/v1/User/${userId}`,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
  }
}

export const bookStoreService = new BookStoreService();
