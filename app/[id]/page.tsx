import UpdateForm from "@/components/updateForm";
import z from "zod";

const validData = z.object({
  id: z.string(),
  username: z.string(),
  password: z.string()
});

export default async function Page({
    params
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const rawdata = await fetch(`http://localhost:4000/data/${id}`);
    const jsondata = await rawdata.json();
    const validjsonData = validData.parse(jsondata);

    return (
        <>
            <UpdateForm 
                username={validjsonData.username} 
                id={validjsonData.id} 
                password={validjsonData.password}
            />
        </>
    );
}