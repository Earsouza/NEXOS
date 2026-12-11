const K = 'nexos1';
const $ = (selector) => document.querySelector(selector);
const pad = (number) => String(number).padStart(2, '0');
const iso = (date) => new Date(date - date.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const today = iso(new Date());
const uid = () => Math.random().toString(36).slice(2, 9);
const E = (value) => String(value ?? '').replace(/[&<>"]/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
}[character]));
const R = (value) => (value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const sum = (items, getValue = (item) => item.v) =>
  items.reduce((total, item) => total + getValue(item), 0);

const mAdd = (month, amount) => {
  const [year, monthNumber] = month.split('-').map(Number);
  const date = new Date(year, monthNumber - 1 + amount, 1);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
};
const addM = (value, amount) => {
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1 + amount, 1);
  date.setDate(Math.min(day, new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()));
  return iso(date);
};

const CAT = {
  rec: ['Salário', 'Docerias Malu', 'Rendimentos', 'Outros'],
  fix: ['Moradia', 'Contas', 'Saúde', 'Transporte', 'Assinaturas', 'Educação', 'Internet', 'Financiamento', 'Outros'],
  var: ['Alimentação', 'Mercado', 'Transporte', 'Saúde', 'Lazer', 'Compras', 'Contas', 'Água', 'Luz', 'Outros'],
};
const TN = { rec: 'Receitas', fix: 'Despesas fixas', var: 'Despesas variáveis' };
const PAL = ['#a16207', '#0e7490', '#0ea5e9', '#9a3412', '#4338ca', '#3730a3', '#7c3aed', '#16a34a'];
const IC = {
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0112 5c6.5 0 10 7 10 7a17 17 0 01-3.2 4M6.6 6.6A17 17 0 002 12s3.5 7 10 7a10 10 0 005.4-1.6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  theme: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 000-18z" fill="currentColor"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>',
  l: '<path d="M15 6l-6 6 6 6"/>',
  r: '<path d="M9 6l6 6-6 6"/>',
  s: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
};
const ic = (name) => `<svg class=ic viewBox="0 0 24 24" aria-hidden=true>${IC[name]}</svg>`;

function demo() {
  const month = today.slice(0, 7);
  const state = { rec: [], fix: [], var: [], inv: {}, invDemo: true };
  const add = (kind, date, name, category, value, paid) =>
    state[kind].push({ id: uid(), demo: 1, d: date, n: name, c: category, v: value, p: !!paid && kind !== 'rec' });

  [-1, 0].forEach((offset) => {
    const currentMonth = mAdd(month, offset);
    const date = (day) => `${currentMonth}-${pad(day)}`;
    const isPaid = (day) => date(day) < today;
    add('rec', date(5), 'Salário', 'Salário', 5000);
    [
      ['Aluguel', 'Moradia', 1000],
      ['Internet', 'Contas', 100],
      ['Celular', 'Contas', 60],
      ['Plano de Saúde', 'Saúde', 300],
      ['Academia', 'Saúde', 120],
      ['Parcela do carro', 'Transporte', 350],
      ['Aplicativo de assinatura', 'Assinaturas', 50],
    ].forEach((item) => add('fix', date(12), item[0], item[1], item[2], isPaid(12)));
    add('var', date(8), 'Mercado', 'Mercado', 420, isPaid(8));
    add('var', date(14), 'Combustível', 'Combustível', 180, isPaid(14));
    add('var', date(20), 'Cinema', 'Lazer', 90, isPaid(20));
    state.inv[currentMonth] = 500;
  });
  return state;
}

let S;
try {
  S = JSON.parse(localStorage.getItem(K));
} catch (error) {
  // Invalid saved data falls back to the sample data, as before.
}
if (!S || !S.fix) S = demo();
S = { rec: [], fix: [], var: [], fixRecurring: [], inv: {}, ...S };
if (!Array.isArray(S.fixRecurring)) S.fixRecurring = [];
if (!S.inv || typeof S.inv !== 'object') S.inv = {};

let lastSaved = JSON.stringify(S);
const save = () => {
  const value = JSON.stringify(S);
  try {
    localStorage.setItem(K, value);
    lastSaved = value;
  } catch (error) {
    S = JSON.parse(lastSaved);
    throw new Error('Não foi possível salvar os dados neste navegador. Verifique o espaço disponível e tente novamente.');
  }
};
const done = () => {
  save();
  render();
};

try {
  const savedTheme = localStorage.getItem('nexos-th');
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
} catch (error) {
  // The saved theme is optional when storage is unavailable.
}

let M = today.slice(0, 7);
let T = 'fix';
let hide = false;
let CH = null;
const fmt = (value) => hide ? 'R$ ••••' : R(value);

function modal(title, body, onConfirm, label = 'Salvar', extra = '') {
  $('#mo').innerHTML = `<div class=mb onclick="if(event.target==this)cl()"><div class=md><h3>${title}</h3><form id=mf onsubmit="return false">${body}</form><div id=er class=er></div><div class=ac>${extra}<button type=button class=bt onclick=cl()>${onConfirm ? 'Cancelar' : 'Fechar'}</button>${onConfirm ? `<button type=button class="bt p" id=ok>${label}</button>` : ''}</div></div></div>`;
  if (onConfirm) {
    $('#ok').onclick = () => {
      try {
        const error = onConfirm(Object.fromEntries(new FormData($('#mf'))));
        if (error) $('#er').textContent = error;
        else cl();
      } catch (error) {
        $('#er').textContent = `Erro: ${error.message}`;
      }
    };
  }
}

const cl = () => $('#mo').innerHTML = '';
const ask = (message, callback, label = 'Confirmar') =>
  modal('Confirmar', `<p>${message}</p>`, () => callback(), label);
const fld = (key, label, type, value = '', options) =>
  `<label>${label}${type === 's'
    ? `<select name=${key}>${options.map((option) => `<option value="${E(option[0])}"${option[0] == value ? ' selected' : ''}>${E(option[1])}</option>`).join('')}</select>`
    : `<input name=${key} type=${type === 'n' ? 'number step=0.01 min=0' : type === 'd' ? 'date' : 'text'} value="${E(value)}">`}</label>`;

const dueDate = (month, day) => addM(`${month}-${pad(day)}`, 0);
const monthRows = (kind, month) => {
  const rows = S[kind].filter((item) => item.d.slice(0, 7) === month);
  if (kind === 'fix') {
    S.fixRecurring.filter((item) => item.startMonth <= month).forEach((item) => {
      rows.push({
        ...item,
        id: item.id,
        d: dueDate(month, item.day),
        p: !!item.paidByMonth?.[month],
        recurring: true,
      });
    });
  }
  return rows.sort((a, b) => a.d.localeCompare(b.d));
};
const monthTotal = (kind, month) => sum(monthRows(kind, month));
const investForMonth = (month, income = monthTotal('rec', month)) =>
  typeof S.invPercent === 'number' && Number.isFinite(S.invPercent)
    ? Math.round(income * S.invPercent) / 100
    : S.inv[month] || 0;

function toggleInstallments() {
  const input = $('#installments');
  const field = $('#installmentCount');
  if (input && field) field.hidden = !input.checked;
}

function setInvPercent(value) {
  const input = $('#percent');
  if (input) {
    input.value = value;
    invPreview();
  }
}

function invPreview() {
  const percentage = Number($('#percent')?.value || 0);
  const label = $('#pct');
  const amount = $('#invAmount');
  if (label) label.textContent = `${percentage}%`;
  if (amount) amount.textContent = R(monthTotal('rec', M) * percentage / 100);
  document.querySelectorAll('[data-pct]').forEach((button) =>
    button.classList.toggle('on', Number(button.dataset.pct) === percentage));
}

function openEntryForm(id) {
  const kind = T;
  const recurringTemplate = kind === 'fix' && id ? S.fixRecurring.find((item) => item.id === id) : null;
  let item = recurringTemplate
    ? { ...recurringTemplate, d: dueDate(M, recurringTemplate.day), p: !!recurringTemplate.paidByMonth?.[M] }
    : id ? S[kind].find((entry) => entry.id === id)
      : { d: M === today.slice(0, 7) ? today : `${M}-01`, n: '', c: CAT[kind][0], v: '', p: false };
  if (!item) return;

  const categories = [...new Set([item.c, ...CAT[kind]])].filter(Boolean).map((category) => [category, category]);
  const status = kind === 'rec' ? '' : fld('p', 'Status', 's', item.p ? '1' : '0', [
    ['0', 'Pendente'],
    ['1', 'Pago'],
  ]);
  let body;
  if (kind === 'rec') {
    body = fld('d', 'Data', 'd', item.d)
      + fld('n', 'Descrição', 't', item.n)
      + fld('c', 'Categoria', 's', item.c, categories)
      + fld('v', 'Valor (R$)', 'n', item.v);
  } else if (kind === 'fix') {
    body = fld('v', 'Valor (R$)', 'n', item.v)
      + fld('n', 'Descrição', 't', item.n)
      + fld('d', 'Vencimento', 'd', item.d)
      + fld('c', 'Categoria', 's', item.c, categories)
      + status
      + (!id ? '<p class=mu>Esta despesa será repetida automaticamente todos os meses a partir do vencimento.</p>' : '');
  } else {
    body = fld('d', 'Data da despesa', 'd', item.d)
      + fld('v', id ? 'Valor da parcela (R$)' : 'Valor total (R$)', 'n', item.v)
      + (id ? '' : '<label class=check><input type=checkbox id=installments name=installments value=1 onchange="toggleInstallments()"> Parcelado</label><label id=installmentCount class=installments hidden>Quantidade de parcelas<input name=count type=number min=2 max=120 step=1 value=2></label>')
      + fld('n', 'Descrição', 't', item.n)
      + fld('c', 'Categoria', 's', item.c, categories)
      + status;
  }

  modal(id ? 'Editar lançamento' : `Adicionar ${TN[kind].toLowerCase()}`, body, (fields) => {
    const value = Number(fields.v);
    const name = fields.n.trim();
    if (!name) return 'Informe a descrição.';
    if (!Number.isFinite(value) || value <= 0 || value > Number.MAX_SAFE_INTEGER / 100) {
      return 'Informe um valor válido maior que zero.';
    }
    if (!fields.d) return 'Informe a data.';

    const entry = {
      d: fields.d,
      n: name,
      c: fields.c,
      v: Math.round(value * 100) / 100,
      p: kind !== 'rec' && fields.p === '1',
    };
    if (id) {
      if (recurringTemplate) {
        Object.assign(recurringTemplate, { n: entry.n, c: entry.c, v: entry.v, day: Number(fields.d.slice(8)) });
        recurringTemplate.paidByMonth ||= {};
        recurringTemplate.paidByMonth[M] = entry.p;
      } else {
        Object.assign(item, entry);
      }
    } else if (kind === 'fix') {
      S.fixRecurring.push({
        id: uid(),
        startMonth: fields.d.slice(0, 7),
        day: Number(fields.d.slice(8)),
        n: entry.n,
        c: entry.c,
        v: entry.v,
        paidByMonth: {},
      });
    } else if (kind === 'var') {
      const count = fields.installments === '1' ? Number(fields.count) : 1;
      if (!Number.isInteger(count) || (fields.installments === '1' && count < 2) || count > 120) {
        return 'Informe uma quantidade de parcelas entre 2 e 120.';
      }
      const cents = Math.round(value * 100);
      const base = Math.floor(cents / count);
      const remainder = cents % count;
      const groupId = count > 1 ? uid() : null;
      for (let index = 0; index < count; index++) {
        S.var.push({
          id: uid(),
          ...entry,
          d: addM(fields.d, index),
          v: (base + (index < remainder ? 1 : 0)) / 100,
          p: false,
          ...(groupId ? { groupId, installmentNo: index + 1, installmentTotal: count } : {}),
        });
      }
    } else {
      S[kind].push({ id: uid(), ...entry });
    }
    done();
  }, id ? 'Salvar' : 'Adicionar', id ? `<button type=button class="bt d" onclick="delIt('${id}')">Excluir</button>` : '');
}

const delIt = (id) => ask('Excluir este lançamento?', () => {
  if (T === 'fix' && S.fixRecurring.some((item) => item.id === id)) {
    S.fixRecurring = S.fixRecurring.filter((item) => item.id !== id);
  } else {
    S[T] = S[T].filter((item) => item.id !== id);
  }
  done();
}, 'Excluir');

const tg = (id) => {
  const item = monthRows(T, M).find((entry) => entry.id === id);
  if (!item) return;
  if (item.recurring) {
    const template = S.fixRecurring.find((entry) => entry.id === id);
    template.paidByMonth ||= {};
    template.paidByMonth[M] = !item.p;
  } else {
    item.p = !item.p;
  }
  done();
};

const invF = () => {
  const income = monthTotal('rec', M);
  const legacy = S.inv[M] || 0;
  const initial = typeof S.invPercent === 'number'
    ? S.invPercent
    : income ? Math.max(0, Math.min(100, Math.round(legacy / income * 100))) : 0;
  modal('Investir', `<p>Quanto da sua receita você deseja para investir?</p><label for=percent>Percentual da receita</label><strong id=pct class=pct-value>${initial}%</strong><input id=percent name=percent class=pct-range type=range min=0 max=100 step=1 value=${initial} oninput="invPreview()"><div class=pct-quick>${[20, 30, 40, 50].map((percentage) => `<button type=button class="bt ${percentage === initial ? 'on' : ''}" data-pct=${percentage} onclick="setInvPercent(${percentage})">${percentage}%</button>`).join('')}</div><p>Valor destinado</p><b id=invAmount class=gp>${R(income * initial / 100)}</b>`, (fields) => {
    const percentage = Number(fields.percent);
    if (!Number.isInteger(percentage) || percentage < 0 || percentage > 100) {
      return 'Escolha um percentual entre 0% e 100%.';
    }
    S.invPercent = percentage;
    S.invDemo = false;
    done();
  }, 'Salvar');
  invPreview();
};

const st = (item) => `<button class="st ${item.p ? 'ok' : item.d < today ? 'at' : 'pe'}" title="Alternar pago/pendente" onclick="tg('${item.id}')">${item.p ? 'Pago' : item.d < today ? 'Atrasado' : 'Pendente'}</button>`;

function rowsH() {
  const query = ($('#q') || { value: '' }).value.toLowerCase();
  const rows = monthRows(T, M).filter((item) => (item.n + item.c).toLowerCase().includes(query));
  return rows.map((item) => `<tr><td class=mu>${item.d.slice(8)}/${item.d.slice(5, 7)}<td>${E(item.n)}${item.installmentTotal ? ` <small class=mu>(${item.installmentNo}/${item.installmentTotal})</small>` : ''}${item.demo ? ' <i class=dm>exemplo</i>' : ''}${item.recurring ? ' <i class=dm>recorrente</i>' : ''}<td class=mu>${E(item.c)}<td class="n ${T === 'rec' ? 'gp' : 'rp'}">${T === 'rec' ? '+' : '−'} ${fmt(item.v)}${T === 'rec' ? '' : `<td class=sc>${st(item)}`}<td class="n ed"><button class=ib title=Editar onclick="openEntryForm('${item.id}')">${ic('edit')}</button>`).join('')
    || '<tr><td colspan=6 class=em>Nenhum lançamento neste mês. Clique em Adicionar.';
}

function render() {
  const recRows = monthRows('rec', M);
  const fixRows = monthRows('fix', M);
  const varRows = monthRows('var', M);
  const rec = sum(recRows);
  const expenses = [...fixRows, ...varRows];
  const des = sum(expenses.filter((item) => item.p));
  const inv = investForMonth(M, rec);
  const pend = sum(expenses.filter((item) => !item.p));
  const saldo = rec - inv - des;
  const dm = [...S.rec, ...S.fix, ...S.var].some((item) => item.demo);
  const [y, mm] = M.split('-');
  const ML = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  const currentRows = T === 'rec' ? recRows : T === 'fix' ? fixRows : varRows;
  const tot = sum(currentRows);
  const totalsByCategory = {};
  expenses.filter((item) => item.p).forEach((item) => totalsByCategory[item.c] = (totalsByCategory[item.c] || 0) + item.v);
  const cats = Object.entries(totalsByCategory).sort((a, b) => b[1] - a[1]);

  $('#app').innerHTML = `<div class=top><div><small>Olá, você</small><h1>Nexos <button class=ib title="Ocultar valores" onclick="hide=!hide;render()">${ic(hide ? 'eyeoff' : 'eye')}</button></h1></div><div class=tool><div class="cd pill"><button class=ib onclick="mv(-1)">${ic('l')}</button><input type=month value=${M} onchange="if(this.value){M=this.value;render()}" aria-label="${ML[mm - 1]} de ${y}"><button class=ib onclick="mv(1)">${ic('r')}</button></div><button class="cd ib" title="Claro / escuro" onclick="theme()" style="padding:12px">${ic('theme')}</button><button class="cd ib" title=Configurações onclick="cfg()" style="padding:12px">${ic('gear')}</button></div></div>
${dm ? `<div class="cd bn"><span><span class=dm>exemplo</span> Você está vendo dados de exemplo.</span><button class=bt onclick="rmDemo()">Remover exemplos</button></div>` : ''}
<div class=kp><div class="cd k"><small>RECEITAS</small><b class=gp>${fmt(rec)}</b></div><div class="cd k"><small>INVESTIR <button class=bt style="padding:3px 12px;font-size:12px" onclick="invF()">Ajustar</button></small><b style="color:var(--b)">${fmt(inv)}</b>${typeof S.invPercent === 'number' ? `<em>${S.invPercent}% da receita</em>` : ''}</div><div class="cd k"><small>DESPESAS PAGAS</small><b class=rp>${fmt(des)}</b><em>Pendente: ${fmt(pend)}</em></div><div class="cd k"><small>SALDO</small><b style="color:${saldo < 0 ? 'var(--r)' : 'var(--sd)'}">${fmt(saldo)}</b></div></div>
<div class="cd tabs">${['rec', 'fix', 'var'].map((kind) => `<button class="${T === kind ? 'on' : ''}" onclick="T='${kind}';render()">${TN[kind]}</button>`).join('')}</div>
<div class=mg><div class="cd tb"><div class=th><h3>${TN[T]}</h3><div class=tool><input id=q placeholder="Buscar…" style="width:140px" oninput="$('#rows').innerHTML=rowsH()"><button class="bt p" onclick="openEntryForm()">${ic('plus')} Adicionar</button></div></div><div class=ov><table><thead><tr><th>${T === 'fix' ? 'Vencimento' : 'Data'}<th>${T === 'rec' ? 'Descrição' : 'Nome'}<th>Categoria<th class=n>Valor${T === 'rec' ? '' : '<th>Status'}<th></thead><tbody id=rows>${rowsH()}</tbody></table></div><div class="tot ${T === 'rec' ? 'gp' : 'rp'}">${T === 'rec' ? '+' : '−'} ${fmt(tot)}</div></div>
<div class="cd tb"><h3 style="margin:0 0 10px">Despesas por categoria</h3>${cats.length ? `<div style="position:relative;height:230px"><canvas id=dn></canvas></div><div class=lg>${cats.map((category, index) => `<span><i style="background:${PAL[index % 8]}"></i><u>${(category[1] / des * 100).toFixed(0)}%</u>${E(category[0])}</span>`).join('')}</div>` : '<p class=em>Sem despesas neste mês.</p>'}</div></div>`;

  if (CH) {
    CH.destroy();
    CH = null;
  }
  const canvas = $('#dn');
  if (canvas && window.Chart) {
    CH = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: cats.map((category) => category[0]),
        datasets: [{
          data: cats.map((category) => category[1]),
          backgroundColor: PAL,
          borderWidth: 2,
          borderColor: getComputedStyle(document.documentElement).getPropertyValue('--bg') || '#fff',
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (tooltip) => `${tooltip.label}: ${R(tooltip.raw)} (${(tooltip.raw / des * 100).toFixed(0)}%)`,
            },
          },
        },
      },
    });
  }
}

const mv = (amount) => {
  M = mAdd(M, amount);
  render();
};

function theme() {
  const root = document.documentElement;
  const isDark = (root.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light')) === 'dark';
  root.dataset.theme = isDark ? 'light' : 'dark';
  try {
    localStorage.setItem('nexos-th', root.dataset.theme);
  } catch (error) {
    // Theme changes still apply for the current page when storage is unavailable.
  }
  render();
}

function cfg() {
  modal('Configurações', `<p><b>Aparência</b></p><button type=button class=bt onclick="theme();cl()">${ic('theme')} Alternar modo claro / escuro</button><hr><p><b>Backup dos dados</b></p><p class=mu style="color:var(--mut);font-size:13px">Seus dados ficam salvos somente neste navegador. Limpar os dados do navegador pode apagá-los: faça backups com frequência.</p><button type=button class="bt p" onclick="$('#bk').value=JSON.stringify(S);$('#bk').select()">Gerar backup (JSON)</button> <button type=button class=bt onclick="downloadBackup()">Salvar arquivo JSON</button> <button type=button class=bt onclick="cp()">Copiar</button><textarea id=bk placeholder="O backup aparece aqui. Para restaurar, cole um backup neste campo."></textarea><button type=button class=bt onclick="imp($('#bk').value)">Restaurar do texto</button> <input type=file accept=.json,application/json onchange="const f=this.files[0];if(f){const r=new FileReader();r.onload=()=>imp(r.result);r.readAsText(f)}" style="max-width:100%"><hr><button type=button class=bt onclick="rmDemo()">Remover dados de exemplo</button> <button type=button class="bt d" onclick="ask('Apagar TODOS os dados? Esta ação não pode ser desfeita. Faça um backup antes.',()=>{S={rec:[],fix:[],var:[],fixRecurring:[],inv:{}};done()},'Apagar tudo')">Apagar todos os dados</button>`, null);
}

function downloadBackup() {
  const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `nexos-backup-${today}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function cp() {
  const textarea = $('#bk');
  textarea.select();
  try {
    navigator.clipboard.writeText(textarea.value).catch(() => document.execCommand('copy'));
  } catch (error) {
    try {
      document.execCommand('copy');
    } catch (copyError) {
      // Copying is best-effort; the selected backup remains available to copy manually.
    }
  }
}

function imp(text) {
  let data;
  try {
    data = JSON.parse(text);
    if (!['rec', 'fix', 'var'].every((kind) => Array.isArray(data[kind]))) throw new Error('Invalid backup');
  } catch (error) {
    return modal('Backup inválido', '<p>O conteúdo não é um backup válido do Nexos.</p>', null);
  }
  ask('Substituir TODOS os dados atuais pelo backup? Os dados atuais serão perdidos.', () => {
    S = { rec: [], fix: [], var: [], fixRecurring: [], inv: {}, ...data };
    if (!Array.isArray(S.fixRecurring)) S.fixRecurring = [];
    if (!S.inv || typeof S.inv !== 'object') S.inv = {};
    done();
  }, 'Restaurar');
}

function rmDemo() {
  ask('Remover os dados de exemplo? Seus lançamentos serão mantidos.', () => {
    ['rec', 'fix', 'var'].forEach((kind) => S[kind] = S[kind].filter((item) => !item.demo));
    if (S.invDemo) {
      S.inv = {};
      S.invDemo = false;
    }
    done();
  }, 'Remover');
}

render();
if ('serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
