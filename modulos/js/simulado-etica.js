(function(){
  let questions=window.CODIGO_ETICA_QUESTOES||[];
  const allQuestions=questions.slice();
  let current=0, correct=0, wrong=0, answered=false, wrongIds=[];
  const $=id=>document.getElementById(id);
  function updateMeta(){
    $('eticaProgresso').textContent=`Questão ${Math.min(current+1,questions.length)} de ${questions.length}`;
    $('eticaPlacar').textContent=`Acertos: ${correct} · Erros: ${wrong}`;
    $('eticaBarra').style.width=`${(current/questions.length)*100}%`;
  }
  function render(){
    answered=false; const q=questions[current];
    $('eticaResultado').hidden=true;$('eticaPergunta').hidden=false;$('eticaAlternativas').hidden=false;
    $('eticaFeedback').hidden=true;$('eticaProxima').disabled=true;
    $('eticaPergunta').textContent=q.q;
    $('eticaAlternativas').innerHTML='';
    q.options.forEach((option,i)=>{const b=document.createElement('button');b.type='button';b.textContent=`${String.fromCharCode(65+i)}) ${option}`;b.addEventListener('click',()=>answer(i));$('eticaAlternativas').appendChild(b);});
    updateMeta();
  }
  function answer(index){
    if(answered)return;answered=true;const q=questions[current];const ok=index===q.answer;
    if(ok)correct++;else{wrong++;wrongIds.push(current)}
    [...$('eticaAlternativas').children].forEach((b,i)=>{b.disabled=true;if(i===q.answer)b.classList.add('correta');else if(i===index)b.classList.add('errada')});
    const fb=$('eticaFeedback');fb.hidden=false;
    fb.innerHTML=`<strong>${ok?'Resposta correta.':'Resposta incorreta.'}</strong><div>${q.explain}</div>`;
    $('eticaProxima').disabled=false;$('eticaProxima').textContent=current===questions.length-1?'Ver resultado':'Próxima questão';updateMeta();
  }
  window.iniciarSimuladoEtica=function(){if(!questions.length){alert('Banco de questões não carregado.');return;}current=0;correct=0;wrong=0;wrongIds=[];$('simuladoEtica').hidden=false;$('simuladoEtica').scrollIntoView({behavior:'smooth',block:'start'});render();};
  window.proximaQuestaoEtica=function(){if(!answered)return;if(current<questions.length-1){current++;render()}else finish()};
  function finish(){
    $('eticaPergunta').hidden=true;$('eticaAlternativas').hidden=true;$('eticaFeedback').hidden=true;$('eticaProxima').disabled=true;$('eticaProxima').textContent='Simulado concluído';
    $('eticaBarra').style.width='100%';$('eticaProgresso').textContent='Simulado concluído';
    const pct=Math.round(correct/questions.length*100);const r=$('eticaResultado');r.hidden=false;
    r.innerHTML=`<div class="etica-resultado-card"><h3>Resultado final</h3><p><strong>${correct}</strong> acertos · <strong>${wrong}</strong> erros · <strong>${pct}%</strong> de aproveitamento.</p><p>${pct>=80?'Bom domínio do conteúdo. Mantenha revisões periódicas.':pct>=60?'Desempenho intermediário. Revise os artigos relacionados aos erros.':'Reforce a leitura da norma e refaça o treinamento após a revisão.'}</p><button class="green" type="button" id="eticaRefazerErros" ${wrongIds.length?'':'disabled'}>Refazer questões erradas (${wrongIds.length})</button> <button type="button" onclick="reiniciarSimuladoEtica()">Refazer as 100 questões</button></div>`;
    $('eticaRefazerErros').addEventListener('click',()=>{const subset=wrongIds.map(i=>questions[i]);questions=subset;window.CODIGO_ETICA_QUESTOES=subset;current=0;correct=0;wrong=0;wrongIds=[];render();});
    try{localStorage.setItem('cfc_etica_ultimo_resultado',JSON.stringify({acertos:correct,erros:wrong,percentual:pct,data:new Date().toISOString()}))}catch(e){}
  }
  window.reiniciarSimuladoEtica=function(){questions=allQuestions.slice();window.CODIGO_ETICA_QUESTOES=questions;current=0;correct=0;wrong=0;wrongIds=[];render()};
  window.fecharSimuladoEtica=function(){$('simuladoEtica').hidden=true};
})();
