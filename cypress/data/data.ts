export const users = [
  'standard_user',
  'problem_user',
  'performance_glitch_user',
] as const;

export interface TestUser {
  username: string;
  password: string;
  role: 'standard' | 'problem' | 'performance' | 'locked_out';
}

export const testCredentials: Record<string, TestUser> = {
  standard_user: {
    username: 'standard_user',
    password: Cypress.env('USER_PASSWORD') || 'secret_sauce',
    role: 'standard',
  },
  problem_user: {
    username: 'problem_user',
    password: Cypress.env('USER_PASSWORD') || 'secret_sauce',
    role: 'problem',
  },
  performance_glitch_user: {
    username: 'performance_glitch_user',
    password: Cypress.env('USER_PASSWORD') || 'secret_sauce',
    role: 'performance',
  },
  locked_out_user: {
    username: 'locked_out_user',
    password: Cypress.env('USER_PASSWORD') || 'secret_sauce',
    role: 'locked_out',
  },
};

// Helper function to get a random user
export const getRandomUser = (): typeof users[number] => {
  const randomIndex = Math.floor(Math.random() * users.length);
  return users[randomIndex];
};

// Helper function to get user credentials by username
export const getUserCredentials = (username: string): TestUser | undefined => {
  return testCredentials[username];
};