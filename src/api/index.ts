import waitRandomMs from "@/utils/waitRandomMs";

import users from './users.json';
import type {User} from "./types";

export const getUsers = async (query): Promise<Array<User>> => {
  console.log(`----> Request users with query = "${query}"`);

  await waitRandomMs(100, 300);

  const words = query.trim().toLowerCase().split(" ").filter(Boolean);

  if (!words.length) {
    return users;
  }

  return (users as Array<User>).filter((user) => (
    words.every(
      (word) => [user.firstName, user.lastName, user.email]
        .map((item) => item.toLowerCase())
        .some((item) => item.includes(word))
    )
  ));
};
