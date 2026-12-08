const PROJETO = "natal-estrela";
const MODEL = "models/gemini-3.8-live";
const WS_BASE = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained";
const WHATSAPP_URL_OFICIAL = "https://wa.me/5511987280742?text=Ol%C3%A1!%20Vim%20pela%20experi%C3%AAncia%20interativa%20O%20Resgate%20da%20Estrela%20de%20Natal%20da%20CVI%20e%20gostaria%20de%20conhecer%20mais%20sobre%20o%20trabalho%20de%20voc%C3%AAs.";

const $ = (id) => document.getElementById(id);

const FAIXAS_ETARIAS = {
  "0-3": {
    rotulo: "0 a 3 anos",
    diretriz:
      "Faixa 0 a 3 anos: fale devagar, com doçura e calma; use frases bem curtas (1 ideia por frase), palavras simples e perguntas fáceis de escolha ou gesto, sem tom 'bebeizado' artificial.",
  },
  "4-6": {
    rotulo: "4 a 6 anos",
    diretriz:
      "Faixa 4 a 6 anos: fale com animação e clima de rádio-novela natalina, frases curtas a médias, imagens visuais simples e perguntas divertidas de imaginação.",
  },
  "7-10": {
    rotulo: "7 a 10 anos",
    diretriz:
      "Faixa 7 a 10 anos: fale com entusiasmo e naturalidade, sem tom infantilizado; use vocabulário envolvente e perguntas um pouco mais curiosas sobre as pistas e escolhas.",
  },
  "11+": {
    rotulo: "11 anos ou mais",
    diretriz:
      "Faixa 11 anos ou mais: fale de forma leve, natural, calorosa e parceira de aventura, sem tom infantil exagerado nem formalidade adulta, com perguntas mais envolventes.",
  },
};

// Trilhas agrupadas para manter continuidade fluida entre cenas e transições
const CENAS = {
  cena1:  { img: "images/cena-01-polo-norte.webp", video: "videos/cena-01-polo-norte.mp4", trilha: "audio/trilha-01.MP3" },
  cena2:  { img: "images/cena-02-treno.webp",      video: "videos/cena-02-treno.mp4",      trilha: "audio/trilha-02.MP3" },
  cena3:  { img: "images/cena-03-floresta.webp",   video: "videos/cena-03-floresta.mp4",   trilha: "audio/trilha-02.MP3" },
  cena4:  { img: "images/cena-03-floresta.webp",   video: "", escolhaRota: true,           trilha: "audio/trilha-03.MP3" },
  cena5a: { img: "images/cena-05a-animais.webp",   video: "videos/cena-05a-animais.mp4",   trilha: "audio/trilha-04.MP3" },
  cena5b: { img: "images/cena-05b-cabana.webp",    video: "videos/cena-05b-cabana.mp4",    trilha: "audio/trilha-05.MP3" },
  cena6:  { img: "images/cena-06-reencontro.webp", video: "",                              trilha: "audio/trilha-06.MP3" },
  cena7:  { img: "images/cena-07-descoberta.webp", video: "videos/cena-07-descoberta.mp4", interacaoEstrela: true,      trilha: "audio/trilha-06.MP3" },
  cena8:  { img: "images/cena-08-brilho.webp",     video: "", brilhoIntenso: true,         trilha: "audio/trilha-06.MP3" },
  cena9:  { img: "images/cena-09-oficina.webp",    video: "videos/cena-09-oficina.mp4",    trilha: "audio/trilha-07.MP3" },
  cena10: { img: "images/cena-10-convite.webp",    video: "", escolhaRepetir: true,        trilha: "audio/trilha-07.MP3" },
  cena11: { img: "images/cena-11-despedida.webp",  video: "videos/despedida-11.mp4", despedidaTreno: true,        trilha: "audio/trilha-08.MP3" },
  cena12: { img: "images/cena-12-obrigado.webp",   video: "videos/obrigado-12.mp4",      mensagemFinalEstrela: true, trilha: "audio/trilha-08.MP3" },
};

const BRIEFING_CENA = {
  cena2:
    "Narre SOMENTE esta cena agora: o trenó e as renas AINDA ESTÃO PARADOS no chão se preparando para a viagem (NÃO diga que já estão voando no céu nem fale de sentir o vento nas alturas). Fale da preparação e pergunte o que ela acha que vão encontrar. Não narre a próxima cena.",
  cena3:
    'Narre SOMENTE esta cena agora: descreva o voo sobre a floresta coberta de neve e os dois lugares avistados lá embaixo e pergunte claramente: "Podemos ir lá ver?". ESPERE a resposta da criança antes de chamar avancar_cena para cena4. Não narre a próxima cena.',
  cena4:
    'Narre SOMENTE esta cena agora: apresente os dois caminhos na tela (A = animaizinhos na neve; B = cabana iluminada), chame destacar_caminho("A") e destacar_caminho("B") ao falar de cada um e pergunte qual caminho ela escolhe. Quando ela escolher, chame escolher_caminho("A" ou "B"). Não narre a próxima cena.',
  cena5a:
    "Narre SOMENTE esta cena agora: os animaizinhos estão felizes, brincando na neve e apontam a direção — NÃO há perigo ou missão de salvamento. Convide a criança a falar com eles, dar um oi ou mandar um beijo. Após a interação, reaja com carinho e chame avancar_cena para cena6.",
  cena5b:
    "Narre SOMENTE esta cena agora: conte que o morador da cabana viu uma luz brilhante perto da montanha e pergunte o que ela acha que era aquela luz. Após a interação, reaja e chame avancar_cena para cena6.",
  cena6:
    "Narre SOMENTE esta cena agora: comente que a pista aponta para a montanha nevada e pergunte se ela está pronta para subir. Após a interação, chame avancar_cena para cena7.",
  cena7:
    "Narre SOMENTE esta cena agora: descreva a estrela brilhando na neve e convide a criança a tocar na estrela na tela para resgatá-la. Quando ela tocar, chame recuperar_estrela.",
  cena8:
    'Narre SOMENTE esta cena agora: comemore com emoção que conseguiram achar e acender a Estrela de Natal, diga que vão levá-la para a oficina e pergunte claramente: "Podemos levar essa estrela para a oficina dos duendes?". ESPERE a resposta antes de chamar avancar_cena para cena9.',
  cena9:
    "Narre SOMENTE esta cena agora: comemore com os duendes, agradeça e pergunte como vai ser o Natal dela e se tem algum presente especial que gostaria de ganhar. Ouça e reaja com carinho antes de chamar avancar_cena para cena10.",
  cena10:
    "Narre SOMENTE esta cena agora: pergunte se ela quer viver uma nova aventura ou encerrar. Se quiser encerrar, chame finalizar_aventura; se quiser viver de novo, chame voltar_inicio.",
};

// Sequência linear estrita para impedir pulos fora de ordem ou retrocessos
const PROXIMA_CENA_VALIDA = {
  cena1: "cena2",
  cena2: "cena3",
  cena3: "cena4",
  cena5a: "cena6",
  cena5b: "cena6",
  cena6: "cena7",
  cena7: "cena8",
  cena8: "cena9",
  cena9: "cena10",
};

const ORDEM_CENAS = [
  "cena1", "cena2", "cena3", "cena4", "cena5a", "cena5b",
  "cena6", "cena7", "cena8", "cena9", "cena10", "cena11", "cena12",
];

// Vídeos ou imagens de transição entre cenas (fluxo suave sem gatilho)
const TRANSICOES = {
  "cena2->cena3":  { img: "images/cena-02-treno-transicao.webp", video: "videos/cena-02-treno-transicao-03.mp4", trilha: "audio/trilha-02.MP3" },
  "cena4->cena5a": { img: "images/rota-a-rio.webp",              video: "videos/cena-04-rota-a-rio-transicao-5a.mp4", trilha: "audio/trilha-04.MP3" },
  "cena4->cena5b": { img: "images/rota-b-cabana.webp",           video: "videos/cena-04-rota-b-cabana-5b.mp4", trilha: "audio/trilha-05.MP3" },
};

// Cenas com gatilho de pergunta real antes de avançar (transições e cena 11->12 não têm gatilho)
const CENAS_COM_GATILHO = new Set(["cena3", "cena8"]);

const TEMPO_MINIMO_CENA_VISIVEL_MS = 7000;
const JANELA_GATILHO_PERGUNTA_MS = 6500;
const DURACAO_PADRAO_VIDEO_MS = 8000;
const ESPERA_APOS_FALA_CENA11_MS = 3000;
const DURACAO_CENA12_MS = 8000;

// Estados de controle da cena: "narrando" | "aguardando_interacao" | "pronto_para_avancar"
const estado = {
  tela: "inicio",
  cena: "cena1",
  cenaDestino: "cena1",
  nomeCrianca: "",
  faixaEtaria: "4-6",
  rotaAtual: null,
  execucao: 1,
  estrelaRecuperada: false,
  noelEstado: "aguardando",
  cenaControleState: "narrando",
  ganchoCenaApresentado: false,
  interacaoRecebidaNaCena: false,
  cenaLiberadaDesdeEm: 0,
  cenaVisivelDesdeEm: 0,
  cenaVisivelAtiva: "",
  avancoPendente: null,
  briefingPendenteCena: "",
  aguardandoPrimeiraFalaCena: "",
  falaCena11Iniciada: false,
  carregandoCena1: false,
  somAtivo: true,
  emTransicaoVideo: false,
  ultimaTransicaoInfo: "",
  tokenTroca: 0,
  timerLimiteVideo: null,
  onendedVideo: null,
  timerPermanenciaCena: null,
  timerTransicao: null,
  timerBriefingPosFala: null,
  timerEncerramentoCena11: null,
  timerFimCena12: null,
  timerAnimacaoCena12: null,
  timerCutucarResposta: null,
  encerramentoEmAndamento: false,
  criancaFalouRecentemente: false,
};

function obterDiretrizFaixaEtaria() {
  return FAIXAS_ETARIAS[estado.faixaEtaria] || FAIXAS_ETARIAS["4-6"];
}

function montarCampoFaixaEtariaNoInicio() {
  const form = $("form-inicio");
  const inputNome = $("nome-crianca");
  if (!form || !inputNome || $("faixa-etaria")) return;

  const bloco = document.createElement("div");
  bloco.id = "campo-faixa-etaria-wrap";
  bloco.style.marginTop = "12px";

  const label = document.createElement("label");
  label.setAttribute("for", "faixa-etaria");
  label.textContent = "Idade da criança";
  label.style.display = "block";
  label.style.marginBottom = "6px";

  const select = document.createElement("select");
  select.id = "faixa-etaria";
  select.name = "faixaEtaria";
  select.style.width = "100%";
  select.style.padding = "10px 12px";
  select.style.borderRadius = "10px";
  select.style.border = "1px solid rgba(255,255,255,0.22)";
  select.style.background = "rgba(11, 25, 56, 0.85)";
  select.style.color = "#ffffff";

  Object.entries(FAIXAS_ETARIAS).forEach(([chave, cfg]) => {
    const opt = document.createElement("option");
    opt.value = chave;
    opt.textContent = cfg.rotulo;
    if (chave === estado.faixaEtaria) opt.selected = true;
    select.appendChild(opt);
  });

  const dica = document.createElement("p");
  dica.id = "dica-faixa-etaria";
  dica.textContent = "A idade ajuda o Papai Noel a adaptar a conversa e as perguntas ao jeito da criança.";
  dica.style.margin = "6px 0 0";
  dica.style.fontSize = "0.85rem";
  dica.style.lineHeight = "1.35";
  dica.style.opacity = "0.88";

  select.addEventListener("change", () => {
    estado.faixaEtaria = select.value;
  });

  bloco.append(label, select, dica);

  const containerDoNome = inputNome.closest("div") || inputNome.parentElement;
  if (containerDoNome && containerDoNome.parentElement === form) {
    containerDoNome.insertAdjacentElement("afterend", bloco);
  } else {
    inputNome.insertAdjacentElement("afterend", bloco);
  }
}

function rastro(evento, extra = {}) {
  try {
    fetch("/api/evento", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projeto: PROJETO,
        evento,
        faixaEtaria: estado.faixaEtaria,
        cenaVisivel: estado.cena,
        cenaDestino: estado.cenaDestino,
        ...extra,
      }),
    }).catch(() => {});
  } catch {}
}

function limparMidiaVideoTransicao() {
  if (estado.timerLimiteVideo) {
    clearTimeout(estado.timerLimiteVideo);
    estado.timerLimiteVideo = null;
  }
  const vidEl = $("cenario-video");
  if (vidEl && estado.onendedVideo && vidEl.onended === estado.onendedVideo) {
    vidEl.onended = null;
  }
  estado.onendedVideo = null;
}

function limparTimerCutucarResposta() {
  if (estado.timerCutucarResposta) {
    clearTimeout(estado.timerCutucarResposta);
    estado.timerCutucarResposta = null;
  }
}

function limparAvancoPendente() {
  estado.avancoPendente = null;
  if (estado.timerPermanenciaCena) {
    clearTimeout(estado.timerPermanenciaCena);
    estado.timerPermanenciaCena = null;
  }
}

function limparTimersEncerramento() {
  estado.tokenTroca += 1;
  limparMidiaVideoTransicao();
  limparTimerCutucarResposta();
  limparAvancoPendente();
  estado.briefingPendenteCena = "";
  if (estado.timerBriefingPosFala) {
    clearTimeout(estado.timerBriefingPosFala);
    estado.timerBriefingPosFala = null;
  }
  if (estado.timerTransicao) {
    clearTimeout(estado.timerTransicao);
    estado.timerTransicao = null;
  }
  if (estado.timerEncerramentoCena11) {
    clearTimeout(estado.timerEncerramentoCena11);
    estado.timerEncerramentoCena11 = null;
  }
  if (estado.timerFimCena12) {
    clearTimeout(estado.timerFimCena12);
    estado.timerFimCena12 = null;
  }
  if (estado.timerAnimacaoCena12) {
    clearTimeout(estado.timerAnimacaoCena12);
    estado.timerAnimacaoCena12 = null;
  }
}

function registrarInteracaoDaCrianca() {
  const jaRegistrada = estado.interacaoRecebidaNaCena;
  estado.interacaoRecebidaNaCena = true;
  if (!jaRegistrada && running && ready && estado.tela === "aventura") {
    rastro("crianca_respondeu", { cena: estado.cena });
  }
  if (estado.cenaControleState === "aguardando_interacao") {
    estado.cenaControleState = "pronto_para_avancar";
  }
  if (estado.avancoPendente) {
    agendarExecucaoAvancoPendente();
  }
}

function agendarCutucadaSeNoelFicarMudo() {
  limparTimerCutucarResposta();
  if (!running || !ready || estado.cena === "cena11" || estado.cena === "cena12") return;
  if (estado.emTransicaoVideo || estado.avancoPendente || estado.briefingPendenteCena) return;
  estado.timerCutucarResposta = setTimeout(() => {
    estado.timerCutucarResposta = null;
    if (!running || !ready) return;
    if (estado.emTransicaoVideo || estado.avancoPendente || estado.briefingPendenteCena) return;
    if (sources.length === 0 && estado.noelEstado === "ouvindo" && estado.criancaFalouRecentemente) {
      estado.criancaFalouRecentemente = false;
      const faixa = obterDiretrizFaixaEtaria();
      const reforco = estado.cena === "cena3"
        ? `Fale SEMPRE em português do Brasil. ${faixa.diretriz} [CENA VISÍVEL AGORA: cena3] Reaja ao que a criança disse e pergunte claramente: "Podemos ir lá ver?".`
        : estado.cena === "cena8"
          ? `Fale SEMPRE em português do Brasil. ${faixa.diretriz} [CENA VISÍVEL AGORA: cena8] Reaja ao que a criança disse e pergunte claramente: "Podemos levar essa estrela para a oficina dos duendes?".`
          : estado.cena === "cena4"
            ? `Fale SEMPRE em português do Brasil. ${faixa.diretriz} [CENA VISÍVEL AGORA: cena4] Estamos na Cena 4 com os dois caminhos na tela (A = animaizinhos, B = cabana). Pergunte qual caminho a criança escolhe sem repetir o que já disse.`
            : estado.cena === "cena9"
              ? `Fale SEMPRE em português do Brasil. ${faixa.diretriz} [CENA VISÍVEL AGORA: cena9] Estamos na Cena 9 na oficina com os duendes. Reaja ao que a criança disse e pergunte sobre o Natal dela e qual presente especial gostaria de ganhar.`
              : `Fale SEMPRE em português do Brasil. ${faixa.diretriz} [CENA VISÍVEL AGORA: ${estado.cena}] Reaja de forma natural ao que a criança disse na ${estado.cena} sem repetir frases anteriores.`;
      enviaContextoAoModelo(reforco);
    }
  }, 3600);
}

// --- Trilhas de cena (`audio/*.MP3`) com volume constante (sem ducking automático) ---
let trilhaAudio = null, trilhaAtualSrc = "";

function volumeConstanteTrilha() {
  return estado.somAtivo ? 1 : 0;
}

function aplicarVolumeTrilha() {
  if (!trilhaAudio) return;
  trilhaAudio.volume = volumeConstanteTrilha();
}

function atualizarVolumePorFalaNoel() {
  aplicarVolumeTrilha();
}

function tocarTrilhaDaCena(caminhoTrilha) {
  if (!caminhoTrilha || !estado.somAtivo || estado.tela !== "aventura") {
    if (trilhaAudio) trilhaAudio.pause();
    return;
  }

  if (!trilhaAudio) {
    trilhaAudio = new Audio();
    trilhaAudio.loop = true;
    trilhaAudio.preload = "auto";
    trilhaAudio.addEventListener("error", () => {
      trilhaAtualSrc = "";
    });
    trilhaAudio.addEventListener("ended", () => {
      const cfgAtual = CENAS[estado.cena];
      if (cfgAtual && cfgAtual.trilha && cfgAtual.trilha === trilhaAtualSrc && estado.somAtivo && estado.tela === "aventura") {
        trilhaAudio.currentTime = 0;
        trilhaAudio.play().catch(() => {});
      }
    });
  }

  aplicarVolumeTrilha();

  if (trilhaAtualSrc !== caminhoTrilha) {
    trilhaAtualSrc = caminhoTrilha;
    trilhaAudio.src = caminhoTrilha;
    trilhaAudio.load();
  }

  if (trilhaAudio.paused) {
    trilhaAudio.play().catch(() => {});
  }
}

function alternarSom() {
  estado.somAtivo = !estado.somAtivo;
  const btn = $("btn-toggle-som");
  const icone = $("icone-som");
  if (btn) {
    btn.classList.toggle("ativo", estado.somAtivo);
    btn.classList.toggle("mudo", !estado.somAtivo);
    btn.setAttribute("aria-pressed", String(estado.somAtivo));
  }
  if (icone) icone.textContent = estado.somAtivo ? "♪" : "✕";

  if (estado.somAtivo) {
    const trilhaCena = (CENAS[estado.cena] && CENAS[estado.cena].trilha) || "";
    tocarTrilhaDaCena(trilhaCena);
  } else if (trilhaAudio) {
    trilhaAudio.pause();
  }
}

function dispararReacaoVisual(clientX, clientY, celebracao = false) {
  const el = $("reacao-toque");
  if (!el) return;
  const rect = $("cenario-container")?.getBoundingClientRect();
  if (rect && typeof clientX === "number" && typeof clientY === "number") {
    const px = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    const py = Math.max(5, Math.min(95, ((clientY - rect.top) / rect.height) * 100));
    el.style.setProperty("--toque-x", `${px.toFixed(1)}%`);
    el.style.setProperty("--toque-y", `${py.toFixed(1)}%`);
  } else {
    el.style.setProperty("--toque-x", "50%");
    el.style.setProperty("--toque-y", "45%");
  }

  el.classList.remove("pulso");
  void el.offsetWidth;
  el.classList.add("pulso");

  if (celebracao) {
    const midiaAtiva = !$("cenario-video").hidden ? $("cenario-video") : $("cenario-img");
    midiaAtiva.classList.add("comemoracao");
    setTimeout(() => midiaAtiva.classList.remove("comemoracao"), 1400);
  }

  setTimeout(() => el.classList.remove("pulso"), 550);
}

function noelEstaFalandoAgora() {
  if (estado.noelEstado === "falando" || sources.length > 0) return true;
  if (playCtx && nextTime > playCtx.currentTime + 0.02) return true;
  return false;
}

function despacharBriefingCenaVisivelSePronto(idCena, instrucaoExtra = "") {
  if (!idCena || estado.cena !== idCena || estado.emTransicaoVideo) return false;
  if (noelEstaFalandoAgora()) {
    estado.briefingPendenteCena = idCena;
    if (!estado.timerBriefingPosFala) {
      const esperaMs = playCtx
        ? Math.max(250, (nextTime - playCtx.currentTime) * 1000 + 80)
        : 400;
      estado.timerBriefingPosFala = setTimeout(() => {
        estado.timerBriefingPosFala = null;
        if (estado.briefingPendenteCena === idCena) {
          despacharBriefingCenaVisivelSePronto(idCena);
        }
      }, esperaMs);
    }
    return false;
  }

  estado.briefingPendenteCena = "";
  if (estado.timerBriefingPosFala) {
    clearTimeout(estado.timerBriefingPosFala);
    estado.timerBriefingPosFala = null;
  }

  if (!running || !ready || estado.tela !== "aventura") return false;

  const faixa = obterDiretrizFaixaEtaria();
  const baseBriefing = BRIEFING_CENA[idCena] || instrucaoExtra;
  if (!baseBriefing) return false;

  const textoFinal = `Fale SEMPRE em português do Brasil (pt-BR). [CENA VISÍVEL AGORA: ${idCena}] ${faixa.diretriz} ${baseBriefing}`;
  estado.aguardandoPrimeiraFalaCena = idCena;
  enviaContextoAoModelo(textoFinal);
  rastro("briefing_enviado", { cena: idCena });
  return true;
}

function setEstadoNoel(novo) {
  const anterior = estado.noelEstado;
  estado.noelEstado = novo;

  if (novo === "falando") {
    estado.cenaControleState = "narrando";
    if (estado.aguardandoPrimeiraFalaCena && estado.aguardandoPrimeiraFalaCena === estado.cena && !estado.emTransicaoVideo) {
      const cenaFalada = estado.aguardandoPrimeiraFalaCena;
      estado.aguardandoPrimeiraFalaCena = "";
      rastro("primeira_fala_cena", { cena: cenaFalada });
    }
    if (CENAS_COM_GATILHO.has(estado.cena)) {
      estado.ganchoCenaApresentado = true;
    }
    if (estado.cena === "cena11") {
      estado.falaCena11Iniciada = true;
    }
    estado.criancaFalouRecentemente = false;
    limparTimerCutucarResposta();
  } else if (anterior === "falando" && novo === "ouvindo") {
    if (CENAS_COM_GATILHO.has(estado.cena) && !estado.cenaLiberadaDesdeEm) {
      estado.cenaLiberadaDesdeEm = Date.now();
    }
    estado.cenaControleState = estado.interacaoRecebidaNaCena
      ? "pronto_para_avancar"
      : "aguardando_interacao";

    if (estado.briefingPendenteCena && estado.briefingPendenteCena === estado.cena && !estado.emTransicaoVideo) {
      despacharBriefingCenaVisivelSePronto(estado.cena);
    }

    if (estado.avancoPendente) {
      agendarExecucaoAvancoPendente();
    }
  }

  atualizarVolumePorFalaNoel(novo === "falando");
  const el = $("noel-avatar");
  if (!el) return;
  el.classList.remove("estado-falando", "estado-ouvindo", "estado-aguardando");
  el.classList.add(`estado-${novo}`);
  if (estado.carregandoCena1 && (novo === "falando" || novo === "ouvindo")) {
    setLoadingCena1(false);
  }
}

function setLoadingCena1(ativo) {
  estado.carregandoCena1 = Boolean(ativo);
  const el = $("loading-natalino");
  if (el) el.hidden = !ativo;
}

function mostrarTela(nomeTela) {
  estado.tela = nomeTela;
  document.body.dataset.estado = nomeTela;
  $("tela-inicio").hidden = nomeTela !== "inicio";
  $("tela-aventura").hidden = nomeTela !== "aventura";
  $("tela-final-cvi").hidden = nomeTela !== "final-cvi";
  if (nomeTela === "aventura") {
    const trilhaCena = (CENAS[estado.cena] && CENAS[estado.cena].trilha) || "";
    tocarTrilhaDaCena(trilhaCena);
  } else if (trilhaAudio) {
    trilhaAudio.pause();
  }
}

function limparDestaqueRotas() {
  const a = $("btn-rota-a");
  const b = $("btn-rota-b");
  if (a) a.classList.remove("destacado", "atenuado");
  if (b) b.classList.remove("destacado", "atenuado");
}

function destacarRotaVisual(rota) {
  const r = String(rota || "").toUpperCase();
  const a = $("btn-rota-a");
  const b = $("btn-rota-b");
  if (!a || !b) return;
  if (r === "A") {
    a.classList.add("destacado");
    a.classList.remove("atenuado");
    b.classList.add("atenuado");
    b.classList.remove("destacado");
  } else if (r === "B") {
    b.classList.add("destacado");
    b.classList.remove("atenuado");
    a.classList.add("atenuado");
    a.classList.remove("destacado");
  } else {
    limparDestaqueRotas();
  }
}

function exibirMidiaConfig(cfg, loopVideo = true) {
  const imgEl = $("cenario-img");
  const vidEl = $("cenario-video");
  const temVideo = Boolean(cfg && cfg.video);

  if (temVideo) {
    imgEl.hidden = true;
    vidEl.hidden = false;
    vidEl.loop = loopVideo;
    if (vidEl.getAttribute("src") !== cfg.video) {
      vidEl.src = cfg.video;
      vidEl.load();
    }
    vidEl.play().catch(() => {});
  } else {
    vidEl.pause();
    vidEl.hidden = true;
    imgEl.hidden = false;
    if (cfg && cfg.img && imgEl.getAttribute("src") !== cfg.img) {
      imgEl.src = cfg.img;
    }
  }
}

// --- Overlay dinâmico da Cena 12 ("Obrigado pela ajuda, [nome]!") ---
function obterOuCriarOverlayCena12() {
  let overlay = $("overlay-cena12");
  if (overlay) return overlay;

  const container = $("cenario-container");
  if (!container) return null;

  overlay = document.createElement("div");
  overlay.id = "overlay-cena12";
  overlay.className = "overlay-cena12";
  overlay.hidden = true;

  overlay.innerHTML = `
    <svg class="cena12-palco-svg" viewBox="-160 -70 320 90" aria-hidden="true">
      <path class="cena12-trilha-svg" d="M -130 -18 Q -65 -46 0 -28 T 125 -14" />
      <g class="cena12-estrela-guia">
        <polygon points="0,-16 4.7,-5.2 16,-4.8 7.2,2.2 10.2,13.2 0,6.8 -10.2,13.2 -7.2,2.2 -16,-4.8 -4.7,-5.2" fill="#ffe08a" stroke="#f5b942" stroke-width="1.2" />
        <g class="cena12-olho" fill="#0b1938">
          <circle cx="-3.5" cy="-1.5" r="1.4" />
          <circle cx="3.5" cy="-1.5" r="1.4" />
        </g>
      </g>
    </svg>
    <div class="cena12-texto-wrap">
      <div id="texto-cena12-animado" class="cena12-frase"></div>
    </div>
  `;

  container.appendChild(overlay);
  return overlay;
}

function esconderOverlayCena12() {
  const overlay = $("overlay-cena12");
  if (overlay) {
    overlay.hidden = true;
    overlay.classList.remove("despedindo");
  }
}

function iniciarAnimacaoCena12() {
  const overlay = obterOuCriarOverlayCena12();
  const fraseEl = $("texto-cena12-animado");
  if (!overlay || !fraseEl) return;

  const nomeLimpo = (estado.nomeCrianca || "").trim();
  const mensagem = nomeLimpo ? `Obrigado pela ajuda, ${nomeLimpo}!` : "Obrigado pela ajuda!";

  overlay.hidden = false;
  overlay.classList.remove("despedindo");
  fraseEl.classList.remove("sumindo");
  fraseEl.innerHTML = "";

  const duracaoEscritaMs = 3800;
  const caracteres = Array.from(mensagem);
  const passoMs = Math.max(45, Math.floor(duracaoEscritaMs / Math.max(1, caracteres.length)));

  caracteres.forEach((char, idx) => {
    const span = document.createElement("span");
    span.className = "cena12-letra";
    span.style.animationDelay = `${idx * passoMs}ms`;
    span.textContent = char === " " ? "\u00A0" : char;
    fraseEl.appendChild(span);
  });

  estado.timerAnimacaoCena12 = setTimeout(() => {
    fraseEl.classList.add("sumindo");
    overlay.classList.add("despedindo");
  }, 4200);
}

// Tempo restante até completar o piso de 7s de cena visível na tela (após transição concluída)
function tempoRestanteMinimoCenaAtualMs() {
  if (!estado.cenaVisivelDesdeEm || estado.cenaVisivelAtiva !== estado.cena) {
    return 0;
  }
  const decorrido = Date.now() - estado.cenaVisivelDesdeEm;
  return Math.max(0, TEMPO_MINIMO_CENA_VISIVEL_MS - decorrido);
}

// Gatilho de pergunta real nas cenas configuradas (Cena 3 e Cena 8), com timeout de segurança
function tempoRestanteGatilhoCenaAtualMs() {
  if (!CENAS_COM_GATILHO.has(estado.cena)) return 0;
  if (estado.interacaoRecebidaNaCena && estado.ganchoCenaApresentado) return 0;
  if (!estado.cenaLiberadaDesdeEm) {
    return 800;
  }
  const decorrido = Date.now() - estado.cenaLiberadaDesdeEm;
  return Math.max(0, JANELA_GATILHO_PERGUNTA_MS - decorrido);
}

function agendarExecucaoAvancoPendente() {
  if (!estado.avancoPendente) return;
  if (estado.timerPermanenciaCena) {
    clearTimeout(estado.timerPermanenciaCena);
    estado.timerPermanenciaCena = null;
  }

  const restanteMinimoMs = tempoRestanteMinimoCenaAtualMs();
  const restanteGatilhoMs = tempoRestanteGatilhoCenaAtualMs();
  const falaRestanteMs = noelEstaFalandoAgora() && playCtx
    ? Math.max(250, (nextTime - playCtx.currentTime) * 1000)
    : (noelEstaFalandoAgora() ? 500 : 0);

  const esperaMs = Math.max(restanteMinimoMs, restanteGatilhoMs, falaRestanteMs);
  if (esperaMs <= 0) {
    const pendente = estado.avancoPendente;
    estado.avancoPendente = null;
    estado.cenaControleState = "pronto_para_avancar";
    executarTrocaCenaImediata(pendente.idCena, pendente.transicaoChave, pendente.aoConcluirEntrada);
    return;
  }

  estado.timerPermanenciaCena = setTimeout(() => {
    estado.timerPermanenciaCena = null;
    if (!estado.avancoPendente) return;
    if (noelEstaFalandoAgora()) {
      agendarExecucaoAvancoPendente();
      return;
    }
    const pendente = estado.avancoPendente;
    estado.avancoPendente = null;
    estado.cenaControleState = "pronto_para_avancar";
    executarTrocaCenaImediata(pendente.idCena, pendente.transicaoChave, pendente.aoConcluirEntrada);
  }, esperaMs);
}

function executarTrocaCenaImediata(idCena, transicaoChave = "", aoConcluirEntrada = null) {
  const cfg = CENAS[idCena];
  if (!cfg) return "cena_invalida";

  estado.tokenTroca += 1;
  const tokenAtual = estado.tokenTroca;

  limparMidiaVideoTransicao();
  if (estado.timerTransicao) {
    clearTimeout(estado.timerTransicao);
    estado.timerTransicao = null;
  }

  const cenaAnteriorVisivel = estado.cena;
  estado.cenaDestino = idCena;
  estado.emTransicaoVideo = false;
  estado.cenaControleState = "narrando";
  estado.interacaoRecebidaNaCena = false;
  estado.ganchoCenaApresentado = false;
  estado.cenaLiberadaDesdeEm = 0;

  const imgEl = $("cenario-img");
  const vidEl = $("cenario-video");
  const transEl = $("transicao-cena");
  const chave = transicaoChave || `${cenaAnteriorVisivel}->${idCena}`;
  const transCfg = TRANSICOES[chave];
  const trilhaDestino = (transCfg && transCfg.trilha) || cfg.trilha || "";
  tocarTrilhaDaCena(trilhaDestino);

  estado.ultimaTransicaoInfo = `chave=${chave} | achou=${Boolean(transCfg)} | vid=${(transCfg && transCfg.video) || "-"} | img=${(transCfg && transCfg.img) || "-"}`;

  if (transEl) transEl.classList.add("ativa");
  imgEl.classList.add("transicionando");
  vidEl.classList.add("transicionando");

  const concluirCena = () => {
    if (tokenAtual !== estado.tokenTroca) return;
    limparMidiaVideoTransicao();
    estado.cena = idCena;
    estado.cenaDestino = idCena;
    estado.emTransicaoVideo = false;
    estado.cenaVisivelAtiva = idCena;
    estado.cenaVisivelDesdeEm = Date.now();
    estado.interacaoRecebidaNaCena = false;
    estado.ganchoCenaApresentado = false;
    estado.cenaLiberadaDesdeEm = 0;

    tocarTrilhaDaCena(cfg.trilha || "");
    exibirMidiaConfig(cfg, true);
    $("efeito-luz").classList.toggle("intenso", Boolean(cfg.brilhoIntenso));
    $("overlay-escolha").hidden = !cfg.escolhaRota;
    if (cfg.escolhaRota) limparDestaqueRotas();
    $("overlay-estrela").hidden = !cfg.interacaoEstrela || estado.estrelaRecuperada;
    $("overlay-repetir").hidden = !cfg.escolhaRepetir;

    if (cfg.mensagemFinalEstrela) {
      iniciarAnimacaoCena12();
    } else {
      esconderOverlayCena12();
    }

    requestAnimationFrame(() => {
      if (tokenAtual !== estado.tokenTroca) return;
      imgEl.classList.remove("transicionando");
      vidEl.classList.remove("transicionando");
      if (transEl) {
        setTimeout(() => {
          if (tokenAtual === estado.tokenTroca) transEl.classList.remove("ativa");
        }, 380);
      }
    });

    rastro("concluir_cena", { cena: idCena, transicao: chave });

    if (typeof aoConcluirEntrada === "function") {
      aoConcluirEntrada();
    } else if (idCena !== "cena1" && idCena !== "cena11" && idCena !== "cena12") {
      despacharBriefingCenaVisivelSePronto(idCena);
    }
  };

  rastro("inicio_transicao", { de: cenaAnteriorVisivel, para: idCena, transicao: chave, temTransicao: Boolean(transCfg) });

  estado.timerTransicao = setTimeout(() => {
    if (tokenAtual !== estado.tokenTroca) return;
    estado.timerTransicao = null;
    if (transCfg && (transCfg.video || transCfg.img)) {
      estado.emTransicaoVideo = true;
      if (transCfg.video) {
        imgEl.hidden = true;
        vidEl.hidden = false;
        vidEl.loop = false;
        vidEl.src = transCfg.video;
        vidEl.load();
        vidEl.classList.remove("transicionando");

        const encerrarTransicao = () => {
          if (tokenAtual !== estado.tokenTroca) return;
          limparMidiaVideoTransicao();
          concluirCena();
        };

        estado.onendedVideo = encerrarTransicao;
        vidEl.onended = encerrarTransicao;
        estado.timerLimiteVideo = setTimeout(encerrarTransicao, DURACAO_PADRAO_VIDEO_MS + 600);
        vidEl.play().catch(() => {
          if (tokenAtual === estado.tokenTroca) {
            estado.timerLimiteVideo = setTimeout(encerrarTransicao, DURACAO_PADRAO_VIDEO_MS);
          }
        });
      } else {
        vidEl.pause();
        vidEl.hidden = true;
        imgEl.hidden = false;
        imgEl.src = transCfg.img;
        imgEl.classList.remove("transicionando");
        estado.ultimaTransicaoInfo += " [EXIBINDO IMG TRANSICAO 1.8s]";
        estado.timerTransicao = setTimeout(() => {
          if (tokenAtual === estado.tokenTroca) concluirCena();
        }, 1800);
      }
    } else {
      concluirCena();
    }
  }, 200);

  return `ok. Transição iniciada para ${idCena}; aguarde [CENA VISÍVEL AGORA: ${idCena}].`;
}

function aplicarCena(idCena, forcar = false, transicaoChave = "", aoConcluirEntrada = null) {
  const cfg = CENAS[idCena];
  if (!cfg) return "cena_invalida";

  if (forcar) {
    limparAvancoPendente();
    return executarTrocaCenaImediata(idCena, transicaoChave, aoConcluirEntrada);
  }

  if (estado.cena !== idCena) {
    const idxAtual = ORDEM_CENAS.indexOf(estado.cena);
    const idxDestino = ORDEM_CENAS.indexOf(idCena);
    if (idxAtual >= 0 && idxDestino >= 0 && idxDestino < idxAtual) {
      return `bloqueado_retrocesso_atual_${estado.cena}`;
    }

    estado.cenaDestino = idCena;
    estado.avancoPendente = { idCena, transicaoChave, aoConcluirEntrada };
    const restanteMs = tempoRestanteMinimoCenaAtualMs();
    const restanteGatilhoMs = tempoRestanteGatilhoCenaAtualMs();
    if (restanteMs > 0 || restanteGatilhoMs > 0 || noelEstaFalandoAgora()) {
      agendarExecucaoAvancoPendente();
      return `aguardando_conclusao_e_minimo_na_${estado.cena}_para_${idCena}`;
    }
  }

  limparAvancoPendente();
  return executarTrocaCenaImediata(idCena, transicaoChave, aoConcluirEntrada);
}

function resolverProximoPassoSeguro(cenaPedida) {
  if (estado.cena === "cena4") {
    return { permitido: false, motivo: "aguarde_escolha_rota_A_ou_B" };
  }
  const esperado = PROXIMA_CENA_VALIDA[estado.cena];
  if (!esperado) {
    return { permitido: false, motivo: "sem_proxima_cena_linear" };
  }
  if (cenaPedida && cenaPedida === esperado) {
    return { permitido: true, destino: esperado };
  }
  const idxAtual = ORDEM_CENAS.indexOf(estado.cena);
  const idxPedido = ORDEM_CENAS.indexOf(cenaPedida);
  if (idxPedido > idxAtual) {
    return { permitido: true, destino: esperado, corrigidoDe: cenaPedida };
  }
  return { permitido: true, destino: esperado };
}

function escolherCaminho(rota) {
  const r = String(rota || "").toUpperCase();
  if (r !== "A" && r !== "B") return "rota_invalida";
  if (estado.cena !== "cena4") {
    return `aguarde_cena4_visivel_atual_${estado.cena}`;
  }

  $("overlay-escolha").hidden = true;
  limparDestaqueRotas();

  estado.rotaAtual = r;
  dispararReacaoVisual(null, null, true);
  rastro("interest_selected", { categoria: r === "A" ? "rota-a" : "rota-b", origem: "crianca" });
  const proxima = r === "A" ? "cena5a" : "cena5b";

  setTimeout(() => {
    aplicarCena(proxima, true, `cena4->${proxima}`);
  }, 220);

  return `ok. Caminho ${r} selecionado; transição iniciada para ${proxima}.`;
}

function recuperarEstrela() {
  if (estado.estrelaRecuperada) return;
  estado.estrelaRecuperada = true;
  $("overlay-estrela").hidden = true;
  dispararReacaoVisual(null, null, true);
  aplicarCena("cena8", true);
}

function voltarParaCena1MantendoMemoria() {
  limparTimersEncerramento();
  estado.encerramentoEmAndamento = false;
  estado.falaCena11Iniciada = false;
  esconderOverlayCena12();
  estado.rotaAtual = null;
  estado.estrelaRecuperada = false;
  estado.execucao += 1;
  $("overlay-escolha").hidden = true;
  $("overlay-estrela").hidden = true;
  $("overlay-repetir").hidden = true;
  limparDestaqueRotas();
  setLoadingCena1(true);
  aplicarCena("cena1", true, "", () => {
    const faixa = obterDiretrizFaixaEtaria();
    estado.aguardandoPrimeiraFalaCena = "cena1";
    enviaContextoAoModelo(
      `Fale SEMPRE em português do Brasil. [CENA VISÍVEL AGORA: cena1] ${faixa.diretriz} A criança voltou à Cena 1 na repetição número ${estado.execucao}. VOCÊ JÁ CONHECE ${estado.nomeCrianca} e já viveu aventuras com ela nesta sessão! NÃO repita apresentações formais nem faça as mesmas perguntas iniciais já feitas. Siga a ordem exata: Cena 1 -> Cena 2 -> Cena 3 -> Cena 4.`
    );
    rastro("briefing_enviado", { cena: "cena1", repeticao: estado.execucao });
  });
}

function aguardarConclusaoFalaCena11(callback) {
  let concluido = false;
  let timerChecagem = null;
  let timerSegurancaTotal = null;
  const inicioEspera = Date.now();

  const finalizar = () => {
    if (concluido) return;
    concluido = true;
    if (timerChecagem) clearInterval(timerChecagem);
    if (timerSegurancaTotal) clearTimeout(timerSegurancaTotal);
    callback();
  };

  timerChecagem = setInterval(() => {
    const decorrido = Date.now() - inicioEspera;
    const falando = noelEstaFalandoAgora();

    if (!estado.falaCena11Iniciada && !falando && decorrido < 4500) {
      return;
    }

    if (!falando) {
      finalizar();
    }
  }, 180);

  timerSegurancaTotal = setTimeout(finalizar, 14000);
}

function irParaTelaFinalCvi() {
  limparTimersEncerramento();
  estado.encerramentoEmAndamento = false;
  estado.falaCena11Iniciada = false;
  esconderOverlayCena12();
  rastro("conversation_completed");
  encerrarVoz("usuario");
  const link = $("link-whatsapp-cvi");
  const url = link.dataset.urlOficial || WHATSAPP_URL_OFICIAL;
  if (url) {
    link.href = url;
    link.removeAttribute("aria-disabled");
  } else {
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
  }
  mostrarTela("final-cvi");
}

function iniciarCena12AposCena11() {
  encerrarVoz("usuario");
  mostrarTela("aventura");

  aplicarCena("cena12", true, "", () => {
    estado.timerFimCena12 = setTimeout(() => {
      irParaTelaFinalCvi();
    }, DURACAO_CENA12_MS);
  });
}

function executarEncerramentoCena11e12() {
  if (estado.encerramentoEmAndamento) return;
  estado.encerramentoEmAndamento = true;
  estado.falaCena11Iniciada = false;
  $("overlay-repetir").hidden = true;

  const nomeLimpo = (estado.nomeCrianca || "").trim();
  const falaDespedida = nomeLimpo
    ? `Feliz Natal, ${nomeLimpo}! Ho, ho, ho!`
    : "Feliz Natal! Ho, ho, ho!";

  aplicarCena("cena11", true, "", () => {
    if (ws && ws.readyState === WebSocket.OPEN && ready) {
      const faixa = obterDiretrizFaixaEtaria();
      estado.aguardandoPrimeiraFalaCena = "cena11";
      enviaContextoAoModelo(
        `Fale SEMPRE em português do Brasil. [CENA VISÍVEL AGORA: cena11] ${faixa.diretriz} Agora estamos na Cena 11 (despedida no trenó). Fale exatamente e sem cortes: "${falaDespedida}"`
      );
      rastro("briefing_enviado", { cena: "cena11" });
    }

    aguardarConclusaoFalaCena11(() => {
      estado.timerEncerramentoCena11 = setTimeout(() => {
        iniciarCena12AposCena11();
      }, ESPERA_APOS_FALA_CENA11_MS);
    });
  });
}

function reiniciarAventura() {
  limparTimersEncerramento();
  estado.encerramentoEmAndamento = false;
  voltarParaCena1MantendoMemoria();
}

function encerrarParaCvi() {
  executarEncerramentoCena11e12();
}

let ws = null, micStream = null, micCtx = null, playCtx = null, workletNode = null;
let nextTime = 0, sources = [], ready = false, running = false;
let queue = Promise.resolve();
let analisador = null, dadosAnalise = null, animando = false, suave = 0;

const SILENCIO = new ArrayBuffer(1280);
const WORKLET_CODE = `
class Cap extends AudioWorkletProcessor {
  constructor() { super(); this.ratio = sampleRate / 16000; this.pos = 0; this.buf = []; }
  process(inputs) {
    const ch = inputs[0][0];
    if (!ch) return true;
    let i = this.pos;
    for (; i < ch.length; i += this.ratio) {
      const idx = Math.floor(i), frac = i - idx;
      const a = ch[idx], b = idx + 1 < ch.length ? ch[idx + 1] : a;
      this.buf.push(a + (b - a) * frac);
    }
    this.pos = i - ch.length;
    while (this.buf.length >= 640) {
      const s = this.buf.splice(0, 640);
      const out = new Int16Array(640);
      for (let k = 0; k < 640; k++) out[k] = Math.max(-1, Math.min(1, s[k])) * 0x7fff;
      this.port.postMessage(out.buffer, [out.buffer]);
    }
    return true;
  }
}
registerProcessor("cap", Cap);
`;

function toB64(buf) {
  const u = new Uint8Array(buf);
  let s = "";
  for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]);
  return btoa(s);
}

function saidaAnalisador() {
  if (!analisador || analisador.context !== playCtx) {
    analisador = playCtx.createAnalyser();
    analisador.fftSize = 512;
    analisador.connect(playCtx.destination);
    dadosAnalise = new Uint8Array(analisador.fftSize);
  }
  if (!animando) {
    animando = true;
    requestAnimationFrame(animaEsfera);
  }
  return analisador;
}

function animaEsfera() {
  if (!running && !sources.length) {
    animando = false;
    document.documentElement.style.setProperty("--voice-scale", "1");
    return;
  }
  if (sources.length && analisador) {
    analisador.getByteTimeDomainData(dadosAnalise);
    let soma = 0;
    for (let i = 0; i < dadosAnalise.length; i++) {
      const v = (dadosAnalise[i] - 128) / 128;
      soma += v * v;
    }
    suave += (Math.min(1, Math.sqrt(soma / dadosAnalise.length) * 5) - suave) * 0.25;
    document.documentElement.style.setProperty("--voice-scale", (1 + suave * 0.14).toFixed(3));
    document.querySelectorAll("#noel-avatar .noel-onda i").forEach((b, idx) => {
      const f = [0.4, 0.85, 1, 0.75, 0.45][idx] || 0.6;
      b.style.height = `${4 + suave * 12 * f}px`;
    });
  }
  requestAnimationFrame(animaEsfera);
}

function atualizaOndaMicrofone(buffer) {
  if (sources.length) return;
  const samples = new Int16Array(buffer);
  let soma = 0;
  for (let i = 0; i < samples.length; i++) {
    const v = samples[i] / 32768;
    soma += v * v;
  }
  const nivel = Math.min(1, Math.sqrt(soma / Math.max(1, samples.length)) * 10);
  if (nivel > 0.18 && ready) {
    estado.criancaFalouRecentemente = true;
    registrarInteracaoDaCrianca();
    agendarCutucadaSeNoelFicarMudo();
  }
  document.documentElement.style.setProperty("--voice-scale", (1 + nivel * 0.1).toFixed(3));
  document.querySelectorAll("#noel-avatar .noel-onda i").forEach((b, idx) => {
    const f = [0.4, 0.85, 1, 0.75, 0.45][idx] || 0.6;
    b.style.height = `${4 + nivel * 10 * f}px`;
  });
}

function tocaAudio(b64) {
  if (!playCtx) return;
  setLoadingCena1(false);
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const dv = new DataView(bytes.buffer);
  const n = Math.floor(bytes.length / 2);
  const f32 = new Float32Array(n);
  for (let i = 0; i < n; i++) f32[i] = dv.getInt16(i * 2, true) / 32768;

  const buf = playCtx.createBuffer(1, n, 24000);
  buf.copyToChannel(f32, 0);
  const src = playCtx.createBufferSource();
  src.buffer = buf;
  src.connect(saidaAnalisador());

  const t = Math.max(playCtx.currentTime + 0.02, nextTime);
  src.start(t);
  setEstadoNoel("falando");
  nextTime = t + buf.duration;
  sources.push(src);

  src.onended = () => {
    sources = sources.filter((s) => s !== src);
    if (!sources.length && running) setEstadoNoel("ouvindo");
    if (!noelEstaFalandoAgora() && estado.briefingPendenteCena && estado.briefingPendenteCena === estado.cena && !estado.emTransicaoVideo) {
      despacharBriefingCenaVisivelSePronto(estado.cena);
    }
    if (!noelEstaFalandoAgora() && estado.avancoPendente) {
      agendarExecucaoAvancoPendente();
    }
  };
}

function paraAudio() {
  sources.forEach((s) => { try { s.stop(); } catch {} });
  sources = [];
  nextTime = 0;
}

function enviaContextoAoModelo(texto) {
  if (ws && ws.readyState === WebSocket.OPEN && ready) {
    ws.send(JSON.stringify({ realtimeInput: { text: texto } }));
  }
}

function executaFerramentas(calls) {
  const respostas = [];
  for (const fc of calls) {
    const a = fc.args || {};
    let res = "ok";

    if (fc.name === "destacar_caminho") {
      if (estado.cena === "cena4") {
        destacarRotaVisual(a.rota);
        res = `ok. Caminho ${a.rota} destacado visualmente na tela.`;
      } else {
        res = `aguarde_cena4_visivel_atual_${estado.cena}`;
      }
    } else if (fc.name === "avancar_cena") {
      rastro("avancar_cena", { de: estado.cena, pedido: a.cena });
      rastro("ponte", { de: estado.cena, pedido: a.cena });
      const passo = resolverProximoPassoSeguro(a.cena);
      if (!passo.permitido) {
        res = passo.motivo;
      } else {
        const destino = passo.destino;
        const chaveTrans = `${estado.cena}->${destino}`;
        res = aplicarCena(destino, false, chaveTrans);
        if (passo.corrigidoDe) {
          res += ` (sequencia_protegida_de_${passo.corrigidoDe}_para_${destino})`;
        }
        if (destino === "cena6" || destino === "cena8") {
          dispararReacaoVisual(null, null, true);
        }
        if (destino === "cena9") {
          rastro("stage_reached", { etapa: "oficina" });
        }
      }
    } else if (fc.name === "escolher_caminho") {
      res = escolherCaminho(a.rota);
    } else if (fc.name === "recuperar_estrela") {
      recuperarEstrela();
      res = "ok. Estrela recuperada e transição iniciada para Cena 8.";
    } else if (fc.name === "finalizar_aventura") {
      executarEncerramentoCena11e12();
      res = "ok. Cena 11 iniciada; aguardando conclusão da fala e 3s antes da Cena 12.";
    } else if (fc.name === "voltar_inicio") {
      reiniciarAventura();
      res = "ok. Retorno à Cena 1 com memória mantida (Cenas 11 e 12 ignoradas).";
    }

    respostas.push({
      id: fc.id,
      name: fc.name,
      response: { result: res, scheduling: "SILENT" },
    });
  }
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ toolResponse: { functionResponses: respostas } }));
  }
}

function trataMensagemWs(msg) {
  if (msg.toolCall) {
    executaFerramentas(msg.toolCall.functionCalls || []);
    return;
  }
  if (msg.setupComplete) {
    ready = true;
    setEstadoNoel("ouvindo");
    tocarTrilhaDaCena((CENAS[estado.cena] && CENAS[estado.cena].trilha) || "");
    const faixa = obterDiretrizFaixaEtaria();
    estado.aguardandoPrimeiraFalaCena = "cena1";
    enviaContextoAoModelo(
      `Fale SEMPRE em português do Brasil (pt-BR). [CENA VISÍVEL AGORA: cena1] ${faixa.diretriz} Inicie a Cena 1 agora no estilo rádio-novela natalina. O nome da criança é ${estado.nomeCrianca} e a faixa etária selecionada é ${faixa.rotulo}. Cumprimente com emoção e carinho, conte que a Estrela de Natal sumiu e faça uma pergunta simples para ela responder antes de avançar para a Cena 2.`
    );
    rastro("briefing_enviado", { cena: "cena1" });
    return;
  }
  const sc = msg.serverContent;
  if (sc) {
    const parts = sc.modelTurn && sc.modelTurn.parts;
    if (parts) {
      for (const p of parts) {
        if (p.inlineData && p.inlineData.data) tocaAudio(p.inlineData.data);
      }
    }
    if (sc.interrupted && estado.cena !== "cena11") {
      paraAudio();
      if (running) setEstadoNoel("ouvindo");
    }
  }
}

async function iniciarVoz() {
  $("fallback-audio").hidden = true;
  setEstadoNoel("aguardando");

  const r = await fetch("/api/natal-token", { method: "POST" });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.token) throw new Error("token_indisponivel");

  micStream = await navigator.mediaDevices.getUserMedia({
    audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: false },
  });

  playCtx = new AudioContext({ sampleRate: 24000, latencyHint: "playback" });
  await playCtx.resume();
  micCtx = new AudioContext();

  const url = URL.createObjectURL(new Blob([WORKLET_CODE], { type: "application/javascript" }));
  await micCtx.audioWorklet.addModule(url);
  workletNode = new AudioWorkletNode(micCtx, "cap");
  micCtx.createMediaStreamSource(micStream).connect(workletNode);

  workletNode.port.onmessage = (e) => {
    atualizaOndaMicrofone(e.data);
    if (ws && ws.readyState === WebSocket.OPEN && ready) {
      const mudo = sources.length > 0 || estado.cena === "cena11";
      ws.send(JSON.stringify({
        realtimeInput: { audio: { data: toB64(mudo ? SILENCIO : e.data), mimeType: "audio/pcm;rate=16000" } },
      }));
    }
  };

  ws = new WebSocket(`${WS_BASE}?access_token=${encodeURIComponent(d.token)}`);
  ws.onopen = () => {
    ws.send(JSON.stringify({ setup: { model: d.model || MODEL } }));
  };
  ws.onmessage = (ev) => {
    queue = queue.then(async () => {
      const txt = typeof ev.data === "string" ? ev.data : await ev.data.text();
      trataMensagemWs(JSON.parse(txt));
    }).catch(() => {});
  };
  ws.onclose = () => {
    setLoadingCena1(false);
    if (running) {
      running = false;
      ready = false;
      if (trilhaAudio) trilhaAudio.pause();
      setEstadoNoel("aguardando");
      $("fallback-audio").hidden = false;
      rastro("conversation_ended", { motivo: "queda" });
    }
  };

  running = true;
}

function encerrarVoz(motivo = "usuario") {
  limparTimerCutucarResposta();
  limparAvancoPendente();
  setLoadingCena1(false);
  if (running) rastro("conversation_ended", { motivo });
  running = false;
  ready = false;
  try { if (ws) ws.close(); } catch {}
  try { if (workletNode) workletNode.disconnect(); } catch {}
  if (micStream) micStream.getTracks().forEach((t) => t.stop());
  try { if (micCtx) micCtx.close(); } catch {}
  paraAudio();
  try { if (playCtx) playCtx.close(); } catch {}
  ws = micStream = micCtx = playCtx = workletNode = null;
  setEstadoNoel("aguardando");
}

$("cenario-container").addEventListener("pointerdown", (e) => {
  if (estado.tela !== "aventura") return;
  if (e.target.closest("button")) return;
  registrarInteracaoDaCrianca();
  dispararReacaoVisual(e.clientX, e.clientY, false);
});

$("btn-toggle-som").addEventListener("click", () => {
  alternarSom();
});

$("form-inicio").addEventListener("submit", async (e) => {
  e.preventDefault();
  const erroEl = $("erro-inicio");
  erroEl.hidden = true;

  const nomeBruto = $("nome-crianca").value.trim().replace(/\s+/g, " ");
  if (!nomeBruto || nomeBruto.length < 2) {
    erroEl.textContent = "Por favor, informe o primeiro nome da criança para começar.";
    erroEl.hidden = false;
    $("nome-crianca").focus();
    return;
  }
  if (!$("aceite-mic").checked) {
    erroEl.textContent = "Por favor, confirme a autorização do responsável para o uso do microfone.";
    erroEl.hidden = false;
    return;
  }

  const selectFaixa = $("faixa-etaria");
  estado.faixaEtaria = selectFaixa && FAIXAS_ETARIAS[selectFaixa.value] ? selectFaixa.value : "4-6";

  limparTimersEncerramento();
  estado.encerramentoEmAndamento = false;
  estado.falaCena11Iniciada = false;
  esconderOverlayCena12();
  estado.nomeCrianca = nomeBruto.split(" ")[0];
  estado.rotaAtual = null;
  estado.estrelaRecuperada = false;
  estado.execucao = 1;

  const btn = $("btn-comecar");
  btn.disabled = true;

  try {
    aplicarCena("cena1", true);
    setLoadingCena1(true);
    mostrarTela("aventura");
    await iniciarVoz();
  } catch {
    setLoadingCena1(false);
    setEstadoNoel("aguardando");
    $("fallback-audio").hidden = false;
  } finally {
    btn.disabled = false;
  }
});

$("btn-rota-a").addEventListener("click", () => {
  registrarInteracaoDaCrianca();
  escolherCaminho("A");
});
$("btn-rota-b").addEventListener("click", () => {
  registrarInteracaoDaCrianca();
  escolherCaminho("B");
});
$("btn-tocar-estrela").addEventListener("click", () => {
  registrarInteracaoDaCrianca();
  recuperarEstrela();
});
$("btn-reiniciar-aventura").addEventListener("click", reiniciarAventura);
$("btn-encerrar-aventura").addEventListener("click", encerrarParaCvi);

$("btn-reconectar").addEventListener("click", async () => {
  try {
    setLoadingCena1(estado.cena === "cena1");
    await iniciarVoz();
    const faixa = obterDiretrizFaixaEtaria();
    estado.aguardandoPrimeiraFalaCena = estado.cena;
    enviaContextoAoModelo(`Fale SEMPRE em português do Brasil. [CENA VISÍVEL AGORA: ${estado.cena}] ${faixa.diretriz} Reconectado na ${estado.cena}. Continue a conversa sem repetir perguntas iniciais já feitas.`);
    rastro("briefing_enviado", { cena: estado.cena, reconexao: true });
  } catch {
    setLoadingCena1(false);
    $("fallback-audio").hidden = false;
  }
});

$("btn-voltar-inicio").addEventListener("click", () => {
  limparTimersEncerramento();
  estado.encerramentoEmAndamento = false;
  estado.falaCena11Iniciada = false;
  esconderOverlayCena12();
  encerrarVoz("usuario");
  mostrarTela("inicio");
});

$("link-whatsapp-cvi").addEventListener("click", () => {
  rastro("whatsapp_clicked", { origem: "manual" });
});

montarCampoFaixaEtariaNoInicio();
rastro("page_view");

// --- Modo de inspeção visual para desenvolvedor (?dev=1) ---
(function iniciarModoDevPreview() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("dev") !== "1") return;

  const painel = document.createElement("div");
  painel.id = "dev-painel";
  painel.className = "dev-painel";

  const selTela = document.createElement("select");
  [
    ["inicio", "Tela: Início"],
    ["aventura", "Tela: Aventura"],
    ["final-cvi", "Tela: Final CVI"],
  ].forEach(([val, rotulo]) => {
    const opt = document.createElement("option");
    opt.value = val;
    opt.textContent = rotulo;
    selTela.appendChild(opt);
  });

  const selCena = document.createElement("select");
  ORDEM_CENAS.forEach((id) => {
    const opt = document.createElement("option");
    opt.value = id;
    opt.textContent = id;
    selCena.appendChild(opt);
  });

  const selTrans = document.createElement("select");
  [
    ["", "Transição: Nenhuma"],
    ...Object.keys(TRANSICOES).map((k) => [k, `Trans: ${k}`]),
  ].forEach(([val, rotulo]) => {
    const opt = document.createElement("option");
    opt.value = val;
    opt.textContent = rotulo;
    selTrans.appendChild(opt);
  });

  const btnIr = document.createElement("button");
  btnIr.type = "button";
  btnIr.className = "acao";
  btnIr.textContent = "Mostrar";

  const btnLimparOverlays = document.createElement("button");
  btnLimparOverlays.type = "button";
  btnLimparOverlays.textContent = "Limpar overlays";

  const statusEl = document.createElement("div");
  statusEl.className = "dev-status";
  statusEl.textContent = "DEV MODE ativo — sem microfone/WebSocket";

  const atualizarStatusMidia = () => {
    const cfg = CENAS[estado.cena] || {};
    const vid = $("cenario-video");
    const img = $("cenario-img");
    const infoMidia = cfg.video
      ? `VID=${cfg.video} (ready=${vid ? vid.readyState : "?"})`
      : `IMG=${cfg.img || "?"} (ok=${img ? img.complete && img.naturalWidth > 0 : "?"})`;
    statusEl.textContent = `${estado.tela} | vis=${estado.cena} dst=${estado.cenaDestino} | ${estado.cenaControleState} | ${estado.faixaEtaria} | ${infoMidia} || ${estado.ultimaTransicaoInfo}`;
  };

  btnIr.addEventListener("click", () => {
    limparTimersEncerramento();
    estado.encerramentoEmAndamento = false;
    if (!estado.nomeCrianca) estado.nomeCrianca = "Teste";
    estado.emTransicaoVideo = false;
    mostrarTela(selTela.value);
    if (selTela.value === "aventura") {
      const destino = selCena.value;
      const trans = selTrans.value;
      aplicarCena(destino, true, trans);
      setTimeout(atualizarStatusMidia, 350);
      setTimeout(atualizarStatusMidia, 1400);
    } else {
      esconderOverlayCena12();
      atualizarStatusMidia();
    }
  });

  btnLimparOverlays.addEventListener("click", () => {
    $("overlay-escolha").hidden = true;
    $("overlay-estrela").hidden = true;
    $("overlay-repetir").hidden = true;
    esconderOverlayCena12();
    atualizarStatusMidia();
  });

  $("cenario-video")?.addEventListener("loadeddata", atualizarStatusMidia);
  $("cenario-video")?.addEventListener("error", () => {
    statusEl.textContent = `ERRO ao carregar vídeo: ${$("cenario-video").getAttribute("src")}`;
  });
  $("cenario-img")?.addEventListener("load", atualizarStatusMidia);
  $("cenario-img")?.addEventListener("error", () => {
    statusEl.textContent = `ERRO ao carregar imagem: ${$("cenario-img").getAttribute("src")}`;
  });

  painel.append(selTela, selCena, selTrans, btnIr, btnLimparOverlays, statusEl);
  document.body.appendChild(painel);
})();
