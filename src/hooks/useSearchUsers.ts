import {useEffect, useState, useRef} from "react";

import type {User} from "@/api/types";
import {getUsers} from "@/api";

export default function useSearchUsers(query: string): {isLoading: boolean, users: Array<User>} {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [users, setUsers] = useState<Array<User>>([]);

  const lastReqPromiseRef = useRef<Promise<ReturnType<getUsers>> | null>(null);

  useEffect(() => {
    setIsLoading(true);

    const getUsersPromise = getUsers(query);

    lastReqPromiseRef.current = getUsersPromise;

    getUsersPromise.then((users) => {
      if (lastReqPromiseRef.current === getUsersPromise) {
        console.log(`<---- Handle a response with users for query = "${query}"`)

        lastReqPromiseRef.current = null;

        setUsers(users);

        setIsLoading(false);
      }
    })
  }, [query]);

  return {isLoading, users};
}