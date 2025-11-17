function increment(value) {
    const n = Number(value);
    if (Number.isNaN(n)) throw new TypeError("valor não numérico");
    return n + 1;
  }
  
  function bindCounter(buttonEl, displayEl) {
    if (!buttonEl || !displayEl) {
      throw new Error("elementos inválidos para bindCounter");
    }
  
    buttonEl.addEventListener("click", () => {
      const current = Number(displayEl.textContent || "0");
      displayEl.textContent = String(increment(current));
    });
  }
  
  // expõe globalmente (para o Jasmine e o HTML)
  window.increment = increment;
  window.bindCounter = bindCounter;
  
  // quando o DOM estiver pronto, conecta o contador
  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("incBtn");
    const out = document.getElementById("count");
    if (btn && out) bindCounter(btn, out);
  });
  