function maxTableau(tab) {
  return Math.max(...tab);
}

function minTableau(tab) {
  return Math.min(...tab);
}

function sommeTableau(tab) {
  return tab.reduce((acc, val) => acc + val, 0);
}

function filtrerPairs(tab) {
  return tab.filter(val => val % 2 === 0);
}

const tableauTest = [1, 3, 2, 8, 5, 10, 7];

let texteTableau = "";
texteTableau += `Tableau : [${tableauTest.join(", ")}]\n`;
texteTableau += `Max : ${maxTableau(tableauTest)}\n`;
texteTableau += `Min : ${minTableau(tableauTest)}\n`;
texteTableau += `Somme : ${sommeTableau(tableauTest)}\n`;
texteTableau += `Nombres pairs : [${filtrerPairs(tableauTest).join(", ")}]\n`;

document.getElementById("tableau").textContent = texteTableau;
