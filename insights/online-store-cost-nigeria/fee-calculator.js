(function(){
  const i = document.getElementById("amt"), N = n => "₦" + Math.round(n).toLocaleString("en-NG");
  function calc(){ const a = Math.max(0, +i.value || 0); let f = a * 0.015 + (a < 2500 ? 0 : 100); f = Math.min(f, 2000);
    document.getElementById("fee").textContent = N(f); document.getElementById("net").textContent = N(a - f);
    document.getElementById("pct").textContent = a ? (f / a * 100).toFixed(1) + "%" : "—"; }
  i.addEventListener("input", calc); calc();
})();
