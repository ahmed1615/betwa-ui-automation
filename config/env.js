const { BASE_URL, SAUCE_USER, SAUCE_PASSWORD } = process.env;

if (!BASE_URL || !SAUCE_USER || !SAUCE_PASSWORD) {
  throw new Error('BASE_URL, SAUCE_USER and SAUCE_PASSWORD are required. Check your .env file.');
}

module.exports = {
  baseURL: BASE_URL,
  user: SAUCE_USER,
  password: SAUCE_PASSWORD,
};
