// Organiza o painel em telas. Só muda de lugar o que já existe na página.
(()=>{
const main=document.querySelector('main'), bar=document.querySelector('.tabs');
const q=s=>document.querySelector(s), topicos=q('#search').closest('section');
const TELAS=[['inicio','Início'],['topicos','Tópicos',['ufpe','crc','assistente','contador','shared']],['quadrix','Quadrix',['quadrix','quadrixRadarPanel']],['biblioteca','Biblioteca',['estudosBiblioteca']],['registro','Registro'],['evolucao','Evolução',['evolution']],['plano','Plano',['strategy']]];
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
  // busca só em Tópicos; abas só onde há mais de uma opção
  topicos.hidden=id!=='topicos';
  bar.hidden=abas.length<2;
  bar.querySelectorAll('button').forEach(x=>x.hidden=!abas.some(a=>x===btn(a)));
  panels.forEach(p=>p.hidden=!abas.includes(p.id));
  if(abas.length){const atual=abas.find(a=>q('#'+a).classList.contains('active'))||abas[0];btn(atual).click()}
  if(id==='registro')renderHistory();
  scrollTo(0,0);
}
addEventListener('hashchange',mostrar);mostrar();
})();
