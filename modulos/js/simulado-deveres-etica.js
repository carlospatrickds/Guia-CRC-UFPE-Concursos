(function(){
  let questions=window.DEVERES_ETICA_QUESTOES||[];
  const allQuestions=questions.slice();
  let current=0, correct=0, wrong=0, answered=false, wrongIds=[];
  const $=id=>document.getElementById(id);
  function updateMeta(){
    $('deveresProgresso').textContent=`Questão ${Math.min(current+1,questions.length)} de ${questions.length}`;
    $('deveresPlacar').textContent=`Acertos: ${correct} · Erros: ${wrong}`;
    $('deveresBarra').style.width=`${(current/questions.length)*100}%`;
  }
  function render(){
    answered=false; const q=questions[current];
    $('deveresResultado').hidden=true;$('deveresPergunta').hidden=false;$('deveresAlternativas').hidden=false;
    $('deveresFeedback').hidden=true;$('deveresProxima').disabled=true;
    $('deveresPergunta').textContent=q.q;
    $('deveresAlternativas').innerHTML='';
    q.options.forEach((option,i)=>{const b=document.createElement('button');b.type='button';b.textContent=`${String.fromCharCode(65+i)}) ${option}`;b.addEventListener('click',()=>answer(i));$('deveresAlternativas').appendChild(b);});
    updateMeta();
  }
  function answer(index){
    if(answered)return;answered=true;const q=questions[current];const ok=index===q.answer;
    if(ok)correct++;else{wrong++;wrongIds.push(current)}
    [...$('deveresAlternativas').children].forEach((b,i)=>{b.disabled=true;if(i===q.answer)b.classList.add('correta');else if(i===index)b.classList.add('errada')});
    const fb=$('deveresFeedback');fb.hidden=false;
    fb.innerHTML=`<strong>${ok?'Resposta correta.':'Resposta incorreta.'}</strong><div>${q.explain}</div><small style="display:block;margin-top:8px"><b>Referência:</b> ${q.ref}</small>`;
    $('deveresProxima').disabled=false;$('deveresProxima').textContent=current===questions.length-1?'Ver resultado':'Próxima questão';updateMeta();
  }
  window.iniciarSimuladoDeveresEtica=function(){if(!questions.length){alert('Banco de questões não carregado.');return;}current=0;correct=0;wrong=0;wrongIds=[];$('simuladoDeveresEtica').hidden=false;$('simuladoDeveresEtica').scrollIntoView({behavior:'smooth',block:'start'});render();};
  window.proximaQuestaoDeveresEtica=function(){if(!answered)return;if(current<questions.length-1){current++;render()}else finish()};
  function finish(){
    $('deveresPergunta').hidden=true;$('deveresAlternativas').hidden=true;$('deveresFeedback').hidden=true;$('deveresProxima').disabled=true;$('deveresProxima').textContent='Simulado concluído';
    $('deveresBarra').style.width='100%';$('deveresProgresso').textContent='Simulado concluído';
    const pct=Math.round(correct/questions.length*100);const r=$('deveresResultado');r.hidden=false;
    r.innerHTML=`<div class="etica-resultado-card"><h3>Resultado final</h3><p><strong>${correct}</strong> acertos · <strong>${wrong}</strong> erros · <strong>${pct}%</strong> de aproveitamento.</p><p>${pct>=80?'Bom domínio do conteúdo. Mantenha revisões periódicas.':pct>=60?'Desempenho intermediário. Revise os temas e distinções relacionados aos erros.':'Reforce a leitura da norma e refaça o treinamento após a revisão.'}</p><button class="green" type="button" id="deveresRefazerErros" ${wrongIds.length?'':'disabled'}>Refazer questões erradas (${wrongIds.length})</button> <button type="button" onclick="reiniciarSimuladoDeveresEtica()">Refazer as 100 questões</button></div>`;
    $('deveresRefazerErros').addEventListener('click',()=>{const subset=wrongIds.map(i=>questions[i]);questions=subset;window.DEVERES_ETICA_QUESTOES=subset;current=0;correct=0;wrong=0;wrongIds=[];render();});
    try{localStorage.setItem('cfc_deveres_etica_ultimo_resultado',JSON.stringify({acertos:correct,erros:wrong,percentual:pct,data:new Date().toISOString()}))}catch(e){}
  }
  window.reiniciarSimuladoDeveresEtica=function(){questions=allQuestions.slice();window.DEVERES_ETICA_QUESTOES=questions;current=0;correct=0;wrong=0;wrongIds=[];render()};
  window.fecharSimuladoDeveresEtica=function(){$('simuladoDeveresEtica').hidden=true};
})();
