export const users = [
  'standard_user'
] as const;

// Helper function to get a random user
export const getRandomUser = (): typeof users[number] => {
  const randomIndex = Math.floor(Math.random() * users.length);
  return users[randomIndex];
};