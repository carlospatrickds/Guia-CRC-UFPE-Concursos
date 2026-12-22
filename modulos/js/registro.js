// Registro: a disciplina depende do concurso, e o tópico depende da disciplina.
(()=>{
const $=id=>document.getElementById(id), exam=$('exam');
const limpo=t=>t.replace(/^[\d.]+\s+/,'').trim();
const nome=d=>d.querySelector(':scope>summary .summary-title>span, :scope>summary span').textContent.trim();
const rotulo=t=>[...t.querySelector('label').childNodes].filter(n=>n.nodeName!=='SMALL').map(n=>n.textContent).join('').trim();
const grupos=p=>[...document.querySelectorAll(`details[data-group^="${p}|"]`)];
// tópicos de um bloco: os itens marcáveis ou, se não houver, os próprios subgrupos
const itens=d=>{const t=[...d.querySelectorAll('.topic')].map(rotulo);return t.length?t:[...d.querySelectorAll('details.subgroup')].map(nome)};
function edital(prefixo){
  const out=new Map();
  const add=(disc,grupo,lista)=>{if(!out.has(disc))out.set(disc,[]);out.get(disc).push([grupo,lista])};
  grupos(prefixo).forEach(g=>{
    const n=nome(g), subs=[...g.querySelectorAll('details.subgroup')];
    if(/básicos|complementares/i.test(n))subs.forEach(s=>add(limpo(nome(s)),'',itens(s)));
    else if(/específicos/i.test(n))subs.forEach(s=>prefixo==='CONTADOR_U'?add('Conhecimentos específicos',nome(s),itens(s)):add(limpo(nome(s)),'',itens(s)));
    else if(/Atualidades/i.test(n))subs.forEach(s=>add('Atualidades',nome(s),itens(s)));
    else add(limpo(n.split(' · ')[0]),'',itens(g));
  });
  return out;
}
function ufpeAdm(){
  // específicos do Administrador + parte comum do edital UFPE (listada junto ao Contador)
  const out=new Map([['Administração (específicos)',grupos('UFPE').map(g=>[nome(g),itens(g)])]]);
  edital('CONTADOR_U').forEach((v,k)=>{if(!/Contador|específicos|Contabil|Prestação|Responsabilidade|Análise|orçamento/i.test(k))out.set(k,v)});
  return out;
}
const CONCURSOS={
  'UFPE':ufpeAdm,
  'CRC-PE — Analista Administrativo':()=>edital('CRC'),
  'CRC-PE — Assistente Administrativo':()=>edital('ASSISTENTE'),
  'UFPE — Contador':()=>edital('CONTADOR_U'),
  'CRC-PE — Contador':()=>edital('CONTADOR_C'),
  'Revisão integrada':()=>new Map([...document.querySelectorAll('#shared details')].map(d=>[nome(d),[['',itens(d)]]]))
};
const select=id=>{const s=document.createElement('select');s.id=id;s.style.width='100%';$(id).replaceWith(s);return s};
const disc=select('subject'), top=select('topic');
['UFPE — Contador','CRC-PE — Contador'].forEach(n=>exam.add(new Option(n),exam.options.length-1));
let mapa;
function topicos(){
  top.replaceChildren(new Option(disc.value?'Selecione o tópico':'Escolha a disciplina primeiro',''));
  (mapa.get(disc.value)||[]).forEach(([grupo,lista])=>{
    const alvo=grupo?top.appendChild(Object.assign(document.createElement('optgroup'),{label:grupo})):top;
    lista.forEach(t=>alvo.appendChild(new Option(t)));
  });
  top.disabled=!disc.value;
}
function disciplinas(){
  mapa=CONCURSOS[exam.value]();
  disc.replaceChildren(new Option('Selecione a disciplina',''),...[...mapa.keys()].map(k=>new Option(k)));
  topicos();
}
exam.addEventListener('change',disciplinas);disc.addEventListener('change',topicos);disciplinas();
})();
