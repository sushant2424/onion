const_api = "https://sahara-nepal-ai.onrender.com/api";

export async function sendMessage(message) {
    const response = await fetch(`${const_api}/chat`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
    });
    
    if (!response.ok) {
        throw new Error("Failed to send message");
    }
    
    return await response.json();
}