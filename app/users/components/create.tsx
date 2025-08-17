'use client'

import { CreateUserDocument } from "@/graphql/generated/graphql";
import { createUseMutation } from "@/hooks/use-custom-apollo";
import { useState } from "react";

const useCreateUserMutation = createUseMutation(CreateUserDocument);

export default function CreateUser() {
  const [mutate, { data, loading, error }] = useCreateUserMutation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    mutate({
      variables: {
        input: {
          name,
          email,
          password,
        },
      },
    });
  }

  return (
    <>
      <h1>Create User</h1>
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
        <button type="submit">Create</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data?.createUser && <p>Created user: {data?.createUser?.name}</p>}
    </>
  );
}
