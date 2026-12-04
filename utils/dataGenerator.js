function randomText() {
  return Math.random().toString(36).slice(2, 10);
}

function generateUserData() {
  return {
    username: randomText(),
    password: randomText(),
    postalCode: String(Math.floor(10000 + Math.random() * 90000)),
  };
}

module.exports = { generateUserData };
