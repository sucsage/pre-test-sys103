"use client";

import { ChangeEvent, useActionState, useState } from "react";
import { updateUser } from "./action";

type FormType = {
    id: string;
    username: string;
    password: string;
}

export default function UpdateForm({
    id,
    username,
    password
}: FormType) 
{
    const [form,setform] = useState<FormType>({
        id,
        username,
        password
    })

    const [state, action, ispending] = useActionState(updateUser,{});

    const handleOnchange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setform(prev => ({
            ...prev,
            [name]: value
        }))
    }

    return (
        <form action={action}>
            <input type="hidden" value={form.id} name="id"/>
            <div>
                username:
                <input type="text" value={form.username} onChange={handleOnchange} name="username"/>
            </div>
            <div>
                password:
                <input type="text" value={form.password} onChange={handleOnchange} name="password"/>
            </div>
            <button type="submit">Sumbit</button>
        </form>
    );
}