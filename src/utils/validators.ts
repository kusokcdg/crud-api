import { User } from '../interfaces/user.js';
export const UUID_REGEXP: RegExp =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const isCreateUser = (obj: unknown): obj is User => {
  if (typeof obj !== 'object' || obj === null) return false;
  const o = obj as {
    username: unknown;
    age: unknown;
    hobbies: unknown;
    [key: string]: unknown;
  };
  const isOnlyIncludeKeys = Object.keys(o).every((key) =>
    ['username', 'age', 'hobbies'].includes(key),
  );
  return (
    isOnlyIncludeKeys &&
    typeof o.username === 'string' &&
    typeof o.age === 'number' &&
    Array.isArray(o.hobbies) &&
    o.hobbies.every((h) => typeof h === 'string')
  );
};

export const isUser = (obj: unknown): obj is User => {
  if (typeof obj !== 'object' && obj === null) return false;
  const o = obj as {
    id: unknown;
    username: unknown;
    age: unknown;
    hobbies: unknown;
    [key: string]: unknown;
  };
  const isOnlyIncludeKeys = Object.keys(o).every((key) =>
    ['id', 'username', 'age', 'hobbies'].includes(key),
  );
  return (
    isOnlyIncludeKeys &&
    typeof o.id === 'string' &&
    UUID_REGEXP.test(o.id) &&
    typeof o.username === 'string' &&
    typeof o.age === 'number' &&
    Array.isArray(o.hobbies) &&
    o.hobbies.every((h) => typeof h === 'string')
  );
};
