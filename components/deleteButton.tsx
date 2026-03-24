"use client";
import { deleteUser } from "./action";

export default function DeleteButton({ id }: {id: string}) {
  return (
    <div>
        <button onClick={() => deleteUser(id)}>delete</button>
    </div>
  )
}
