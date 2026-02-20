export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function makeAdultBirthDate(minAge = 18) {
  const today = new Date();
  const year = today.getFullYear() - (minAge + 2);

  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, "0");
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, "0");

  return `${day}/${month}/${year}`;
}

export function makeUser() {
  const random = Math.floor(Math.random() * 10000);

  const firstNames = ["Lucas", "Mateus", "Rafael", "Thiago", "Bruno"];
  const lastNames = ["Santos", "Oliveira", "Souza", "Silva", "Costa"];

  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${random}@teste.com`;

  const mobile = String(randomInt(1000000000, 9999999999));

  return { firstName, lastName, email, mobile };
}

export function makeEmployee() {
  const id = Date.now();
  return {
    firstName: `User${id}`,
    lastName: "Test",
    email: `user_${id}@test.com`,
    age: 30,
    salary: 5000,
    department: "QA",
  };
}
