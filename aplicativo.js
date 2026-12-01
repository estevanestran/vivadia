/* VivaDia — implementação original para prototipação de IHC.
   Todos os nomes, horários e registros são demonstrativos.
   Não existe integração com serviços de saúde ou envio de notificações. */
(() => {
  'use strict';

  const CHAVE = 'vivadia-prototipo-original-v1';
  const HOJE = chaveData(new Date());
  const MEDICAMENTOS = [
    { id: 'remedio-manha', nome: 'Remédio da manhã', dose: '1 comprimido • 50 mg (exemplo)', hora: '08:00', detalhe: 'Depois do café da manhã' },
    { id: 'suplemento', nome: 'Suplemento diário', dose: '1 cápsula (exemplo)', hora: '13:00', detalhe: 'Depois do almoço' },
    { id: 'remedio-noite', nome: 'Remédio da noite', dose: '1 comprimido (exemplo)', hora: '20:00', detalhe: 'Após o jantar' }
  ];
  const REFEICOES = [
    { id: 'cafe', nome: 'Café da manhã', hora: '07:30', detalhe: 'Primeira refeição do dia' },
    { id: 'almoco', nome: 'Almoço', hora: '12:00', detalhe: 'Pausa para a refeição principal' },
    { id: 'lanche', nome: 'Lanche da tarde', hora: '16:00', detalhe: 'Uma pausa no meio da tarde' },
    { id: 'jantar', nome: 'Jantar', hora: '19:00', detalhe: 'Última refeição planejada' }
  ];
  const EXERCICIOS = [
    { id: 'caminhada', nome: 'Caminhada tranquila', minutos: 15, resumo: 'Movimente o corpo no seu ritmo.', passos: ['Escolha um caminho plano e seguro.', 'Caminhe em um ritmo confortável.', 'Faça uma pausa se estiver cansado.'] },
    { id: 'alongamento', nome: 'Alongamento leve', minutos: 10, resumo: 'Movimentos suaves para começar.', passos: ['Sente-se em um lugar firme.', 'Alongue braços e pernas suavemente.', 'Evite movimentos que causem dor.'] },
    { id: 'mobilidade', nome: 'Mobilidade dos braços', minutos: 5, resumo: 'Movimentos simples, sem pressa.', passos: ['Sente-se com as costas apoiadas.', 'Eleve os braços até onde for confortável.', 'Abaixe devagar e respire naturalmente.'] }
  ];
  const CATEGORIAS = [
    { id: 'memoria', nome: 'Jogo da memória', apoio: 'Encontre os pares de figuras.', tipo: 'Memória', icon: 'cards' },
    { id: 'atencao', nome: 'Encontre as estrelas', apoio: 'Preste atenção às figuras.', tipo: 'Atenção', icon: 'eye' },
    { id: 'linguagem', nome: 'Palavras que combinam', apoio: 'Escolha a palavra relacionada.', tipo: 'Linguagem', icon: 'book' },
    { id: 'raciocinio', nome: 'Complete a sequência', apoio: 'Descubra o próximo número.', tipo: 'Raciocínio', icon: 'brain' }
  ];

  const ICONS = {
    trash: '<path d="M3 6h18M8 6V4h8v2M5 6l1 15h12l1-15M10 10v7M14 10v7"/>',
    home: '<path d="m3 11 9-8 9 8v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22v-8h6v8"/>',
    pill: '<path d="M10.5 21a6 6 0 0 1-8.5-8.5l10.5-10.5a6 6 0 0 1 8.5 8.5z"/><path d="m8 6 10 10"/>',
    food: '<path d="M4 2v8a4 4 0 0 0 8 0V2M8 2v20M20 2c-5 4-5 11 0 13v7"/>',
    move: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sport-shoe preview-icon"><path d="m15 10.42 4.8-5.07"/><path d="M19 18h3"/><path d="M9.5 22 21.414 9.415A2 2 0 0 0 21.2 6.4l-5.61-4.208A1 1 0 0 0 14 3v2a2 2 0 0 1-1.394 1.906L8.677 8.053A1 1 0 0 0 8 9c-.155 6.393-2.082 9-4 9a2 2 0 0 0 0 4h14"/></svg>',
    brain: '<path d="M12 5a4 4 0 0 0-7-1 4 4 0 0 0-2 6 4 4 0 0 0 1 7 4 4 0 0 0 7 2M12 5a4 4 0 0 1 7-1 4 4 0 0 1 2 6 4 4 0 0 1-1 7 4 4 0 0 1-7 2M12 5v14"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9 9a3 3 0 0 1 6 1c0 2-3 2-3 5M12 18h.01"/>',
    arrow: '<path d="m9 18 6-6-6-6"/>',
    back: '<path d="m15 18-6-6 6-6M9 12h12"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    water: '<path d="M12 2C9 7 5 10 5 15a7 7 0 0 0 14 0c0-5-4-8-7-13Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7h.01"/>',
    cards: '<rect x="3" y="5" width="13" height="16" rx="2"/><path d="M8 2h11a2 2 0 0 1 2 2v13"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    book: '<path d="M3 4h8a2 2 0 0 1 2 2v14H5a2 2 0 0 0-2 2zM13 6a2 2 0 0 1 2-2h6v18a2 2 0 0 0-2-2h-6"/>',
    repeat: '<path d="M20 7h-12a4 4 0 0 0-4 4M4 7l4 4M4 7l4-4M4 17h12a4 4 0 0 0 4-4M20 17l-4-4M20 17l-4 4"/>',
    lock: '<rect x="5" y="11" width="14" height="11" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    spark: '<path d="m12 2 2 7 7 3-7 2-2 8-3-8-7-2 7-3z"/>',
    alert: '<path d="M12 3 2 20h20L12 3zM12 9v5M12 17h.01"/>'
  };
  const icon = (name, size = 24) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.info}</svg>`;
  const marca = `<svg aria-hidden="true" width="36" height="36" viewBox="0 0 64 64"><path d="M12 38c5-10 11-14 20-14s15 4 20 14" fill="none" stroke="#fbd9a1" stroke-width="5" stroke-linecap="round"/><path d="M11 46h42" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="15" r="6" fill="#fbd9a1"/></svg>`;

  function escaparHTML(valor) {
  const entidades = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };

  return String(valor).replace(
    /[&<>"']/g,
    caractere => entidades[caractere]
  );
}
  function chaveData(data) { return `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}-${String(data.getDate()).padStart(2, '0')}`; }
  function deChave(chave) { const [a, m, d] = chave.split('-').map(Number); return new Date(a, m - 1, d); }
  function mudaDia(chave, dias) { const data = deChave(chave); data.setDate(data.getDate() + dias); return chaveData(data); }
  function dataExtenso(chave) { return new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(deChave(chave)); }
  function horaAgora() { return new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()); }
  function carregar() {
    try {
      const bruto = localStorage.getItem(CHAVE);
      if (bruto) { const lido = JSON.parse(bruto); if (lido && lido.registros) return lido; }
    } catch { /* Navegador pode bloquear armazenamento. */ }
    return {
      tamanho: 1,
      registros: {
        [HOJE]: { remedios: { 'remedio-manha': '08:05' }, refeicoes: { cafe: '07:40' }, exercicios: {}, cognitivos: {}, agua: 2 }
      }
    };
  }
  let dados = carregar();

  // Recupera os medicamentos cadastrados pelo usuário
if (!Array.isArray(dados.medicamentosExtras)) {
  dados.medicamentosExtras = [];
}

for (const m of dados.medicamentosExtras) {
  if (
    m &&
    typeof m.id === 'string' &&
    typeof m.nome === 'string' &&
    typeof m.dose === 'string' &&
    /^([01]\d|2[0-3]):[0-5]\d$/.test(m.hora)
  ) {
    MEDICAMENTOS.push(m);
  }
}
// Recupera os medicamentos excluídos anteriormente
if (!Array.isArray(dados.medicamentosExcluidos)) {
  dados.medicamentosExcluidos = [];
}

// Remove da lista os medicamentos já excluídos
for (let i = MEDICAMENTOS.length - 1; i >= 0; i--) {
  if (dados.medicamentosExcluidos.includes(MEDICAMENTOS[i].id)) {
    MEDICAMENTOS.splice(i, 1);
  }
}

// Organiza os medicamentos por horário
MEDICAMENTOS.sort((a, b) => a.hora.localeCompare(b.hora));

// Recupera os horários personalizados das refeições
if (
  !dados.horariosRefeicoes ||
  typeof dados.horariosRefeicoes !== 'object'
) {
  dados.horariosRefeicoes = {};
}

REFEICOES.forEach(refeicao => {
  const hora = dados.horariosRefeicoes[refeicao.id];

  if (/^([01]\d|2[0-3]):[0-5]\d$/.test(hora || '')) {
    refeicao.hora = hora;
  }
});
  let dataSelecionada = HOJE;
  let mesCalendario = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  let modal = null;
  let aviso = '';
  let avisoTimer = null;
  let exercicioAberto = null;
  let jogo = null;
  let atencaoMarcada = [];
  let respostaJogo = '';

  const rotas = ['inicio', 'medicamentos', 'alimentacao', 'exercicios', 'mente', 'calendario', 'mente/memoria', 'mente/atencao', 'mente/linguagem', 'mente/raciocinio'];
  function rotaAtual() { const r = decodeURIComponent(location.hash.replace(/^#\/?/, '')); return rotas.includes(r) ? r : 'inicio'; }
  function ir(rota) {
    if (rota === 'mente/memoria') novoJogo();
    if (rota === 'mente/atencao') { atencaoMarcada = []; respostaJogo = ''; }
    if (rota === 'mente/linguagem' || rota === 'mente/raciocinio') respostaJogo = '';
    if (location.hash === `#/${rota}`) desenhar(); else location.hash = `/${rota}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch { avisoBreve('Não foi possível salvar os dados neste navegador.'); } }
  function registroDia(chave = dataSelecionada) { return dados.registros[chave] || { remedios: {}, refeicoes: {}, exercicios: {}, cognitivos: {}, agua: 0 }; }
  function garantirDia(chave = dataSelecionada) {
    if (!dados.registros[chave]) dados.registros[chave] = { remedios: {}, refeicoes: {}, exercicios: {}, cognitivos: {}, agua: 0 };
    return dados.registros[chave];
  }
  function podeEditar() { return dataSelecionada === HOJE; }
  function statusItem(concluido) {
    if (concluido) return { classe: 'done', texto: `Feito às ${concluido}` };
    if (dataSelecionada < HOJE) return { classe: 'past', texto: 'Sem registro' };
    if (dataSelecionada > HOJE) return { classe: 'upcoming', texto: 'Planejado' };
    return { classe: 'pending', texto: 'Pendente' };
  }
  function estadoItem(concluido) { const s = statusItem(concluido); return `<span class="pill ${s.classe}">${s.classe === 'done' ? icon('check', 16) : ''}${s.texto}</span>`; }
  function faixaData() {
    if (podeEditar()) return '';
    const passado = dataSelecionada < HOJE;
    return `<div class="notice read-only" role="status">${icon('lock', 24)}<div><strong>${passado ? 'Consultando um dia anterior' : 'Consultando um dia futuro'}</strong><div>Você pode ver a rotina, mas os registros só podem ser alterados no dia de hoje.</div><button class="text-button" data-action="hoje">Voltar para hoje</button></div></div>`;
  }
  function pageHead(rotulo, titulo, descricao, icone, classe) {
    return `<button class="page-crumb" data-nav="inicio">${icon('back', 21)} Início</button><div class="page-head"><div class="intro"><p class="kicker">${rotulo}</p><h1>${titulo}</h1><p class="lead">${descricao}</p></div><div class="round-icon ${classe}">${icon(icone, 39)}</div></div>`;
  }
  function dataPequena() { return `<p class="selected-date">${icon('calendar', 20)} ${dataExtenso(dataSelecionada)} ${podeEditar() ? '<span class="pill done">Hoje</span>' : ''}</p>`; }
  function rodapeInfo() { return `<p class="footer-note">Protótipo acadêmico • Dados de exemplo, salvos apenas neste navegador. O VivaDia não substitui orientação profissional.</p>`; }

  function cabecalho() {
    return `<a class="skip" href="#conteudo">Pular para o conteúdo</a><header class="topbar"><div class="topbar-inner"><button data-nav="inicio" class="brand" aria-label="VivaDia — ir ao início"><span class="brand-icon">${marca}</span><span><span class="brand-title">vivaDia</span><span class="brand-sub">Um dia de cada vez.</span></span></button><div class="header-tools"><button class="soft-button small-tool font-down" data-action="texto-menor" aria-label="Diminuir tamanho do texto">A−</button><button class="soft-button small-tool" data-action="texto-maior" aria-label="Aumentar tamanho do texto">A+ <span class="hide-tiny">Texto</span></button><button class="soft-button small-tool" data-action="ajuda">${icon('help', 21)} Ajuda</button></div></div></header>`;
  }
  const LINKS = [
    ['inicio', 'Início', 'home'], ['medicamentos', 'Medicamentos', 'pill'],
    ['alimentacao', 'Alimentação e água', 'food'], ['exercicios', 'Exercícios físicos', 'move'], ['mente', 'Atividades da mente', 'brain']
  ];
  function lateral(rota) {
    return `<aside class="sidebar" aria-label="Navegação principal"><div class="sidebar-card"><p class="nav-heading">Suas áreas</p><nav>${LINKS.map(([id, nome, imagem]) => `<button data-nav="${id}" class="nav-item ${rota === id || (id === 'mente' && rota.startsWith('mente/')) ? 'active' : ''}" ${rota === id ? 'aria-current="page"' : ''}><span class="nav-icon">${icon(imagem, 23)}</span>${nome}</button>`).join('')}</nav></div><div class="sidebar-foot">Tudo em um só lugar, com passos simples e claros.</div></aside>`;
  }
  function cabecalhoInferior(rota) { return `<div class="bottom-home"><button class="primary-button ${rota === 'inicio' ? 'outline-button' : ''}" data-nav="inicio">${icon('home', 21)} ${rota === 'inicio' ? 'Você está no início' : 'Voltar para o início'}</button></div>`; }

  function arteHero() {
    return `<svg viewBox="0 0 240 230" role="img" aria-label="Ilustração de sol nascendo sobre montanhas suaves"><circle cx="124" cy="108" r="74" fill="#d5e5d9"/><path d="M47 147a77 77 0 0 1 154 0" fill="#f0c990"/><path d="M28 170c31-20 63-22 95-2 34 20 62 18 96-5v29H28Z" fill="#88ad9b"/><path d="M18 185c34-19 68-17 100 1 39 20 69 13 109-9v36H18Z" fill="#447864"/><path d="M33 196h185" stroke="#fff7e7" stroke-width="4" stroke-linecap="round"/><circle cx="68" cy="53" r="4" fill="#7fa693"/><circle cx="194" cy="52" r="5" fill="#eac27e"/><path d="M59 87l-9-7M186 84l10-7" stroke="#88ad9b" stroke-width="5" stroke-linecap="round"/></svg>`;
  }
  function proximaTarefa() {
    const d = registroDia();
    const candidatas = [...MEDICAMENTOS.filter(m => !d.remedios[m.id]).map(m => ({ ...m, area: 'medicamentos', tipo: 'Medicamento' })), ...REFEICOES.filter(r => !d.refeicoes[r.id]).map(r => ({ ...r, area: 'alimentacao', tipo: 'Refeição' }))];
    if (!candidatas.length) return null;
    const agora = horaAgora();
    const ordenadas = candidatas.sort((a,b) => a.hora.localeCompare(b.hora));
    return (podeEditar() ? ordenadas.find(t => t.hora >= agora) : null) || ordenadas[0];
  }
  function inicio() {
    const d = registroDia();
    const feitos = MEDICAMENTOS.filter(m => !!d.remedios[m.id]).length;
    const proxima = proximaTarefa();
    return `<section class="hero"><div><p class="kicker">Seu espaço de cuidado</p><h1>Hoje é um bom dia para cuidar de você.</h1><p class="lead">Veja suas atividades com calma. Cada passo conta.</p><div class="hero-date">${icon('calendar', 22)} ${dataExtenso(dataSelecionada)}</div></div><div class="hero-art">${arteHero()}</div></section>
    <section class="date-section" aria-label="Escolher o dia"><div class="date-strip"><button class="date-button" data-action="dia-anterior">${icon('back', 19)} Dia anterior</button><button class="date-button ${podeEditar() ? 'chosen' : ''}" data-action="hoje">Hoje</button><button class="date-button" data-action="dia-proximo">Próximo dia ${icon('arrow', 19)}</button><button class="date-button calendar-shortcut" data-nav="calendario">${icon('calendar', 20)} Calendário</button></div></section>
    ${faixaData()}
    <section class="section-block"><div class="section-intro"><h2>O que você deseja fazer?</h2><p>Escolha uma das quatro áreas.</p></div><div class="area-grid">
      <button class="area-card area-meds" data-nav="medicamentos">${icon('pill', 32)}<div class="area-bottom"><span><span class="area-name">Medicamentos</span><span class="area-note">Horários e doses</span></span></div></button>
      <button class="area-card area-food" data-nav="alimentacao">${icon('food', 32)}<div class="area-bottom"><span><span class="area-name">Alimentação e água</span><span class="area-note">Refeições e hidratação</span></span></div></button>
      <button class="area-card area-move" data-nav="exercicios">${icon('move', 32)}<div class="area-bottom"><span><span class="area-name">Exercícios físicos</span><span class="area-note">Movimente o corpo</span></span></div></button>
      <button class="area-card area-mind" data-nav="mente">${icon('brain', 32)}<div class="area-bottom"><span><span class="area-name">Atividades da mente</span><span class="area-note">Memória, atenção e mais</span></span></div></button>
    </div></section>
    <section class="overview-grid" aria-label="Resumo do dia"><div class="panel"><p class="eyebrow">${proxima ? 'Próximo cuidado na rotina' : 'Rotina acompanhada'}</p><div class="next-text">${proxima ? escaparHTML(proxima.nome) : 'Tudo registrado por enquanto'}</div><p class="meta">${proxima ? `${proxima.tipo} • Horário previsto: ${proxima.hora}` : 'Você pode conferir suas áreas novamente quando quiser.'}</p>${proxima ? `<button class="text-button" data-nav="${proxima.area}">Ver ${proxima.tipo.toLowerCase()} ${icon('arrow', 18)}</button>` : ''}</div>
    <div class="panel"><p class="eyebrow">Medicamentos do dia</p><div class="next-text">${feitos} de ${MEDICAMENTOS.length} registrados</div><div class="progress-track" aria-label="${feitos} de ${MEDICAMENTOS.length} medicamentos registrados"><div class="progress-fill" style="width:${Math.round(feitos / Math.max(1, MEDICAMENTOS.length) * 100)}%"></div></div><div class="progress-copy">${feitos === MEDICAMENTOS.length ? 'Todos os registros concluídos.' : 'Continue no seu ritmo.'}</div></div></section>${rodapeInfo()}`;
  }
  function medicamentos() {
    const d = registroDia();
    return `${pageHead('Rotina de cuidado','Seus medicamentos','Confira o horário, a quantidade e o registro de cada remédio.', 'pill', 'meds')}${dataPequena()}${faixaData()}
    <div class="notice">${icon('info', 24)}<div>Estes medicamentos são <strong>exemplos para demonstração</strong>, não uma prescrição. Use apenas orientações de profissionais de saúde para sua rotina real.</div></div> <div class="manage-actions">
  <button
    class="primary-button"
    data-action="novo-medicamento"
    ${!podeEditar() ? 'disabled' : ''}
  >
    ${icon('plus', 20)}
    Adicionar medicamento
  </button>
</div>
    <section class="timeline" aria-label="Lista de medicamentos">${MEDICAMENTOS.map(m => {
      const hora = d.remedios[m.id];
      return `<article class="entry">
  <div class="entry-time">${m.hora}</div>
  <div class="entry-description">
    <h3>${escaparHTML(m.nome)}</h3>
    <p class="meta">${escaparHTML(m.dose)}</p>
    <p class="meta">${escaparHTML(m.detalhe || '')}</p>
  </div><div class="entry-side">${estadoItem(hora)}<button class="primary-button ${hora ? 'outline-button' : ''} action-button" data-action="remedio" data-id="${m.id}" ${!podeEditar() ? 'disabled title="Só é possível registrar medicamentos de hoje"' : ''}>${hora ? 'Rever registro' : 'Tomei'}</button><button
  class="soft-button delete-med-button"
  data-action="excluir-medicamento"
  data-id="${m.id}"
  ${!podeEditar() ? 'disabled' : ''}
>
  ${icon('trash', 18)}
  Excluir medicamento
</button></div></article>`;
    }).join('')}</section>

${MEDICAMENTOS.length === 0 ? `
  <div class="empty-note">
    Nenhum medicamento cadastrado.
    Utilize o botão "Cadastrar medicamento"
    para adicionar um novo.
  </div>
` : ''}<p class="hint-note">Se você tocar em “Rever registro”, será necessário confirmar antes de apagar o horário registrado.</p>${rodapeInfo()}`;
  }
  function alimentacao() {
    const d = registroDia();
    const copos = Math.max(0, Number(d.agua) || 0);
    return `${pageHead('Alimentação e hidratação','Refeições e água','Acompanhe os horários de comer e registre cada copo de água.', 'food', 'food')}${dataPequena()}${faixaData()}
    <section class="section-block section-first"><h2>Água ao longo do dia</h2><div class="water-layout"><div class="water-meter"><p class="eyebrow">Copos registrados</p><div class="water-count">${copos} <span>de 6 copos de exemplo</span></div><div class="cups" role="img" aria-label="${Math.min(copos,6)} de 6 copos preenchidos">${Array.from({length:6}, (_,i) => `<div class="cup ${i<copos?'filled':''}"></div>`).join('')}</div><div class="water-actions"><button class="primary-button" data-action="agua-adicionar" ${!podeEditar() ? 'disabled' : ''}>${icon('plus', 20)} Registrar 1 copo</button><button class="text-button" data-action="agua-retirar" ${!podeEditar() || copos === 0 ? 'disabled' : ''}>Desfazer último copo</button></div></div><aside class="water-tip"><h3>Um copo de cada vez</h3><p>O contador registra copos informados por você. A meta de 6 copos é apenas ilustrativa.</p><p class="meta">Siga a quantidade de água recomendada para você por um profissional de saúde.</p></aside></div></section>
    <section class="section-block"><div class="section-intro"><h2>Refeições planejadas</h2><p>Confira o que já foi feito.</p></div><div class="timeline">${REFEICOES.map(r => {
      const feito = d.refeicoes[r.id];
      return `<article class="entry"><div class="entry-time">${r.hora}</div><div class="entry-description">
  <h3>${r.nome}</h3>
  <p class="meta">${r.detalhe}</p>

  <button
    class="soft-button meal-edit"
    data-action="editar-refeicao"
    data-id="${r.id}"
    ${!podeEditar() ? 'disabled' : ''}
  >
    ${icon('clock', 18)}
    Editar horário
  </button>
</div><div class="entry-side">${estadoItem(feito)}<button class="primary-button ${feito ? 'outline-button' : ''} action-button" data-action="refeicao" data-id="${r.id}" ${!podeEditar()?'disabled':''}>${feito ? 'Rever registro' : 'Já fiz a refeição'}</button></div></article>`;
    }).join('')}</div></section>${rodapeInfo()}`;
  }
  function exercicios() {
    const d = registroDia();
    return `${pageHead('Movimento do corpo','Exercícios físicos','Atividades leves, com orientações curtas e registro simples.', 'move', 'move')}${dataPequena()}${faixaData()}
    <div class="notice">${icon('info', 24)}<div>Estas são sugestões demonstrativas. Respeite seus limites e siga orientações adequadas à sua saúde.</div></div>
    <section class="stack" aria-label="Lista de exercícios">${EXERCICIOS.map((e,i) => {
      const feito = d.exercicios[e.id]; const expandido = exercicioAberto === e.id;
      return `<article class="activity-card"><div class="activity-head"><div class="activity-main"><span class="activity-glyph">${icon(i===0?'move':i===1?'sun':'repeat', 30)}</span><div><h3>${e.nome}</h3><p class="meta">${e.minutos} minutos • ${e.resumo}</p>${estadoItem(feito)}</div></div></div>
      ${expandido ? `<div class="activity-details" id="passos-${e.id}"><strong>Como fazer, em três passos:</strong><ol>${e.passos.map(p=>`<li>${p}</li>`).join('')}</ol></div>` : ''}
      <div class="activity-actions"><button class="soft-button" data-action="exercicio-passos" data-id="${e.id}" aria-expanded="${expandido}" aria-controls="passos-${e.id}">${expandido ? 'Ocultar orientações' : 'Ver orientações'}</button><button class="primary-button ${feito ? 'outline-button' : ''}" data-action="exercicio" data-id="${e.id}" ${!podeEditar()?'disabled':''}>${feito ? 'Rever registro' : 'Concluir exercício'}</button></div></article>`;
    }).join('')}</section>${rodapeInfo()}`;
  }
  function mente() {
    const d = registroDia();
    return `${pageHead('Treino de capacidades','Atividades da mente','Jogos curtos para estimular a memória, a atenção, a linguagem e o raciocínio.', 'brain', 'mind')}${dataPequena()}${faixaData()}
    <div class="notice mind-notice">${icon('info', 24)}<div>Estas atividades são <strong>para a mente</strong>. Elas são diferentes dos exercícios físicos e podem ser realizadas sentado.</div></div>
    <section class="category-grid" aria-label="Jogos cognitivos">${CATEGORIAS.map(c => `<button class="category-card" data-nav="mente/${c.id}"><span class="category-symbol">${icon(c.icon,29)}</span><h3>${c.nome}</h3><p class="meta">${c.tipo} • ${c.apoio}</p><span class="category-footer">${d.cognitivos[c.id] ? 'Concluído hoje • Jogar novamente' : 'Começar atividade'} ${icon('arrow', 17)}</span></button>`).join('')}</section>${rodapeInfo()}`;
  }
  function criarBaralho() {
    const cartas = [
      { codigo: 'sol', figura: '☀️', nome: 'Sol' }, { codigo: 'flor', figura: '🌼', nome: 'Flor' }, { codigo: 'casa', figura: '🏠', nome: 'Casa' }
    ];
    return [...cartas, ...cartas].map((c,i) => ({ ...c, unica: i })).sort(() => Math.random() - 0.5);
  }
  function novoJogo() { jogo = { baralho: criarBaralho(), abertas: [], pares: [], tentativas: 0, bloqueado: false }; }
  function jogoTopo(titulo, descricao) {
    return `<button class="page-crumb" data-nav="mente">${icon('back',21)} Atividades da mente</button><div class="page-head"><div class="intro"><p class="kicker">Um desafio por vez</p><h1>${titulo}</h1><p class="lead">${descricao}</p></div><div class="round-icon mind">${icon('brain',39)}</div></div>${faixaData()}`;
  }
  function jogoMemoria() {
    if (!jogo) novoJogo();
    const feito = jogo.pares.length === 3;
    return `<div class="game-wrap">${jogoTopo('Jogo da memória', 'Toque em duas cartas para encontrar figuras iguais. Não há limite de tempo.')}
    <div class="game-top"><span class="pill ${feito?'done':'upcoming'}">${feito ? 'Parabéns! 3 pares encontrados' : `${jogo.pares.length} de 3 pares encontrados`}</span><button class="soft-button" data-action="memoria-reiniciar">${icon('repeat',18)} Recomeçar</button></div>
    <div class="memory-grid" aria-label="Jogo da memória com seis cartas">${jogo.baralho.map((c,i) => {
      const virada = jogo.abertas.includes(i), combinou = jogo.pares.includes(c.codigo), visivel = virada || combinou;
      return `<button data-action="virar-carta" data-id="${i}" data-focus="carta-${i}" class="memory-card ${combinou?'matched':virada?'revealed':''}" aria-label="Carta ${i+1}: ${visivel ? c.nome : 'virada para baixo'}" ${combinou || jogo.bloqueado?'disabled':''}>${visivel ? `<span aria-hidden="true">${c.figura}</span>` : `<span aria-hidden="true">?</span>`}</button>`;
    }).join('')}</div><p class="meta">Tentativas: ${jogo.tentativas}. Você pode recomeçar quando quiser.</p>
    ${feito ? `<div class="game-feedback" role="status">${icon('check',20)} Muito bem! Você encontrou todos os pares.</div>` : `<div class="game-feedback" role="status">${jogo.abertas.length===1?'Escolha mais uma carta.':'Observe as figuras e tente encontrar os pares.'}</div>`}
    <button class="soft-button go-back-mind" data-nav="mente">${icon('back',20)} Voltar às atividades</button>${rodapeInfo()}</div>`;
  }
  const ORDEM_ATENCAO = ['★','●','◆','●','★','◆','★','●','◆'];
  function jogoAtencao() {
    const completo = atencaoMarcada.length === 3;
    return `<div class="game-wrap">${jogoTopo('Encontre as estrelas','Toque somente nas três estrelas. As outras figuras podem ficar sem marcar.')}
      <span class="pill ${completo?'done':'upcoming'}">${atencaoMarcada.length} de 3 estrelas encontradas</span>
      <div class="symbol-grid">${ORDEM_ATENCAO.map((s,i) => `<button class="symbol-button ${atencaoMarcada.includes(i)?'selected':''}" data-action="atencao-escolher" data-id="${i}" aria-label="Figura ${i+1}: ${s==='★'?'estrela':s==='●'?'círculo':'losango'}" ${atencaoMarcada.includes(i)||completo?'disabled':''}>${atencaoMarcada.includes(i)?icon('check',30):s}</button>`).join('')}</div>
      <div class="game-feedback" role="status">${completo?'Muito bem! Você encontrou as três estrelas.':respostaJogo || 'Observe com calma antes de escolher.'}</div>
      <div class="activity-actions game-actions"><button class="soft-button" data-action="atencao-reiniciar">${icon('repeat',19)} Recomeçar</button><button class="soft-button" data-nav="mente">Voltar às atividades</button></div>${rodapeInfo()}</div>`;
  }
  function jogoEscolhas(tipo) {
    const linguagem = tipo==='linguagem';
    const correto = linguagem ? 'Leitura' : '8';
    const foiBem = respostaJogo === 'acertou';
    return `<div class="game-wrap">${jogoTopo(linguagem?'Palavras que combinam':'Complete a sequência', linguagem?'Observe a palavra e escolha a opção mais relacionada.':'Observe os números e descubra qual vem depois.')}
      <div class="panel question-panel"><p class="eyebrow">${linguagem?'Qual palavra combina com':'Qual número vem depois?'}</p><h2 class="question-text">${linguagem?'LIVRO':'2 — 4 — 6 — ?'}</h2></div>
      <div class="options" aria-label="Opções de resposta">${(linguagem?['Leitura','Caminhada','Copo','Janela']:['7','8','9','12']).map(a => `<button class="option-button" data-action="resposta" data-id="${a}" data-type="${tipo}" ${foiBem?'disabled':''}>${a}</button>`).join('')}</div>
      ${respostaJogo ? `<div class="game-feedback" role="status">${foiBem ? 'Muito bem! Essa é a resposta correta.' : 'Ainda não. Observe as opções e tente de novo.'}</div>` : ''}
      <div class="activity-actions game-actions"><button class="soft-button" data-action="resposta-reiniciar">${icon('repeat',19)} Recomeçar</button><button class="soft-button" data-nav="mente">Voltar às atividades</button></div>${rodapeInfo()}</div>`;
  }
  function calendario() {
    const ano = mesCalendario.getFullYear(), mes = mesCalendario.getMonth();
    const primeiro = new Date(ano,mes,1).getDay();
    const dias = new Date(ano,mes+1,0).getDate();
    const titulo = new Intl.DateTimeFormat('pt-BR',{month:'long',year:'numeric'}).format(mesCalendario);
    const vazios = Array.from({length:primeiro},()=>'<span class="day-empty" aria-hidden="true"></span>').join('');
    const grade = Array.from({length:dias},(_,i)=> {
      const chave = chaveData(new Date(ano,mes,i+1));
      return `<button class="day-button ${chave===HOJE?'today':''} ${chave===dataSelecionada?'selected':''}" data-action="calendario-dia" data-id="${chave}" ${chave===dataSelecionada?'aria-current="date"':''} aria-label="${dataExtenso(chave)}${chave===HOJE?', hoje':''}">${i+1}</button>`;
    }).join('');
    return `<div class="calendar-wrap">${pageHead('Consulte a rotina','Escolha uma data','Veja o que estava planejado para outro dia. Os registros só podem ser alterados hoje.', 'calendar', 'meds')}
      <section class="panel"><div class="calendar-top"><button class="soft-button" data-action="mes-anterior" aria-label="Mês anterior">${icon('back',23)} <span class="hide-tiny">Anterior</span></button><h2>${titulo}</h2><button class="soft-button" data-action="mes-proximo" aria-label="Próximo mês"><span class="hide-tiny">Próximo</span>${icon('arrow',23)}</button></div>
      <div class="weekdays" aria-hidden="true">${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(s=>`<span class="weekday">${s}</span>`).join('')}</div><div class="calendar-grid" aria-label="Dias do mês">${vazios}${grade}</div>
      <div class="calendar-actions"><button class="primary-button outline-button" data-action="calendario-hoje">${icon('calendar',19)} Ver dia de hoje</button></div></section>${rodapeInfo()}</div>`;
  }

  function conteudo(rota) {
    switch(rota) {
      case 'medicamentos': return medicamentos();
      case 'alimentacao': return alimentacao();
      case 'exercicios': return exercicios();
      case 'mente': return mente();
      case 'mente/memoria': return jogoMemoria();
      case 'mente/atencao': return jogoAtencao();
      case 'mente/linguagem': return jogoEscolhas('linguagem');
      case 'mente/raciocinio': return jogoEscolhas('raciocinio');
      case 'calendario': return calendario();
      default: return inicio();
    }
  }

  const AJUDAS = {
    inicio: { titulo:'Ajuda: página inicial', passos:['Escolha uma das quatro áreas para ver suas atividades.','Use “Dia anterior”, “Próximo dia” ou “Calendário” para consultar outras datas.','Para registrar uma atividade, volte ao dia de hoje.'] },
    medicamentos: { titulo:'Ajuda: medicamentos', passos:['Leia o nome, a dose e o horário do medicamento.','Depois de tomar, toque em “Tomei” para registrar.','Se precisar corrigir, toque em “Rever registro” e confirme a alteração.'] },
    alimentacao: { titulo:'Ajuda: alimentação e água', passos:['Toque em “Registrar 1 copo” quando beber água.','Confira os horários das refeições logo abaixo.','Use “Já fiz a refeição” para registrar que terminou.'] },
    exercicios: { titulo:'Ajuda: exercícios físicos', passos:['Escolha uma atividade da lista.','Toque em “Ver orientações” para ler os três passos.','Depois de realizar a atividade, toque em “Concluir exercício”.'] },
    mente: { titulo:'Ajuda: atividades da mente', passos:['Escolha memória, atenção, linguagem ou raciocínio.','Leia as instruções antes de começar o jogo.','Tente no seu tempo: não há contagem regressiva.'] },
    calendario: { titulo:'Ajuda: calendário', passos:['Use “Anterior” e “Próximo” para mudar o mês.','Toque no número do dia que deseja consultar.','O aplicativo voltará ao início mostrando a data escolhida.'] }
  };
  function ajudaDaRota() { const r=rotaAtual(); return AJUDAS[r] || AJUDAS[r.split('/')[0]] || AJUDAS.inicio; }
  function mostrarModal(detalhes) {
  modal = detalhes;
  desenhar();

  document.querySelector(
    '.dialog input, .dialog [data-modal-close], .dialog [data-modal-ok]'
  )?.focus();
}
  function confirmar(titulo, mensagem, executar, textoBotao='Confirmar alteração') { mostrarModal({ titulo, mensagem, executar, textoBotao }); }
  function dialogoHTML() {
    if (!modal) return '';
    if (modal.tipo === 'novo-medicamento') {
  return `
    <div class="dialog-backdrop" data-backdrop="true">
      <section
        class="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-dialogo"
      >
        <h2 id="titulo-dialogo">Cadastrar medicamento</h2>

        <p>Informe os dados do medicamento da sua rotina.</p>

        <form data-form="novo-medicamento">

          <label class="form-field">
            Nome do medicamento
            <input
              name="nome"
              type="text"
              maxlength="80"
              required
              placeholder="Ex.: Medicamento da manhã"
            >
          </label>

          <label class="form-field">
            Dosagem
            <input
              name="dose"
              type="text"
              maxlength="80"
              required
              placeholder="Ex.: 1 comprimido de 50 mg"
            >
          </label>

          <label class="form-field">
            Horário
            <input
              name="hora"
              type="time"
              required
            >
          </label>

          <label class="form-field">
            Observação (opcional)
            <input
              name="detalhe"
              type="text"
              maxlength="120"
              placeholder="Ex.: Depois do café da manhã"
            >
          </label>

          <div class="dialog-actions">
            <button
              type="button"
              class="soft-button"
              data-modal-close="true"
            >
              Cancelar
            </button>

            <button type="submit" class="primary-button">
              Salvar medicamento
            </button>
          </div>

        </form>
      </section>
    </div>
  `;
}
if (modal.tipo === 'editar-refeicao') {
  const refeicao = REFEICOES.find(r => r.id === modal.id);

  if (!refeicao) return '';

  return `
    <div class="dialog-backdrop" data-backdrop="true">
      <section
        class="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-dialogo"
      >
        <h2 id="titulo-dialogo">Alterar horário</h2>

        <p>${refeicao.nome}</p>

        <form
          data-form="editar-refeicao"
          data-id="${refeicao.id}"
        >

          <label class="form-field">
            Novo horário
            <input
              name="hora"
              type="time"
              value="${refeicao.hora}"
              required
            >
          </label>

          <div class="dialog-actions">
            <button
              type="button"
              class="soft-button"
              data-modal-close="true"
            >
              Cancelar
            </button>

            <button type="submit" class="primary-button">
              Salvar horário
            </button>
          </div>

        </form>
      </section>
    </div>
  `;
}
    return `<div class="dialog-backdrop" data-backdrop="true"><section class="dialog" role="dialog" aria-modal="true" aria-labelledby="titulo-dialogo" aria-describedby="descricao-dialogo"><h2 id="titulo-dialogo">${modal.titulo}</h2><div id="descricao-dialogo">${modal.passos ? `<ol>${modal.passos.map(p => `<li>${p}</li>`).join('')}</ol>` : `<p>${modal.mensagem}</p>`}</div><div class="dialog-actions">${modal.executar ? '<button class="soft-button" data-modal-close="true">Cancelar</button><button class="primary-button" data-modal-ok="true">'+(modal.textoBotao||'Confirmar')+'</button>' : '<button class="primary-button" data-modal-close="true">Entendi</button>'}</div></section></div>`;
  }
  function avisoBreve(texto) { aviso = escaparHTML(texto); if (avisoTimer) clearTimeout(avisoTimer); desenhar(); avisoTimer=setTimeout(()=>{ aviso=''; document.querySelector('.toast')?.remove(); },4400); }
  function desenhar() {
    const alvo = document.querySelector('#aplicativo');
    if (!alvo) return;
    document.documentElement.style.fontSize = `${Math.round(18 * (dados.tamanho || 1))}px`;
    const ativo = document.activeElement?.getAttribute('data-focus');
    const rota = rotaAtual();
    alvo.innerHTML = `${cabecalho()}<div class="app-grid">${lateral(rota)}<main id="conteudo" class="main-area" tabindex="-1">${conteudo(rota)}</main></div>${cabecalhoInferior(rota)}${dialogoHTML()}${aviso?`<div class="toast" role="status" aria-live="polite">${aviso}</div>`:''}`;
    if (ativo) document.querySelector(`[data-focus="${ativo}"]`)?.focus({preventScroll:true});
  }
  function registrar(tipo, id, mensagem) { garantirDia()[tipo][id] = horaAgora(); salvar(); avisoBreve(mensagem); }
  function revisar(tipo, id, nome) {
    const hora = registroDia()[tipo][id];
    if (!hora) return;
    confirmar('Deseja apagar este registro?', `“${escaparHTML(nome)}” foi registrado às ${hora}. Se você apagar o registro, ele voltará a aparecer como pendente.`, () => {
      delete garantirDia()[tipo][id]; salvar(); avisoBreve('Registro apagado. Você pode registrá-lo novamente.');
    }, 'Sim, apagar registro');
  }
  function concluirCognitivo(id) {
    if (podeEditar() && !registroDia().cognitivos[id]) { garantirDia().cognitivos[id] = horaAgora(); salvar(); }
  }
  function virarCarta(indice) {
    if (!jogo || jogo.bloqueado || jogo.abertas.includes(indice) || jogo.pares.includes(jogo.baralho[indice]?.codigo)) return;
    jogo.abertas.push(indice);
    if (jogo.abertas.length === 2) {
      jogo.tentativas++;
      const [a,b] = jogo.abertas;
      if (jogo.baralho[a].codigo===jogo.baralho[b].codigo) {
        jogo.pares.push(jogo.baralho[a].codigo); jogo.abertas=[];
        if (jogo.pares.length === 3) concluirCognitivo('memoria');
      } else {
        jogo.bloqueado=true;
        desenhar();
        setTimeout(()=>{ if (jogo) { jogo.abertas=[]; jogo.bloqueado=false; if (rotaAtual()==='mente/memoria') desenhar(); } },900);
        return;
      }
    }
    desenhar();
  }

  document.addEventListener('click', e => {
    const elemento = e.target.closest('[data-nav], [data-action], [data-modal-close], [data-modal-ok], [data-backdrop]');
    if (!elemento || elemento.disabled) return;
    if (elemento.dataset.backdrop && e.target !== elemento) return;
    if (elemento.dataset.nav) { ir(elemento.dataset.nav); return; }
    if ('modalClose' in elemento.dataset || 'backdrop' in elemento.dataset) { modal=null; desenhar(); return; }
    if ('modalOk' in elemento.dataset) { const fn=modal?.executar; modal=null; fn?.(); if (!fn) desenhar(); return; }
    const { action, id, type } = elemento.dataset;
    switch (action) {
      case 'ajuda': mostrarModal(ajudaDaRota()); break;
      case 'texto-maior': dados.tamanho = Math.min(1.3,Math.round((dados.tamanho+.1)*10)/10); salvar(); avisoBreve('Tamanho do texto aumentado.'); break;
      case 'texto-menor': dados.tamanho = Math.max(1,Math.round((dados.tamanho-.1)*10)/10); salvar(); avisoBreve('Tamanho do texto ajustado.'); break;
      case 'dia-anterior': dataSelecionada=mudaDia(dataSelecionada,-1); desenhar(); break;
      case 'dia-proximo': dataSelecionada=mudaDia(dataSelecionada,1); desenhar(); break;
      case 'hoje': dataSelecionada=HOJE; desenhar(); break;
      case 'calendario-hoje': dataSelecionada=HOJE; ir('inicio'); break;
      case 'calendario-dia': dataSelecionada=id; ir('inicio'); break;
      case 'mes-anterior': mesCalendario.setMonth(mesCalendario.getMonth()-1); desenhar(); break;
      case 'mes-proximo': mesCalendario.setMonth(mesCalendario.getMonth()+1); desenhar(); break;
      case 'excluir-medicamento': {
  if (!podeEditar()) return;

  const medicamento = MEDICAMENTOS.find(
    item => item.id === id
  );

  if (!medicamento) return;

  confirmar(
    'Excluir medicamento?',
    `O medicamento “${escaparHTML(medicamento.nome)}” será removido da sua lista. Os registros anteriores desse medicamento também serão apagados. Essa ação não pode ser desfeita.`,
    () => {
      // Remove o medicamento da lista exibida
      const indice = MEDICAMENTOS.findIndex(
        item => item.id === id
      );

      if (indice === -1) return;

      MEDICAMENTOS.splice(indice, 1);

      // Remove dos medicamentos personalizados
      dados.medicamentosExtras =
        dados.medicamentosExtras.filter(
          item => item.id !== id
        );

      // Registra a exclusão para não reaparecer ao recarregar
      if (!dados.medicamentosExcluidos.includes(id)) {
        dados.medicamentosExcluidos.push(id);
      }

      // Apaga os registros anteriores do medicamento
      Object.values(dados.registros).forEach(dia => {
        if (dia.remedios) {
          delete dia.remedios[id];
        }
      });

      // Salva as alterações
      salvar();

      // Atualiza a tela e apresenta o feedback
      avisoBreve('Medicamento excluído com sucesso.');
    },
    'Sim, excluir medicamento'
  );

  break;
}
      case 'novo-medicamento':
  if (!podeEditar()) return;

  mostrarModal({
    tipo: 'novo-medicamento'
  });
  break;

case 'editar-refeicao':
  if (
    !podeEditar() ||
    !REFEICOES.some(r => r.id === id)
  ) return;

  mostrarModal({
    tipo: 'editar-refeicao',
    id
  });
  break;
      case 'remedio': {
        if (!podeEditar()) return;
        const m = MEDICAMENTOS.find(item=>item.id===id);
        if (registroDia().remedios[id]) revisar('remedios',id,m.nome);
        else registrar('remedios',id,`${m.nome} registrado às ${horaAgora()}.`);
        break;
      }
      case 'refeicao': {
        if (!podeEditar()) return;
        const r=REFEICOES.find(item=>item.id===id);
        if (registroDia().refeicoes[id]) revisar('refeicoes',id,r.nome);
        else registrar('refeicoes',id,`${r.nome} registrada como realizada.`);
        break;
      }
      case 'agua-adicionar':
        if (!podeEditar()) return;
        garantirDia().agua = (Number(registroDia().agua) || 0)+1; salvar(); avisoBreve('Mais um copo de água registrado.'); break;
      case 'agua-retirar':
        if (!podeEditar() || !registroDia().agua) return;
        confirmar('Desfazer o último copo?', 'O contador de água será reduzido em um copo. Você poderá adicionar novamente depois.',()=>{
          garantirDia().agua=Math.max(0,Number(registroDia().agua)-1); salvar(); avisoBreve('Um copo foi retirado do contador.');
        },'Sim, retirar um copo'); break;
      case 'exercicio-passos': exercicioAberto=exercicioAberto===id?null:id; desenhar(); break;
      case 'exercicio': {
        if (!podeEditar()) return;
        const ex = EXERCICIOS.find(item=>item.id===id);
        if (registroDia().exercicios[id]) revisar('exercicios',id,ex.nome);
        else registrar('exercicios',id,`${ex.nome} registrado como concluído.`);
        break;
      }
      case 'memoria-reiniciar': novoJogo(); desenhar(); break;
      case 'virar-carta': virarCarta(Number(id)); break;
      case 'atencao-reiniciar': atencaoMarcada=[]; respostaJogo=''; desenhar(); break;
      case 'atencao-escolher': {
        const i=Number(id);
        if (ORDEM_ATENCAO[i] === '★' && !atencaoMarcada.includes(i)) {
          atencaoMarcada.push(i); respostaJogo='Muito bem, você encontrou uma estrela!';
          if (atencaoMarcada.length===3) concluirCognitivo('atencao');
        } else respostaJogo='Essa figura não é uma estrela. Tente outra.';
        desenhar(); break;
      }
      case 'resposta': {
        const certa = type==='linguagem' ? 'Leitura' : '8';
        respostaJogo=id===certa?'acertou':'errou';
        if (respostaJogo==='acertou') concluirCognitivo(type);
        desenhar(); break;
      }
      case 'resposta-reiniciar': respostaJogo=''; desenhar(); break;
    }
  });
  document.addEventListener('submit', e => {
  const formulario = e.target.closest('form[data-form]');

  if (!formulario) return;

  e.preventDefault();

  if (!podeEditar()) return;

  const valores = new FormData(formulario);
  const hora = String(valores.get('hora') || '');

  // Valida o formato do horário
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(hora)) return;

  // CADASTRO DE MEDICAMENTO
  if (formulario.dataset.form === 'novo-medicamento') {
    const nome = String(valores.get('nome') || '').trim();
    const dose = String(valores.get('dose') || '').trim();
    const detalhe = String(valores.get('detalhe') || '').trim();

    if (
      !nome ||
      !dose ||
      nome.length > 80 ||
      dose.length > 80 ||
      detalhe.length > 120
    ) return;

    const novo = {
      id: `personalizado-${Date.now()}`,
      nome,
      dose,
      hora,
      detalhe: detalhe || 'Sem observações'
    };

    dados.medicamentosExtras.push(novo);
    MEDICAMENTOS.push(novo);

    MEDICAMENTOS.sort((a, b) =>
      a.hora.localeCompare(b.hora)
    );

    modal = null;
    salvar();

    avisoBreve('Medicamento cadastrado com sucesso.');
  }

  // EDIÇÃO DE HORÁRIO DA REFEIÇÃO
  if (formulario.dataset.form === 'editar-refeicao') {
    const refeicao = REFEICOES.find(
      r => r.id === formulario.dataset.id
    );

    if (!refeicao) return;

    refeicao.hora = hora;
    dados.horariosRefeicoes[refeicao.id] = hora;

    modal = null;
    salvar();

    avisoBreve(
      `Horário de ${refeicao.nome} atualizado para ${hora}.`
    );
  }
});
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal) { modal=null; desenhar(); }
    if (e.key === 'Tab' && modal) {
      const dialogo=document.querySelector('.dialog');
      if (!dialogo) return;
      const itens=[...dialogo.querySelectorAll('button:not([disabled])')];
      if (!itens.length) return;
      const primeiro=itens[0], ultimo=itens[itens.length-1];
      if (e.shiftKey && document.activeElement===primeiro) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement===ultimo) { e.preventDefault(); primeiro.focus(); }
    }
  });
  window.addEventListener('hashchange', () => { if (rotaAtual()==='mente/memoria' && !jogo) novoJogo(); desenhar(); });
  if (!location.hash) history.replaceState(null,'','#/inicio');
  if (rotaAtual()==='mente/memoria') novoJogo();
  desenhar();
})();
