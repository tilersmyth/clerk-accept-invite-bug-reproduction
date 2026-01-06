"use client";

import { ChangeEvent, FormEvent, useState } from "react";

export function InviteUserForm() {
  const [email, setEmail] = useState("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    
    const response = await fetch('/api/send-invite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({email}),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const result = await response.json()

      console.log(result)
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="nameInput">
        Invite user by email:
        <input
          id="nameInput"
          type="text"
          value={email}
          onChange={handleChange}
          style={{ border: "1px solid black" }}
        />
      </label>
      <div style={{ marginTop: 20 }}>
        <button type="submit" style={{ border: "1px solid red", padding: 5, cursor: "pointer" }}>
          Submit
        </button>
      </div>
    </form>
  );
}
