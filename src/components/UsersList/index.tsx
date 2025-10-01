import type {User} from "@/api/types";

interface IUsersListProps {
  users: Array<User>;
}

export default function UsersList({users}: IUsersListProps) {
  return (
    <div>
      {!users.length && "No users."}
      {Boolean(users.length) && users.map((user) => (
        <div key={user.id}>
          {user.firstName} {user.lastName} {user.email}
        </div>
      ))}
    </div>
  )
}
