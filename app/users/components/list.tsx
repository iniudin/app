"use client"

import { GetUsersDocument } from "@/graphql/generated/graphql";
import { createUseQuery } from "@/hooks/use-custom-apollo";

export default function UserList() {
  const useUserQuery = createUseQuery(GetUsersDocument);
  const { data, loading, error } = useUserQuery();
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return (
    <div>
      {data?.users?.map((user) => (
        <div key={user.id}>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  )
}