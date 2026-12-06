const API_URL = "/predict"


export async function predictEmotion(text) {
    const response = await fetch(API_URL , {
        method : "POST",
        headers : {
            "Content-type" : "application/json"
        },

        body : JSON.stringify({
            text : text
        })
    });

    const data = await response.json()

    if (!response.ok){
        throw new Error(data.error || "Prediction failed");
    }

    return data
}