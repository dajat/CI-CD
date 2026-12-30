const requireEnv = (name) => {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(
      `Missing required environment variable "${name}". Set it in your local shell or GitHub Actions Secrets.`
    );
  }

  return value;
};

export const getBankUser = () => ({
  email: requireEnv("BANK_TEST_EMAIL"),
  password: requireEnv("BANK_TEST_PASSWORD"),
});

export const getShopUser = () => ({
  email: requireEnv("SHOP_TEST_EMAIL"),
  password: requireEnv("SHOP_TEST_PASSWORD"),
});
