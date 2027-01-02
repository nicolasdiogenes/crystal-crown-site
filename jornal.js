const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
               "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

               
// Notícias 
const noticias = [
  { slug: "crystal-crown-despertara",
    titulo: "Crystal Crown despertará", mes: 11, ano: 2026,
    resumo: "Toda história começa em algum lugar. \n \n Um mundo cheio de possibilidades, segredos esperando para serem descobertos e histórias que ainda precisam ser contadas. \n \n Com o site finalmente no ar, gostaria de agradecer a todos que estão, até hoje, esperando pela verdadeira abertura do server. Com esta pequena abertura do site, posso afirmar que de hoje em diante a verdadeira lore do server será postada e vocês terão acesso aos verdadeiros criterios  de criação de personagem. \n \n \n Fiquem de olho nos chats e de pouco em pouco, tudo será revelado." },
  { slug: "uma-nova-era",
    titulo: "Uma nova era", mes: 11, ano: 2026,
    resumo: "Depois de mais de dois mil anos de história, guerras, descobertas e transformações, a humanidade se depara com um acontecimento sem precedentes: o calendário mundial foi oficialmente reiniciado. O ano que antes carregava consigo séculos de acontecimentos agora volta a ser contado do zero. O que antes era conhecido como passado distante passa a integrar os registros de uma era encerrada, enquanto um novo capítulo da história começa a ser escrito. A decisão, anunciada após a Grande Separação das Novas Nações, divide opiniões entre estudiosos, governantes e a população. Para alguns, trata-se apenas de uma mudança simbólica na forma de registrar o tempo. Para outros, representa algo muito maior: o encerramento definitivo de uma civilização e o nascimento de outra. Relógios continuam a funcionar, os dias seguem passando e as estações permanecem em seus ciclos. Ainda assim, existe uma sensação coletiva de que o mundo já não é exatamente o mesmo. Um novo calendário. Uma nova era. Uma história sem precedentes. Hoje, não celebramos apenas a chegada de um novo ano. Celebramos o início de uma nova contagem da existência humana. Seja bem-vindo ao Ano 0001."},
  { slug: "novidades-de-dezembro-2026",
    titulo: "Dezembro chegou e temos algumas novidades para anunciar!", mes: 12, ano: 2026, 
    resumo: "O nosso site está a receber novas atualizações para tornar a experiência de todos os jogadores mais completa, organizada e acessível. Desta vez, teremos três novidades: \n \n \n ✦ Uma nova secção em 'Sobre Nós' \n Foi adicionada mais uma pessoa à página 'Sobre Nós', trazendo novas informações sobre alguem importante para o nosso projeto. \n \n \n ✦ Página de erro \n Também estamos adicionando uma página de erro personalizada, para tornar a navegação pelo site mais agradável até mesmo quando alguma coisa não corre como esperado. \n \n \n ✦ Novo formulário disponível \n Formulário de inscrição para a aplicação de papel de NPC já está disponível. \n \n \n  ✦ PDF de informações e criação de fichas \n Por fim, disponibilizaremos um PDF com as informações necessárias sobre a lore, as raças e as regras de criação de personagens. Assim, todos os jogadores poderão consultar o material e começar a preparar as suas fichas para o SMP!Pedimos que todos leiam o documento com atenção antes de começarem a criar as suas personagens, para garantir que tudo esteja de acordo com o funcionamento do nosso universo. \n Estas são apenas mais algumas etapas na construção do nosso projecto. Continuaremos a trabalhar para trazer novas funcionalidades, informações e melhorias para todos! \n \n Agradecemos a todos pela paciência e por fazerem parte desta aventura. ♡ "},
  { slug: "crystal-conference-1",
    titulo: "Primeiro Crystal Conference já com data!", mes: 12, ano: 2026,
    resumo: "O Crystal Conference é um evento voltado para a comunidade do Crystal Crown SMP! Dias antes do evento, a equipe do Crystal Crown discute quais addons sugeridos pelos players (dentro de tickets) poderão ser úteis, avaliando diversos critérios dos addons sugeridos. No dia do evento, a equipe apresenta os addons escolhidos e outras novidades no espaço Crystal Conference dentro do servidor do Minecraft! \n \n O que será apresentado no dia 09/01: \n ✦ Boas-vindas e explicação dos eventos principais do servidor \n ✦ CCA (Crystal Crown Awards) \n ✦ Primeiro evento do servidor! (não podemos falar sobre nas notícias :^ ) \n ✦ Addons que serão adicionados \n ✦ Addons que serão testados antes de serem adicionados \n \n Contamos com a presença de toda a comunidade dentro do servidor principal para prestigiar este maravilhoso evento!"},
  { slug: "player-vip",
    titulo: "Players V.I.P.", mes: 1, ano: 2027,
    resumo: "O que são os players VIP?\nVIP é a sigla em inglês para “Very Important Person”, que significa “pessoa muito importante”. No Crystal Crown, VIP é o cargo de quem apoia o projeto contribuindo com a hospedagem do servidor.\n\nComo virar um player VIP:\n* Acesse a aba Apoie e contribua com a hospedagem usando o Pix Copia e Cola.\n* Abra um ticket no Discord principal do Crystal Crown e envie o comprovante do Pix dentro dele.\n* Aguarde a equipe conferir o comprovante, registrar sua contribuição e liberar o cargo VIP.\n\nBenefícios dos players VIP:\n✦ Acesso a chats VIP com conteúdos exclusivos.\n✦ Acesso prioritário em eventos, conforme as regras de cada evento.\n✦ Acesso a ensaios e preparações de eventos especiais.\n✦ E muito mais outros conteúdos exclusivos.\n\nA contribuição é voluntária. Você não precisa ser VIP para jogar no Crystal Crown."},
  ];

const selMes = document.getElementById("m");
const selAno = document.getElementById("a");
const manchete = document.getElementById("man");
const lista = document.getElementById("lis");
const edicao = document.getElementById("ed");

meses.forEach((nome, i) => selMes.add(new Option(nome, i + 1)));
[...new Set(noticias.map(n => n.ano))].sort((x, y) => y - x)
  .forEach(ano => selAno.add(new Option(ano, ano)));

function passaNoFiltro(noticia) {
  return (!selMes.value || String(noticia.mes) === selMes.value) &&
         (!selAno.value || String(noticia.ano) === selAno.value);
}

function idDaNoticia(noticia) {
  return `noticia-${noticia.slug}`;
}

function criarNoticia(noticia, destaque = false) {
  const artigo = document.createElement("article");
  if (!destaque) artigo.className = "jj-n";
  const data = document.createElement("span");
  data.className = "d";
  data.textContent = `${meses[noticia.mes - 1]} de ${noticia.ano}`;
  const titulo = document.createElement(destaque ? "h2" : "h3");
  titulo.textContent = noticia.titulo;
  const resumo = document.createElement("p");
  resumo.textContent = noticia.resumo;
  artigo.append(data, titulo, resumo);

  if (noticia.slug) {
    artigo.id = idDaNoticia(noticia);
    artigo.tabIndex = -1;
    const link = document.createElement("a");
    link.className = "jj-link-noticia";
    link.href = `#${artigo.id}`;
    link.textContent = "Link direto";
    link.setAttribute("aria-label", `Link direto: ${noticia.titulo}`);
    artigo.append(link);
  }

  return artigo;
}

function mostrar() {
  const m = selMes.value;
  const a = selAno.value;
  edicao.textContent = (m || a)
    ? "Edição de " + [m ? meses[m - 1] : "", a].filter(Boolean).join(" de ")
    : "Todas as edições";

  const [primeira, ...outras] = noticias
    .filter(passaNoFiltro)
    .sort((x, y) => y.ano - x.ano || y.mes - x.mes);

  if (!primeira) {
    const aviso = document.createElement("p");
    aviso.textContent = "Nenhuma notícia neste período.";
    manchete.replaceChildren(aviso);
    lista.replaceChildren();
    return;
  }

  manchete.replaceChildren(criarNoticia(primeira, true));
  lista.replaceChildren(...outras.map(n => criarNoticia(n)));
}

function abrirLink() {
  const id = location.hash.slice(1);
  const noticia = noticias.find(n => n.slug && idDaNoticia(n) === id);
  if (!noticia) return;

  if (!passaNoFiltro(noticia)) {
    selMes.value = String(noticia.mes);
    selAno.value = String(noticia.ano);
    mostrar();
  }

  const alvo = document.getElementById(id);
  if (!alvo) return;
  alvo.focus({ preventScroll: true });
  alvo.scrollIntoView({ block: "start" });
}

function mudarFiltro() {
  mostrar();
  const id = location.hash.slice(1);
  if (id.startsWith("noticia-") && !document.getElementById(id)) {
    const url = new URL(location.href);
    url.hash = "";
    history.replaceState(history.state, "", url);
  }
}

selMes.addEventListener("change", mudarFiltro);
selAno.addEventListener("change", mudarFiltro);
window.addEventListener("hashchange", abrirLink);
mostrar();
abrirLink();