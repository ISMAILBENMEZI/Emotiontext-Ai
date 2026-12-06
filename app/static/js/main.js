import { predictEmotion } from "./api.js";
import { displayError, displayLoading, displayResult } from "./ui.js";

const form = document.querySelector("#emotion-form")
const textInput = document.querySelector("#emotion-text")

form.addEventListener("submit" , async (event) => {
    event.preventDefault();

    const text = textInput.value.trim()

    if (!text){
        displayError("Please enter some text to analyze.")
        return;
    }

    try {
        displayLoading()

        const result = await predictEmotion(text);

        displayResult(result)
    }catch(error){
        displayError(error.message)
    }
})
