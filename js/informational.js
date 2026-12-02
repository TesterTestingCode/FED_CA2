const funFact = document.getElementById("FunFact");
const factButton = document.getElementById("FactButton");
factButton.addEventListener("click", () => {
  let fact = [
    "The biggest muslim country by population is Indonesia",
    "The Malagasy people in Madagascar are genetically related to Malays despite not being geographically close to South East Asia.",
    "Malaysia is home to the world’s largest flower, the <span class='text-danger'>Rafflesia</span>, which can grow up to three feet in diameter.",
    "Singapore's Changi Airport has held the title of best airport for 13 years (not consecutive)",
    "<span class='text-blood'>Komodo Dragons</span>, the largest extant lizards, are native to Indonesia.",
    "<span class='text-purple'>Taman Negara(a rainforest)</span>, located in Malaysia, is estimated to be over 130 million years old",
    "Singapore's national animal is the Asiatic Lion",
    "Malaysia's national animal is the Malayan Tiger",
    "Indonesia's national animal is the <span class='text-blood'>Komodo Dragon</span>",
  ];
  let num = Math.floor(Math.random() * fact.length);

  factButton.innerHTML = fact[num];
});
