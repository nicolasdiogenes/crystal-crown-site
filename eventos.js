// formato AAAA-MM-DDTHH:MM:SS-03:00 (horário de Brasília/Recife)
const eventos = [
  {id: "lancamento-servidor-2027-01-08", nome: "Lançamento do servidor", data: "2027-01-08T14:00:00-03:00"}, 
  {id: "crystal-conference-2027-01-09", nome: "Crystal Conference", data: "2027-01-09T13:30:00"}
];

const lista = document.getElementById("ev-lista");

const formato = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "America/Recife"
});

const dois = n => String(n).padStart(2, "0");

const validos = eventos
  .filter(e => !isNaN(new Date(e.data)))
  .sort((a, b) => new Date(a.data) - new Date(b.data));

if (validos.length === 0) {
  lista.innerHTML = '<p class="ev-vazio">Nenhum evento marcado por enquanto.</p>';
} else {
  lista.innerHTML = validos.map(e => `
    <article class="ev-card" data-alvo="${new Date(e.data).getTime()}">
      <h3>${e.nome}</h3>
      <span class="ev-data">${formato.format(new Date(e.data))}</span>
      <div class="ev-tempo" role="timer" aria-live="off">
        <div class="ev-un"><span class="ev-num" data-u="h">00</span><span class="ev-rot">HORAS</span></div>
        <div class="ev-un"><span class="ev-num" data-u="m">00</span><span class="ev-rot">MINUTOS</span></div>
        <div class="ev-un"><span class="ev-num" data-u="s">00</span><span class="ev-rot">SEGUNDOS</span></div>
      </div>
    </article>`).join("");
    lista.querySelectorAll(".ev-card").forEach((card, i) => {
    adicionarCalendario(card, validos[i]);
  });
  atualizar();
  setInterval(atualizar, 1000);
}

function atualizar() {
  const agora = Date.now();

  document.querySelectorAll(".ev-card").forEach(card => {
    if (card.classList.contains("fim")) return;

    const falta = Number(card.dataset.alvo) - agora;

    if (falta <= 0) {
      card.classList.add("fim");
      card.querySelector(".ev-tempo").innerHTML = '<p class="ev-fim">O evento já começou!</p>';
      return;
    }

    card.querySelector('[data-u="h"]').textContent = dois(Math.floor(falta / 3600000));
    card.querySelector('[data-u="m"]').textContent = dois(Math.floor(falta / 60000) % 60);
    card.querySelector('[data-u="s"]').textContent = dois(Math.floor(falta / 1000) % 60);
  });
}

function formatoCalendario(data) {
  return data.toISOString().slice(0, 19).replace(/[-:]/g, "") + "Z";
}

function textoIcs(texto) {
  return texto.replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n")
    .replace(/,/g, "\\,").replace(/;/g, "\\;");
}

function dobrarLinhaIcs(linha) {
  const utf8 = new TextEncoder();
  let bytes = 0;
  let saida = "";
  for (const caractere of linha) {
    const tamanho = utf8.encode(caractere).length;
    if (bytes + tamanho > 75) {
      saida += "\r\n ";
      bytes = 1;
    }
    saida += caractere;
    bytes += tamanho;
  }
  return saida;
}

function adicionarCalendario(card, evento) {
  const inicio = new Date(evento.data);
  const fim = evento.fim ? new Date(evento.fim) : null;
  const temFim = fim !== null && fim > inicio;
  const dataInicio = formatoCalendario(inicio);
  const dataFim = temFim ? formatoCalendario(fim) : null;
  const id = evento.id || `${dataInicio}-${encodeURIComponent(evento.nome)}`;
  const pagina = "https://crystalcrown.com.br/eventos.html";
  const linhas = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Crystal Crown SMP//Eventos//PT-BR",
    "BEGIN:VEVENT",
    `UID:${textoIcs(id)}@crystalcrown.com.br`,
    `DTSTAMP:${formatoCalendario(new Date())}`,
    `DTSTART:${dataInicio}`,
    ...(temFim ? [`DTEND:${dataFim}`] : []),
    `SUMMARY:${textoIcs(evento.nome)}`,
    `URL:${pagina}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ];
  const ics = new Blob([linhas.map(dobrarLinhaIcs).join("\r\n") + "\r\n"], {
    type: "text/calendar;charset=utf-8"
  });
  const parametros = new URLSearchParams({
    action: "TEMPLATE",
    text: evento.nome,
    dates: `${dataInicio}/${dataFim || dataInicio}`,
    ctz: "America/Recife",
    details: pagina
  });

  const menu = document.createElement("details");
  menu.className = "ev-cal";
  const titulo = document.createElement("summary");
  titulo.textContent = "Adicionar ao calendário";
  const opcoes = document.createElement("div");
  opcoes.className = "ev-cal-opcoes";
  const google = document.createElement("a");
  google.href = `https://calendar.google.com/calendar/render?${parametros}`;
  google.target = "_blank";
  google.rel = "noopener noreferrer";
  google.textContent = "Google Agenda";
  const arquivo = document.createElement("a");
  arquivo.href = URL.createObjectURL(ics);
  arquivo.download = `${id}.ics`;
  arquivo.textContent = "Calendário do iPhone / Outlook (.ics)";
  opcoes.append(google, arquivo);
  menu.append(titulo, opcoes);
  card.append(menu);
}