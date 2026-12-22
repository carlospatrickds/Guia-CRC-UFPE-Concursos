// Organiza o painel em telas. Só muda de lugar o que já existe na página.
(()=>{
const main=document.querySelector('main'), bar=document.querySelector('.tabs');
const q=s=>document.querySelector(s), topicos=q('#search').closest('section');
const TELAS=[['inicio','Início'],['topicos','Tópicos',['ufpe','crc','assistente','contador','shared']],['quadrix','Quadrix',['quadrix','quadrixRadarPanel']],['biblioteca','Biblioteca',['estudosBiblioteca']],['registro','Registro'],['questoes','Questões'],['revisao','Questões que errei'],['evolucao','Evolução',['evolution']],['plano','Plano',['strategy']]];
const btn=id=>[...bar.querySelectorAll('button')].find(b=>b.getAttribute('onclick').includes(`'${id}'`));
const panels=[...document.querySelectorAll('.exam-panel')];
const registro=[q('#date').closest('section'),q('#history').closest('section')];
const grid=q('main .grid'), aviso=registro[1].nextElementSibling;
const nav=document.createElement('nav');nav.className='telas';nav.setAttribute('aria-label','Telas');
nav.innerHTML=TELAS.map(([id,n])=>`<a href="#${id}">${n}</a>`).join('');
main.prepend(nav);
main.append(grid,...(aviso?.matches('section')?[aviso]:[]),bar,topicos,...panels,...registro);
const inicio=[grid,...(aviso?.matches('section')?[aviso]:[])];
function mostrar(){
  const [id,,abas=[]]=TELAS.find(t=>'#'+t[0]===location.hash)||TELAS[0];
  nav.querySelectorAll('a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+id));
  inicio.forEach(e=>e.hidden=id!=='inicio');
  registro.forEach(e=>e.hidden=id!=='registro');
  const revisao=q('#telaRevisaoQuestoes');if(revisao)revisao.hidden=id!=='revisao';
  // busca só em Tópicos; abas só onde há mais de uma opção
  topicos.hidden=id!=='topicos';
  bar.hidden=id==='quadrix'||abas.length<2;
  bar.querySelectorAll('button').forEach(x=>x.hidden=!abas.some(a=>x===btn(a)));
  panels.forEach(p=>p.hidden=!abas.includes(p.id));
  if(abas.length){const atual=abas.find(a=>q('#'+a).classList.contains('active'))||abas[0];btn(atual).click()}
  rx.hidden=id!=='quadrix';
  if(id==='quadrix')abrirRx(rxAtual);
  if(id==='registro')renderHistory();
  scrollTo(0,0);
}
// Quadrix: um botão de raio-X por disciplina; sem conteúdo (null) fica cinza
const RX=[['Português','quadrixPortuguese'],['Matemática','quadrix'],['Raciocínio Lógico','quadrixLogic'],['Informática','quadrixInformatics'],['Administração','quadrixAdministration'],['Analista Administrativo','quadrixCrcAnalyst'],['Contabilidade','quadrixAccounting'],['Legislação e Ética',null],['Atualidades',null]];
let rxAtual='quadrixPortuguese';
const rx=document.createElement('div');rx.className='rx';rx.hidden=true;
rx.innerHTML=RX.map(([n,id])=>`<button type="button" ${id?`data-rx="${id}"`:'disabled title="Ainda sem raio-X"'}>RX ${n}</button>`).join('');
bar.after(rx);
function abrirRx(id){
  rxAtual=id;
  const painel=id==='quadrix'?'quadrix':'quadrixRadarPanel';
  btn(painel).click();
  panels.forEach(p=>p.hidden=p.id!==painel);
  q('#radarFilter').hidden=true;
  document.querySelectorAll('#quadrixRadarPanel .radar-section').forEach(a=>{a.hidden=a.id!==id;a.style.display=''});
  rx.querySelectorAll('[data-rx]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.rx===id));
}
rx.addEventListener('click',e=>{if(e.target.dataset.rx)abrirRx(e.target.dataset.rx)});
addEventListener('hashchange',mostrar);mostrar();
})();
// Botão de backup no fim de todas as telas
document.querySelector('main').insertAdjacentHTML('beforeend','<div class="exportar-fim"><button type="button" onclick="exportJSON()">Exportar backup (.json)</button></div>');
