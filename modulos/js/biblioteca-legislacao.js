// Módulo independente: Biblioteca de Legislação
(function(){
 const key='cfc_estudos_legislacao_v1';
 let state={};
 try{state=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){state={};}
 const items={
  regimento:{title:'Regimento Interno do CRC-PE',src:'estudos/legislacao-cfc-crc/regimento-interno-crcpe.pdf#view=FitH'},
  codigoEtica:{title:'Decreto nº 1.171/1994 — Código de Ética',src:'https://www.planalto.gov.br/ccivil_03/decreto/d1171.htm'}
 };
 Object.entries({regimento:'regimentoLido',codigoEtica:'codigoEticaLido'}).forEach(([id,elId])=>{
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
  if(desc)desc.textContent=id==='codigoEtica'?'Texto oficial do Portal da Legislação — Presidência da República. A visualização depende de conexão com a internet.':'O PDF é exibido dentro do painel. Use os controles do visualizador para navegar e pesquisar.';
  box.hidden=false;box.scrollIntoView({behavior:'smooth',block:'start'});
 };
 window.fecharNorma=function(){document.getElementById('pdfLegislacao').src='about:blank';document.getElementById('leitorLegislacao').hidden=true;};
})();
