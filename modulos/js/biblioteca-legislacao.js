// Módulo independente: Biblioteca de Legislação

(function(){
 const key='cfc_estudos_legislacao_v1';
 const state=JSON.parse(localStorage.getItem(key)||'{}');
 const check=document.getElementById('regimentoLido');
 if(check){check.checked=!!state.regimentoLido;check.addEventListener('change',()=>{state.regimentoLido=check.checked;localStorage.setItem(key,JSON.stringify(state));});}
 window.abrirNorma=function(id){
  if(id!=='regimento')return;
  const box=document.getElementById('leitorLegislacao');
  document.getElementById('tituloNorma').textContent='Regimento Interno do CRC-PE';
  document.getElementById('pdfLegislacao').src='estudos/legislacao-cfc-crc/regimento-interno-crcpe.pdf#view=FitH';
  box.hidden=false;box.scrollIntoView({behavior:'smooth',block:'start'});
 };
 window.fecharNorma=function(){document.getElementById('pdfLegislacao').src='about:blank';document.getElementById('leitorLegislacao').hidden=true;};
})();

