
const dictionary = {
  "how are you doing": "abole",
  "thank you": "ainya",
  "good morning": "ngba ochi",
  "sorry": "ngba"
};

const englishInput = document.getElementById("englishText");
const idomaOutput = document.getElementById("idomaText");
const phrases = document.querySelectorAll(".phrase");

englishInput.addEventListener("input", () => {
  const text = englishInput.value.toLowerCase().trim();
  idomaOutput.value = dictionary[text] || "";
});

phrases.forEach(phrase => {
  phrase.addEventListener("click", () => {
    const text = phrase.getAttribute("data-text");
    englishInput.value = text;
    idomaOutput.value = dictionary[text] || "";
  });
});