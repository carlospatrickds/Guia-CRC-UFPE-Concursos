// Questões que errei: quadro de revisão por perfil, salvo em data (vai no backup).
(()=>{
const PERFIS=['Analista Administrativo','Assistente Administrativo','Contador'];
const dia=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('sv')};
const sec=document.createElement('section');sec.id='telaQuestoes';
sec.innerHTML=`<div class="card"><h2>Questões que errei</h2>
<label>Perfil <select id="qPerfil">${PERFIS.map(p=>`<option>${p}</option>`).join('')}</select></label>
<textarea id="qTexto" rows="7" placeholder="Cole aqui o texto da questão"></textarea>
<button type="button" class="green" id="qAdd">Adicionar questão</button></div><div id="qQuadro"></div>`;
document.querySelector('.exportar-fim').before(sec);
const perfil=sec.querySelector('#qPerfil'),texto=sec.querySelector('#qTexto'),quadro=sec.querySelector('#qQuadro');
const gravar=()=>localStorage.setItem(KEY,JSON.stringify(data));
const el=(tag,cls,txt)=>Object.assign(document.createElement(tag),{className:cls||'',textContent:txt||''});
function botao(rotulo,acao){const b=el('button','secondary',rotulo);b.type='button';b.onclick=acao;return b}
function cartao(q){
  const c=el('article','qcartao'),obs=el('textarea'),acoes=el('div','qacoes');
  obs.value=q.obs;obs.placeholder='Observação: por que errei?';obs.setAttribute('aria-label','Observação');
  obs.oninput=()=>{q.obs=obs.value;gravar()};
  const mudar=(revisada,quando)=>()=>{q.revisada=revisada;q.revisarEm=quando;gravar();desenhar()};
  acoes.append(q.revisada?botao('Revisar de novo amanhã',mudar(false,dia(1))):botao('Marcar como revisada',mudar(true,q.revisarEm)),
    botao('Excluir',()=>{if(confirm('Excluir esta questão?')){data.questoes=data.questoes.filter(x=>x.id!==q.id);gravar();desenhar()}}),
    el('small','',`Errada em ${q.criada.split('-').reverse().join('/')}`));
  c.append(el('div','qtexto',q.texto),obs,acoes);return c;
}
function desenhar(){
  data.questoes=data.questoes||[];
  perfil.value=data.perfil||PERFIS[0];texto.value=data.rascunho||'';
  const minhas=data.questoes.filter(q=>q.perfil===perfil.value),hoje=dia();
  quadro.replaceChildren(...[['Revisar hoje',q=>!q.revisada&&q.revisarEm<=hoje],['Revisar amanhã',q=>!q.revisada&&q.revisarEm>hoje],['Revisadas',q=>q.revisada]].map(([nome,f])=>{
    const lista=minhas.filter(f),col=el('div','card qcoluna');
    col.append(el('h3','',`${nome} (${lista.length})`),...lista.map(cartao));return col;
  }));
}
perfil.onchange=()=>{data.perfil=perfil.value;gravar();desenhar()};
texto.oninput=()=>{data.rascunho=texto.value;gravar()};
sec.querySelector('#qAdd').onclick=()=>{
  if(!texto.value.trim())return alert('Cole o texto da questão antes de adicionar.');
  data.questoes.push({id:Date.now(),perfil:perfil.value,texto:texto.value.trim(),obs:'',criada:dia(),revisarEm:dia(1),revisada:false});
  data.rascunho='';gravar();desenhar();
};
window.renderQuestoes=desenhar;
const alternar=()=>{sec.hidden=location.hash!=='#questoes';if(!sec.hidden)desenhar()};
addEventListener('hashchange',alternar);desenhar();alternar();
})();
