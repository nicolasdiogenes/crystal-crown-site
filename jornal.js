const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
               "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

// Notícias 
const noticias = [
  { titulo: "Crystal Crown despertará", mes: 11, ano: 2026,
    resumo: "Toda história começa em algum lugar. \n \n Um mundo cheio de possibilidades, segredos esperando para serem descobertos e histórias que ainda precisam ser contadas. \n \n Com o site finalmente no ar, gostaria de agradecer a todos que estão, até hoje, esperando pela verdadeira abertura do server. Com esta pequena abertura do site, posso afirmar que de hoje em diante a verdadeira lore do server será postada e vocês terão acesso aos verdadeiros criterios  de criação de personagem. \n \n \n Fiquem de olho nos chats e de pouco em pouco, tudo será revelado." },
  { titulo: "Uma nova era", mes: 11, ano: 2026,
    resumo: "Depois de mais de dois mil anos de história, guerras, descobertas e transformações, a humanidade se depara com um acontecimento sem precedentes: o calendário mundial foi oficialmente reiniciado. O ano que antes carregava consigo séculos de acontecimentos agora volta a ser contado do zero. O que antes era conhecido como passado distante passa a integrar os registros de uma era encerrada, enquanto um novo capítulo da história começa a ser escrito. A decisão, anunciada após a Grande Separação das Novas Nações, divide opiniões entre estudiosos, governantes e a população. Para alguns, trata-se apenas de uma mudança simbólica na forma de registrar o tempo. Para outros, representa algo muito maior: o encerramento definitivo de uma civilização e o nascimento de outra. Relógios continuam a funcionar, os dias seguem passando e as estações permanecem em seus ciclos. Ainda assim, existe uma sensação coletiva de que o mundo já não é exatamente o mesmo. Um novo calendário. Uma nova era. Uma história sem precedentes. Hoje, não celebramos apenas a chegada de um novo ano. Celebramos o início de uma nova contagem da existência humana. Seja bem-vindo ao Ano 0001."},
  { titulo: "Dezembro chegou e temos algumas novidades para anunciar!", mes: 12, ano: 2026, 
    resumo: "O nosso site está a receber novas atualizações para tornar a experiência de todos os jogadores mais completa, organizada e acessível. Desta vez, teremos três novidades: \n \n \n ✦ Uma nova secção em 'Sobre Nós' \n Foi adicionada mais uma pessoa à página 'Sobre Nós', trazendo novas informações sobre alguem importante para o nosso projeto. \n \n \n ✦ Página de erro \n Também estamos adicionando uma página de erro personalizada, para tornar a navegação pelo site mais agradável até mesmo quando alguma coisa não corre como esperado. \n \n \n ✦ Novo formulário disponível \n Formulário de inscrição para a aplicação de papel de NPC já está disponível. \n \n \n  ✦ PDF de informações e criação de fichas \n Por fim, disponibilizaremos um PDF com as informações necessárias sobre a lore, as raças e as regras de criação de personagens. Assim, todos os jogadores poderão consultar o material e começar a preparar as suas fichas para o SMP!Pedimos que todos leiam o documento com atenção antes de começarem a criar as suas personagens, para garantir que tudo esteja de acordo com o funcionamento do nosso universo. \n Estas são apenas mais algumas etapas na construção do nosso projecto. Continuaremos a trabalhar para trazer novas funcionalidades, informações e melhorias para todos! \n \n Agradecemos a todos pela paciência e por fazerem parte desta aventura. ♡ "},
];

const selMes = document.getElementById("m");
const selAno = document.getElementById("a");
const manchete = document.getElementById("man");
const lista = document.getElementById("lis");
const edicao = document.getElementById("ed");

meses.forEach((nome, i) => selMes.add(new Option(nome, i + 1)));
[...new Set(noticias.map(n => n.ano))].sort((x, y) => y - x)
  .forEach(ano => selAno.add(new Option(ano, ano)));

function mostrar() {
  const m = selMes.value;
  const a = selAno.value;

  edicao.textContent = (m || a)
    ? "Edição de " + [m ? meses[m - 1] : "", a].filter(Boolean).join(" de ")
    : "Todas as edições";

  const achadas = noticias
    .filter(n => (!m || n.mes == m) && (!a || n.ano == a))
    .sort((x, y) => y.ano - x.ano || y.mes - x.mes);

  if (achadas.length === 0) {
    manchete.innerHTML = "<p>Nenhuma notícia neste período.</p>";
    lista.innerHTML = "";
    return;
  }

  const [primeira, ...outras] = achadas;
  manchete.innerHTML = `
    <span class="d">${meses[primeira.mes - 1]} de ${primeira.ano}</span>
    <h2>${primeira.titulo}</h2>
    <p>${primeira.resumo}</p>`;

  lista.innerHTML = outras.map(n => `
    <div class="jj-n">
      <span class="d">${meses[n.mes - 1]} de ${n.ano}</span>
      <h3>${n.titulo}</h3>
      <p>${n.resumo}</p>
    </div>`).join("");
}

selMes.addEventListener("change", mostrar);
selAno.addEventListener("change", mostrar);
mostrar();