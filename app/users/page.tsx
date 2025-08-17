import CreateUser from "./components/create";
import UserList from "./components/list";
import UpdateUser from "./components/update";

export default function Users() {
  return (
    <div>
      <h1>Users List</h1>
      <UserList />

      <h1>Create User</h1>
      <CreateUser />

      <h1>Update User</h1>
      <UpdateUser />
    </div>
  )
}