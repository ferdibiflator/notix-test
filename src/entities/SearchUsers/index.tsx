import {useMemo} from "react";

import Input from "@/components/Input";
import UsersList from "@/components/UsersList";
import Loading from "@/components/Loading";
import debounce from "@/utils/debounce";
import useSearchUsers from "@/hooks/useSearchUsers";
import useQueryParam from "@/hooks/useQueryParam";

import styles from "./SearchUsers.module.css";

export default function SearchUsers() {
  const {paramValue, setParamValue} = useQueryParam("search");
  const setParamValueDebounced = useMemo(() => debounce(setParamValue, 300), [setParamValue]);

  const {users, isLoading} = useSearchUsers(paramValue);

  return (
    <div className={styles.searchUsers}>
      <div className={styles.inputContainer}>
        <Input defaultValue={paramValue} onChange={setParamValueDebounced} autofocus/>
      </div>
      {isLoading ? <Loading/> : <UsersList users={users}/>}
    </div>
  )
}
