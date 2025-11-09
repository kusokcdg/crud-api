import type { UUID } from 'node:crypto';

export interface User {
  id: UUID;
  username: string;
  age: number;
  hobbies: string[];
}
