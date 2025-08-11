function factorielle(n) {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function estPremier(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function suiteFibonacci(n) {
  let fib = [0, 1];
  for (let i = 2; i < n; i++) {
    fib.push(fib[i-1] + fib[i-2]);
  }
  return fib.slice(0, n);
}
const nombreTest = 5;

let texteMaths = "";
texteMaths += `Factorielle de ${nombreTest} : ${factorielle(nombreTest)}\n`;
texteMaths += `${nombreTest} est premier ? ${estPremier(nombreTest)}\n`;
texteMaths += `Suite de Fibonacci (${nombreTest} termes) : [${suiteFibonacci(nombreTest).join(", ")}]\n`;

document.getElementById("maths").textContent = texteMaths;
