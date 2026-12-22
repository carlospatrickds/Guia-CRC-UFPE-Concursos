// Módulo independente: Biblioteca de Legislação
(function(){
 const key='cfc_estudos_legislacao_v1';
 let state={};
 try{state=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){state={};}
 const items={
  regimento:{title:'Regimento Interno do CRC-PE',src:'estudos/legislacao-cfc-crc/regimento-interno-crcpe.pdf#view=FitH'},
  codigoEtica:{title:'Decreto nº 1.171/1994 — Código de Ética',src:'estudos/etica/decreto-1171-1994-codigo-etica.pdf#view=FitH'},
  deveresEtica:{title:'Resumo — Decreto nº 1.171/1994 — Principais Deveres',src:'estudos/etica/resumo-decreto-1171-principais-deveres.pdf#view=FitH'},
  dl9295:{title:'Decreto-Lei nº 9.295/1946 — Sistema CFC/CRC',src:'estudos/legislacao-cfc-crc/decreto-lei-9295-1946.pdf#view=FitH'},
  lgpd:{title:'Lei nº 13.709/2018 — Lei Geral de Proteção de Dados Pessoais (LGPD)',src:'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm'},
  improbidade:{title:'Lei nº 8.429/1992 — Lei de Improbidade Administrativa',src:'estudos/administracao-publica/lei-8429-1992-improbidade-administrativa.pdf#view=FitH'},
  lei9784:{title:'Lei nº 9.784/1999 — Processo Administrativo Federal',src:'estudos/administracao-publica/lei-9784-1999-processo-administrativo.pdf#view=FitH'}
 };
 Object.entries({regimento:'regimentoLido',codigoEtica:'codigoEticaLido',deveresEtica:'deveresEticaLido',dl9295:'dl9295Lido',lgpd:'lgpdLido',improbidade:'improbidadeLida',lei9784:'lei9784Lida'}).forEach(([id,elId])=>{
  const check=document.getElementById(elId); if(!check)return;
  check.checked=!!state[elId];
  check.addEventListener('change',()=>{state[elId]=check.checked;localStorage.setItem(key,JSON.stringify(state));});
 });
 window.abrirNorma=function(id){
  const item=items[id];if(!item)return;
  const box=document.getElementById('leitorLegislacao');
  document.getElementById('tituloNorma').textContent=item.title;
  document.getElementById('pdfLegislacao').src=item.src;
  const desc=box.querySelector('.muted');
  if(desc)desc.textContent=id==='codigoEtica'?'PDF do Decreto nº 1.171/1994 disponibilizado para estudo dentro do painel.':id==='deveresEtica'?'Resumo dos principais deveres do servidor público, conforme o material de estudo disponibilizado.':id==='dl9295'?'PDF do Decreto-Lei nº 9.295/1946 disponibilizado para estudo dentro do painel.':id==='lgpd'?'Texto compilado oficial da LGPD, carregado do portal Planalto. É necessária conexão com a internet.':id==='improbidade'?'PDF local da Lei nº 8.429/1992, com as alterações indicadas no documento, disponibilizado para estudo dentro do painel.':id==='lei9784'?'PDF da Lei nº 9.784/1999 disponibilizado para estudo dentro do painel.':'O PDF é exibido dentro do painel. Use os controles do visualizador para navegar e pesquisar.';
  box.hidden=false;box.scrollIntoView({behavior:'smooth',block:'start'});
 };
 window.fecharNorma=function(){document.getElementById('pdfLegislacao').src='about:blank';document.getElementById('leitorLegislacao').hidden=true;};
})();
