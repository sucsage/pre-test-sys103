"use client";
import { addUser } from "./action";
import { useActionState } from "react";

export default function From() {

    const [state, action, ispending] = useActionState(addUser,{});

    return (
        <form action={action}>
            <div>
                username: <input type="text" name="username" />
            </div>
            <div>
                password: <input type="text" name="password"/>
            </div>
            <button type="submit">Add</button>
        </form>
    );
}