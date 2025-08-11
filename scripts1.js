function inverserChaine(str) {
  return str.split('').reverse().join('');
}

function compterCaracteres(str) {
  return str.length;
}

function majusculePremiereLettre(phrase) {
  return phrase
    .split(' ')
    .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
    .join(' ');
}

const phraseTest = "bonjour tout le monde";

let texteChaine = "";
texteChaine += `Inverse de "${phraseTest}" : "${inverserChaine(phraseTest)}"\n`;
texteChaine += `Nombre de caractères : ${compterCaracteres(phraseTest)}\n`;
texteChaine += `Premières lettres en majuscule : "${majusculePremiereLettre(phraseTest)}"\n`;

document.getElementById("chaine").textContent = texteChaine;
