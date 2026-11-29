/* Testes de navegação e registro sem dependências externas.
   Execute na raiz do projeto: node testes/teste-navegacao.js */
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const codigo = fs.readFileSync(require('path').join(__dirname, '..', 'aplicativo.js'),'utf8');
const ouvintes = {};
const raiz = { innerHTML: '' };
const armazenamento = new Map();
const localStorage = { getItem: k => armazenamento.get(k) || null, setItem: (k,v) => armazenamento.set(k,v) };
const location = { hash:'#/inicio' };
const document = {
  activeElement:null,
  documentElement:{style:{fontSize:'18px'}},
  querySelector(selector) {
    if(selector==='#aplicativo')return raiz;
    if(selector==='.toast')return { remove(){} };
    return { focus(){} };
  },
  addEventListener(tipo,cb) { ouvintes[tipo] = cb; }
};
const window = { addEventListener(tipo,cb) { ouvintes[tipo] = cb; }, scrollTo(){} };
const history = { replaceState(_a,_b,hash){location.hash=hash;} };
const mock = { localStorage, document, window, history, location, console, Intl, Date, Math, Number, String, Array, JSON, setTimeout, clearTimeout };
vm.runInNewContext(codigo,mock,{filename:'aplicativo.js'});
function navegar(caminho) { location.hash='#/'+caminho; ouvintes.hashchange(); }
function clicar(acao, id, type) { const elemento={dataset:{action:acao,id,type}, disabled:false}; ouvintes.click({target:{closest(){return elemento;}}}); }
function clicarModal(ok) { const elemento={dataset: ok?{modalOk:'true'}:{modalClose:'true'},disabled:false}; ouvintes.click({target:{closest(){return elemento;}}}); }
function contem(texto) { assert(raiz.innerHTML.includes(texto),`Faltou na tela: ${texto}`); }
function salvo() { return JSON.parse(armazenamento.get('vivadia-prototipo-original-v1')); }

contem('O que você deseja fazer?');
for(const rota of ['medicamentos','alimentacao','exercicios','mente','calendario','mente/memoria','mente/atencao','mente/linguagem','mente/raciocinio']) {
  navegar(rota);
  assert(raiz.innerHTML.includes('<main'),`A rota ${rota} não abriu`);
}
navegar('medicamentos'); contem('Seus medicamentos');
clicar('remedio','suplemento');
assert(salvo().registros[Object.keys(salvo().registros)[0]].remedios.suplemento);
clicar('remedio','suplemento'); contem('Deseja apagar este registro?');
clicarModal(false);
assert(salvo().registros[Object.keys(salvo().registros)[0]].remedios.suplemento);
clicar('remedio','suplemento'); clicarModal(true);
assert(!salvo().registros[Object.keys(salvo().registros)[0]].remedios.suplemento);
navegar('alimentacao'); clicar('agua-adicionar');
assert.equal(salvo().registros[Object.keys(salvo().registros)[0]].agua,3);
clicar('agua-retirar'); clicarModal(true);
assert.equal(salvo().registros[Object.keys(salvo().registros)[0]].agua,2);
clicar('refeicao','almoco');
assert(salvo().registros[Object.keys(salvo().registros)[0]].refeicoes.almoco);
navegar('exercicios'); clicar('exercicio-passos','caminhada'); contem('Como fazer, em três passos:');
clicar('exercicio','caminhada');
assert(salvo().registros[Object.keys(salvo().registros)[0]].exercicios.caminhada);
navegar('mente/linguagem'); clicar('resposta','Leitura','linguagem'); contem('Muito bem!');
assert(salvo().registros[Object.keys(salvo().registros)[0]].cognitivos.linguagem);
navegar('mente/atencao'); for(const i of [0,4,6]) clicar('atencao-escolher',String(i));
contem('encontrou as três estrelas');
navegar('inicio'); clicar('dia-anterior'); contem('Consultando um dia anterior');
navegar('medicamentos'); contem('disabled title=');
clicar('ajuda'); contem('Ajuda: medicamentos'); clicarModal(false);
console.log('OK — 9 rotas, registro, confirmação, hidratação, refeições, exercícios, 2 jogos, datas e ajuda.');
