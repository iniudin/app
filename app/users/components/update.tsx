'use client'

import { UpdateUserDocument } from "@/graphql/generated/graphql";
import { createUseMutation } from "@/hooks/use-custom-apollo";
import { useState } from "react";

const useUpdateUserMutation = createUseMutation(UpdateUserDocument);

export default function UpdateUser() {
  const [mutate, { data, loading, error }] = useUpdateUserMutation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    mutate({
      variables: {
        input: {
          id: "1",
          name,
          email,
          password,
        },
      },
    });
  }

  return (
    <>
      <h1>Update User</h1>
      <form onSubmit={onSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Update</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data?.updateUser && <p>Updated user: {data?.updateUser?.name}</p>}
    </>
  );
}
