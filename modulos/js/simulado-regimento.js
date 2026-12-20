(function(){
  let questions=window.REGIMENTO_QUESTOES||[];
  const allQuestions=questions.slice();
  let current=0, correct=0, wrong=0, answered=false, wrongIds=[];
  const $=id=>document.getElementById(id);
  function updateMeta(){
    $('regimentoProgresso').textContent=`Questão ${Math.min(current+1,questions.length)} de ${questions.length}`;
    $('regimentoPlacar').textContent=`Acertos: ${correct} · Erros: ${wrong}`;
    $('regimentoBarra').style.width=`${(current/questions.length)*100}%`;
  }
  function render(){
    answered=false; const q=questions[current];
    $('regimentoResultado').hidden=true;$('regimentoPergunta').hidden=false;$('regimentoAlternativas').hidden=false;
    $('regimentoFeedback').hidden=true;$('regimentoProxima').disabled=true;
    $('regimentoPergunta').textContent=q.q;
    $('regimentoAlternativas').innerHTML='';
    q.options.forEach((option,i)=>{const b=document.createElement('button');b.type='button';b.textContent=`${String.fromCharCode(65+i)}) ${option}`;b.addEventListener('click',()=>answer(i));$('regimentoAlternativas').appendChild(b);});
    updateMeta();
  }
  function answer(index){
    if(answered)return;answered=true;const q=questions[current];const ok=index===q.answer;
    if(ok)correct++;else{wrong++;wrongIds.push(current)}
    [...$('regimentoAlternativas').children].forEach((b,i)=>{b.disabled=true;if(i===q.answer)b.classList.add('correta');else if(i===index)b.classList.add('errada')});
    const fb=$('regimentoFeedback');fb.hidden=false;
    fb.innerHTML=`<strong>${ok?'Resposta correta.':'Resposta incorreta.'}</strong><div>${q.explain}</div>`;
    $('regimentoProxima').disabled=false;$('regimentoProxima').textContent=current===questions.length-1?'Ver resultado':'Próxima questão';updateMeta();
  }
  window.iniciarSimuladoRegimento=function(){if(!questions.length){alert('Banco de questões não carregado.');return;}current=0;correct=0;wrong=0;wrongIds=[];$('simuladoRegimento').hidden=false;$('simuladoRegimento').scrollIntoView({behavior:'smooth',block:'start'});render();};
  window.proximaQuestaoRegimento=function(){if(!answered)return;if(current<questions.length-1){current++;render()}else finish()};
  function finish(){
    $('regimentoPergunta').hidden=true;$('regimentoAlternativas').hidden=true;$('regimentoFeedback').hidden=true;$('regimentoProxima').disabled=true;$('regimentoProxima').textContent='Simulado concluído';
    $('regimentoBarra').style.width='100%';$('regimentoProgresso').textContent='Simulado concluído';
    const pct=Math.round(correct/questions.length*100);const r=$('regimentoResultado');r.hidden=false;
    r.innerHTML=`<div class="regimento-resultado-card"><h3>Resultado final</h3><p><strong>${correct}</strong> acertos · <strong>${wrong}</strong> erros · <strong>${pct}%</strong> de aproveitamento.</p><p>${pct>=80?'Bom domínio do conteúdo. Mantenha revisões periódicas.':pct>=60?'Desempenho intermediário. Revise os artigos relacionados aos erros.':'Reforce a leitura da norma e refaça o treinamento após a revisão.'}</p><button class="green" type="button" id="regimentoRefazerErros" ${wrongIds.length?'':'disabled'}>Refazer questões erradas (${wrongIds.length})</button> <button type="button" onclick="reiniciarSimuladoRegimento()">Refazer as 100 questões</button></div>`;
    $('regimentoRefazerErros').addEventListener('click',()=>{const subset=wrongIds.map(i=>questions[i]);questions=subset;window.REGIMENTO_QUESTOES=subset;current=0;correct=0;wrong=0;wrongIds=[];render();});
    try{localStorage.setItem('cfc_regimento_ultimo_resultado',JSON.stringify({acertos:correct,erros:wrong,percentual:pct,data:new Date().toISOString()}))}catch(e){}
  }
  window.reiniciarSimuladoRegimento=function(){questions=allQuestions.slice();window.REGIMENTO_QUESTOES=questions;current=0;correct=0;wrong=0;wrongIds=[];render()};
  window.fecharSimuladoRegimento=function(){$('simuladoRegimento').hidden=true};
})();
