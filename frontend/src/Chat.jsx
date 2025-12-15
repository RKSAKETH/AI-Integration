import { useState } from "react"

export default function Chat(){

    const [form , setForm] = useState("");
    const [reply , setReply] = useState("");

    const handleOnClick = async() => {
        const response = await fetch("http://localhost:3000/openai/prompt", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ prompt: form })
        });
        const data = await response.json();
        setReply(data.reply);  // Correct: store AI response text
    }

    return (
        <>
            <input type="text" value={form} onChange={(e)=>setForm(e.target.value)}></input>
            <button onClick={() => handleOnClick()}>Answer</button>
            
        </>
    )
}