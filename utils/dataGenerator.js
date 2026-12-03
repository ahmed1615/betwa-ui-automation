function randomText() {
  return Math.random().toString(36).slice(2, 10);
}

function generateCredentials() {
  return {
    username: randomText(),
    password: randomText(),
  };
}

module.exports = { generateCredentials };
