(function () {
  var CHAVE = "crystal-crown-tema";
  var raiz = document.documentElement;

  function lerTema() {
    try { return localStorage.getItem(CHAVE) || "claro"; } catch (e) { return "claro"; }
  }
  function salvarTema(t) {
    try { localStorage.setItem(CHAVE, t); } catch (e) {}
  }

  raiz.setAttribute("data-tema", lerTema());

  var LUA = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9a9 9 0 1 1 -9 -9"/></svg>';
  var SOL = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"/></svg>';

    var css = ".botao-tema{position:fixed!important;top:14px!important;right:16px!important;bottom:auto!important;left:auto!important;margin:0!important;z-index:2147483647;width:44px;height:44px;display:grid;place-items:center;padding:0;border:3px solid #f2c94c;border-radius:50%;background:#1f150a;color:#f2c94c;cursor:pointer;transition:background .15s,color .15s,transform .15s}"
          + ".botao-tema:hover{background:#f2c94c;color:#1f150a;transform:scale(1.08)}"
          + ".botao-tema:focus-visible{outline:3px solid #fff;outline-offset:3px}"
          + "@media (max-width:760px){.botao-tema{top:auto!important;bottom:16px!important;right:16px!important}}";

  function atualizarBotao(botao) {
    var escuro = raiz.getAttribute("data-tema") === "escuro";
    botao.innerHTML = escuro ? SOL : LUA;
    var texto = escuro ? "Ativar modo claro" : "Ativar modo escuro";
    botao.title = texto;
    botao.setAttribute("aria-label", texto);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var estilo = document.createElement("style");
    estilo.textContent = css;
    document.head.appendChild(estilo);

    var botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-tema";
    atualizarBotao(botao);

    botao.addEventListener("click", function () {
      var novo = raiz.getAttribute("data-tema") === "escuro" ? "claro" : "escuro";
      raiz.setAttribute("data-tema", novo);
      salvarTema(novo);
      atualizarBotao(botao);
    });

    document.body.appendChild(botao);

    window.addEventListener("storage", function (e) {
      if (e.key === CHAVE) {
        raiz.setAttribute("data-tema", lerTema());
        atualizarBotao(botao);
      }
    });
  });
})();