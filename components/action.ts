"use server"

import { revalidatePath } from "next/cache"

export const addUser = async (prevState: unknown, formData: FormData) => {
    const username = formData.get("username");
    const password = formData.get("password");

    const mockdata = {
        username,
        password
    }
    // const rep = 
    await fetch("http://localhost:4000/data", {
        method: "POST",
        body: JSON.stringify(mockdata)
    })
    revalidatePath("/");
}

export const deleteUser = async (Id: string) => {
    const mockId = Id;

    await fetch(`http://localhost:4000/data/${mockId}`, {
        method: "DELETE"
    })
    revalidatePath("/");
}

export const updateUser = async (prevState: unknown, formData: FormData) => {
    const username = formData.get("username");
    const password = formData.get("password");
    const id = formData.get("id");

    const mockdata = {
        username,
        password
    }
    const mockId = id;

    await fetch(`http://localhost:4000/data/${mockId}`, {
        method: "PUT",
        body: JSON.stringify(mockdata)
    })
    revalidatePath("/")
}