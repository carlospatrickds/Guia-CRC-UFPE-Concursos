// Catálogo de questões por disciplina e subtema + quadro pessoal de questões erradas.
(()=>{
const PERFIS=['Analista Administrativo','Assistente Administrativo','Contador'];
const dia=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('sv')};
const sec=document.createElement('section');sec.id='telaQuestoes';
sec.innerHTML=`
<div class="card qcatalogo">
  <div class="qcatalogo-head"><div><span class="tag">BANCO DE QUESTÕES</span><h2>Questões por disciplina</h2><p class="muted">Filtre por disciplina, subtema ou dispositivo legal. Use a busca para localizar palavras, artigos e assuntos específicos.</p></div><div class="qcatalogo-total" id="qTotalGeral"></div></div>
  <div class="qfiltros">
    <div class="field"><label for="qDisciplina">Disciplina</label><select id="qDisciplina"><option value="">Todas as disciplinas</option></select></div>
    <div class="field"><label for="qSubtopico">Subtópico / dispositivo</label><select id="qSubtopico"><option value="">Todos os subtópicos</option></select></div>
    <div class="field qbusca"><label for="qBusca">Busca rápida</label><input id="qBusca" type="search" placeholder="Pesquisar assunto, artigo ou palavra-chave…"></div>
  </div>
  <div class="qcatalogo-resumo"><span id="qResultadoContagem" aria-live="polite"></span><button type="button" class="secondary" id="qLimparFiltros">Limpar filtros</button></div>
  <div id="qListaCatalogo" class="qlista-catalogo"></div>
</div>
<div class="qsubtabs" role="tablist" aria-label="Organização das questões pessoais"><button type="button" class="active" id="qTabCadastro" role="tab" aria-selected="true">Questões que errei</button><button type="button" id="qTabRevisar" role="tab" aria-selected="false">Questões a revisar</button><button type="button" id="qTabArquivadas" role="tab" aria-selected="false">Questões arquivadas</button></div>
<div id="qPainelCadastro">
<div class="card qcadastro-card"><div class="qcadastro-heading"><div><span class="tag">REGISTRO PESSOAL</span><h2>Questões que errei</h2><p class="muted">Guarde questões importantes para organizar seus estudos e revisar depois.</p></div></div>
<div class="row qregistro-campos"><div class="field"><label for="qPerfil">Perfil do concurso</label><select id="qPerfil">${PERFIS.map(p=>`<option>${p}</option>`).join('')}</select></div></div>
<div class="field qtexto-campo"><label for="qTexto">Enunciado da questão</label><textarea id="qTexto" rows="6" placeholder="Cole ou digite aqui o enunciado completo, incluindo alternativas e informações relevantes..."></textarea><small>Você poderá classificar a questão por disciplina e tema antes de salvar.</small></div>
<div class="qcadastro-acoes"><button type="button" class="green" id="qAdd">Adicionar questão</button></div>
<div id="qMetadados" class="qmetadados" hidden>
 <p class="muted">Antes de salvar, classifique a questão para facilitar a localização posterior.</p>
 <div class="row">
  <div class="field"><label for="qNovaDisciplina">Disciplina</label><select id="qNovaDisciplina"><option value="">Selecione a disciplina</option></select></div>
  <div class="field"><label for="qNovoTema">Tema / subtópico</label><input id="qNovoTema" type="text" maxlength="120" placeholder="Ex.: Competência e delegação"></div>
 </div>
 <div class="toolbar"><button type="button" class="green" id="qConfirmar">Salvar questão</button><button type="button" class="secondary" id="qCancelar">Cancelar</button></div>
</div></div>
</div>
<div id="qPainelRevisar" hidden>
<div class="card qminhas-filtros"><h3>Buscar nas minhas questões</h3><div class="qfiltros qfiltros-pessoais">
 <div class="field"><label for="qFiltroDisciplinaPessoal">Disciplina</label><select id="qFiltroDisciplinaPessoal"><option value="">Todas as disciplinas</option></select></div>
 <div class="field"><label for="qFiltroTemaPessoal">Tema / subtópico</label><select id="qFiltroTemaPessoal"><option value="">Todos os temas</option></select></div>
 <div class="field"><label for="qBuscaPessoal">Busca rápida</label><input id="qBuscaPessoal" type="search" placeholder="Buscar no texto ou nas observações…"></div>
 </div><button type="button" class="secondary" id="qLimparPessoais">Limpar filtros</button></div><div id="qQuadro"></div></div><div id="qPainelArquivadas" hidden><div class="card qminhas-filtros"><h3>Buscar nas questões arquivadas</h3><div class="qfiltros qfiltros-pessoais"><div class="field"><label for="qFiltroDisciplinaArquivada">Disciplina</label><select id="qFiltroDisciplinaArquivada"><option value="">Todas as disciplinas</option></select></div><div class="field"><label for="qFiltroTemaArquivada">Tema / subtópico</label><select id="qFiltroTemaArquivada"><option value="">Todos os temas</option></select></div><div class="field"><label for="qBuscaArquivada">Busca rápida</label><input id="qBuscaArquivada" type="search" placeholder="Buscar no texto ou nas observações…"></div></div><button type="button" class="secondary" id="qLimparArquivadas">Limpar filtros</button></div><div id="qQuadroArquivadas"></div></div>`;
document.querySelector('.exportar-fim').before(sec);
const areaPessoal=document.createElement('section');areaPessoal.id='telaRevisaoQuestoes';areaPessoal.hidden=true;
while(sec.children.length>1)areaPessoal.append(sec.children[1]);
sec.after(areaPessoal);
const perfil=document.querySelector('#qPerfil'),texto=document.querySelector('#qTexto'),quadro=document.querySelector('#qQuadro');
const metadados=document.querySelector('#qMetadados'),novaDisciplina=document.querySelector('#qNovaDisciplina'),novoTema=document.querySelector('#qNovoTema');
const filtroDiscP=document.querySelector('#qFiltroDisciplinaPessoal'),filtroTemaP=document.querySelector('#qFiltroTemaPessoal'),buscaP=document.querySelector('#qBuscaPessoal');
const filtroDiscA=document.querySelector('#qFiltroDisciplinaArquivada'),filtroTemaA=document.querySelector('#qFiltroTemaArquivada'),buscaA=document.querySelector('#qBuscaArquivada');
const painelCadastro=document.querySelector('#qPainelCadastro'),painelRevisar=document.querySelector('#qPainelRevisar'),painelArquivadas=document.querySelector('#qPainelArquivadas'),quadroArquivadas=document.querySelector('#qQuadroArquivadas');
const tabCadastro=document.querySelector('#qTabCadastro'),tabRevisar=document.querySelector('#qTabRevisar'),tabArquivadas=document.querySelector('#qTabArquivadas');
const disciplina=document.querySelector('#qDisciplina'),subtopico=document.querySelector('#qSubtopico'),busca=document.querySelector('#qBusca'),lista=document.querySelector('#qListaCatalogo');
const gravar=()=>localStorage.setItem(KEY,JSON.stringify(data));
const el=(tag,cls,txt)=>Object.assign(document.createElement(tag),{className:cls||'',textContent:txt||''});
function botao(rotulo,acao){const b=el('button','secondary',rotulo);b.type='button';b.onclick=acao;return b}

const leiCapitulos=[
 [2,'Capítulo I — Disposições gerais'],[3,'Capítulo II — Direitos dos administrados'],[4,'Capítulo III — Deveres do administrado'],[8,'Capítulo IV — Início do processo'],[10,'Capítulo V — Interessados'],[17,'Capítulo VI — Competência'],[21,'Capítulo VII — Impedimentos e suspeição'],[25,'Capítulo VIII — Forma, tempo e lugar dos atos'],[28,'Capítulo IX — Comunicação dos atos'],[47,'Capítulo X — Instrução'],[49,'Capítulo XI — Dever de decidir'],[49.7,'Capítulo XI-A — Decisão coordenada'],[50,'Capítulo XII — Motivação'],[52,'Capítulo XIII — Desistência e extinção'],[55,'Capítulo XIV — Anulação, revogação e convalidação'],[65,'Capítulo XV — Recurso administrativo e revisão'],[67,'Capítulo XVI — Prazos'],[68,'Capítulo XVII — Sanções'],[70,'Capítulo XVIII — Disposições finais']
];
function artigo(ref){const m=String(ref||'').match(/Art\.\s*(\d+)(?:-A)?/i);return m?Number(m[1]):0}
function leiSub(ref){const a=artigo(ref);let cap='Lei nº 9.784/1999 — outros dispositivos';for(const [lim,nome] of leiCapitulos){if(a<=lim){cap=nome;break}}if(String(ref).includes('49-A')||String(ref).includes('49-B')||String(ref).includes('49-C')||String(ref).includes('49-D')||String(ref).includes('49-E')||String(ref).includes('49-F')||String(ref).includes('49-G'))cap='Capítulo XI-A — Decisão coordenada';return `${cap} · ${ref||'Sem referência'}`}
const fontes=[
 {key:'REGIMENTO_QUESTOES',nome:'Regimento Interno do CRC-PE',grupo:'Sistema CFC/CRC',dados:()=>window.REGIMENTO_QUESTOES||[],sub:q=>q.ref||'Dispositivo não identificado'},
 {key:'CODIGO_ETICA_QUESTOES',nome:'Decreto nº 1.171/1994 — Código de Ética',grupo:'Ética na Administração Pública',dados:()=>window.CODIGO_ETICA_QUESTOES||[],sub:q=>q.ref||'Dispositivo não identificado'},
 {key:'DEVERES_ETICA_QUESTOES',nome:'Decreto nº 1.171/1994 — Principais Deveres',grupo:'Ética na Administração Pública',dados:()=>window.DEVERES_ETICA_QUESTOES||[],sub:q=>{const s=String(q.ref||'');return s.includes(';')?s.split(';').slice(1).join(';').trim():s||'Resumo — Capítulo I, Seção II'}},
 {key:'DL9295_QUESTOES',nome:'Decreto-Lei nº 9.295/1946',grupo:'Legislação profissional contábil',dados:()=>window.DL9295_QUESTOES||[],sub:q=>q.ref||'Dispositivo não identificado'},
 {key:'LEI9784_QUESTOES',nome:'Lei nº 9.784/1999 — Processo Administrativo Federal',grupo:'Administração Pública',dados:()=>window.LEI9784_QUESTOES||[],sub:q=>leiSub(q.ref)}
];
const catalogo=fontes.flatMap(f=>f.dados().map((q,i)=>({id:`${f.key}-${i}`,disciplina:f.nome,grupo:f.grupo,subtopico:f.sub(q),q,index:i}))); 
function iniciarFiltros(){
 const nomes=[...new Set(catalogo.map(x=>x.disciplina))];disciplina.innerHTML='<option value="">Todas as disciplinas</option>'+nomes.map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('');
 atualizarSubtopicos();
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function atualizarSubtopicos(){const d=disciplina.value;const itens=[...new Set(catalogo.filter(x=>!d||x.disciplina===d).map(x=>x.subtopico))].sort((a,b)=>a.localeCompare(b,'pt-BR'));const anterior=subtopico.value;subtopico.innerHTML='<option value="">Todos os subtópicos</option>'+itens.map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join('');if(itens.includes(anterior))subtopico.value=anterior;}
function renderCatalogo(){
 const d=disciplina.value,s=subtopico.value,t=busca.value.trim().toLocaleLowerCase('pt-BR');
 const resultados=catalogo.filter(x=>(!d||x.disciplina===d)&&(!s||x.subtopico===s)&&(!t||[x.disciplina,x.subtopico,x.q.q,x.q.ref,...(x.q.options||[])].join(' ').toLocaleLowerCase('pt-BR').includes(t)));
 document.querySelector('#qResultadoContagem').textContent=`${resultados.length} de ${catalogo.length} questões encontradas`;
 if(!resultados.length){lista.replaceChildren(el('p','muted','Nenhuma questão corresponde aos filtros.'));return}
 const frag=document.createDocumentFragment();let ultima='';
 resultados.forEach(x=>{
  if(!d&&x.disciplina!==ultima){ultima=x.disciplina;const grupo=el('h3','qgrupo-titulo',x.disciplina);frag.append(grupo)}
  const card=el('article','qitem');const cab=el('div','qitem-meta',`${x.subtopico} · Questão ${x.index+1}`);const enunciado=el('p','qitem-enunciado',x.q.q);const detalhes=document.createElement('details');detalhes.className='qitem-detalhes';const sum=el('summary','','Ver alternativas, resposta e justificativa');const op=el('ol','qitem-opcoes');(x.q.options||[]).forEach((o,i)=>op.append(el('li','',`${'ABCDE'[i]}) ${o}`)));const resp=el('p','qitem-resposta',`Resposta: ${'ABCDE'[x.q.answer]||'—'} · ${x.q.ref||'Referência não informada'}`);const expl=el('p','qitem-explicacao',x.q.explain||'Justificativa não cadastrada.');detalhes.append(sum,op,resp,expl);card.append(cab,enunciado,detalhes);frag.append(card);
 });lista.replaceChildren(frag);
}
disciplina.onchange=()=>{atualizarSubtopicos();renderCatalogo()};subtopico.onchange=renderCatalogo;busca.oninput=renderCatalogo;
document.querySelector('#qLimparFiltros').onclick=()=>{disciplina.value='';atualizarSubtopicos();subtopico.value='';busca.value='';renderCatalogo()};
document.querySelector('#qTotalGeral').textContent=`${catalogo.length} questões cadastradas`;
iniciarFiltros();renderCatalogo();

function cartao(q,arquivada=false){const c=el('article','qcartao'),obs=el('textarea'),acoes=el('div','qacoes');
 obs.value=q.obs||'';obs.placeholder='Observação: por que errei?';obs.setAttribute('aria-label','Observação');obs.oninput=()=>{q.obs=obs.value;gravar()};
 const meta=el('div','qregistro-meta',`${q.disciplina||'Disciplina não informada'} · ${q.tema||'Tema não informado'} · ${q.perfil||PERFIS[0]}`);
 const mover=()=>{q.arquivada=true;q.arquivadaEm=dia();gravar();desenhar()};
 const restaurar=()=>{q.arquivada=false;delete q.arquivadaEm;gravar();desenhar()};
 if(arquivada){acoes.append(botao('Restaurar para revisão',restaurar),botao('Excluir definitivamente',()=>{if(confirm('Excluir definitivamente esta questão arquivada? Esta ação não poderá ser desfeita.')){data.questoes=data.questoes.filter(x=>x.id!==q.id);gravar();desenhar()}}),el('small','',`Arquivada em ${(q.arquivadaEm||dia()).split('-').reverse().join('/')}`));}
 else {const mudar=(revisada,quando)=>()=>{q.revisada=revisada;q.revisarEm=quando;gravar();desenhar()};
 acoes.append(q.revisada?botao('Revisar de novo amanhã',mudar(false,dia(1))):botao('Marcar como revisada',mudar(true,q.revisarEm||dia(1))),botao('Arquivar',()=>{if(confirm('Mover esta questão para Questões arquivadas?'))mover()}),el('small','',`Registrada em ${(q.criada||dia()).split('-').reverse().join('/')}`));}
 c.append(meta,el('div','qtexto',q.texto),obs,acoes);return c}
function preencherFiltrosArquivados(){
 const registros=(data.questoes||[]).filter(q=>q.arquivada),ds=[...new Set(registros.map(q=>q.disciplina).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 const dAtual=filtroDiscA.value,tAtual=filtroTemaA.value;
 filtroDiscA.innerHTML='<option value="">Todas as disciplinas</option>'+ds.map(d=>`<option value="${esc(d)}">${esc(d)}</option>`).join('');if(ds.includes(dAtual))filtroDiscA.value=dAtual;
 const ts=[...new Set(registros.filter(q=>!filtroDiscA.value||q.disciplina===filtroDiscA.value).map(q=>q.tema).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 filtroTemaA.innerHTML='<option value="">Todos os temas</option>'+ts.map(t=>`<option value="${esc(t)}">${esc(t)}</option>`).join('');if(ts.includes(tAtual))filtroTemaA.value=tAtual;
}
function desenharArquivadas(){
 preencherFiltrosArquivados();const termo=buscaA.value.trim().toLocaleLowerCase('pt-BR'),fd=filtroDiscA.value,ft=filtroTemaA.value;
 const itens=(data.questoes||[]).filter(q=>q.arquivada&&(!fd||q.disciplina===fd)&&(!ft||q.tema===ft)&&(!termo||[q.texto,q.obs,q.disciplina,q.tema,q.perfil].join(' ').toLocaleLowerCase('pt-BR').includes(termo)));
 const col=el('div','card qcoluna');col.append(el('h3','',`Questões arquivadas (${itens.length})`),...itens.map(q=>cartao(q,true)));if(!itens.length)col.append(el('p','muted','Nenhuma questão arquivada corresponde aos filtros.'));quadroArquivadas.replaceChildren(col);
}
function alternarAba(aba){
 const cadastro=aba==='cadastro',revisar=aba==='revisar',arquivadas=aba==='arquivadas';
 painelCadastro.hidden=!cadastro;painelRevisar.hidden=!revisar;painelArquivadas.hidden=!arquivadas;
 [[tabCadastro,cadastro],[tabRevisar,revisar],[tabArquivadas,arquivadas]].forEach(([tab,ativa])=>{tab.classList.toggle('active',ativa);tab.setAttribute('aria-selected',String(ativa))});
 if(revisar)desenhar();if(arquivadas)desenharArquivadas();
}
tabCadastro.onclick=()=>alternarAba('cadastro');tabRevisar.onclick=()=>alternarAba('revisar');tabArquivadas.onclick=()=>alternarAba('arquivadas');
function prepararFiltrosPessoais(){
 const registros=(data.questoes||[]).filter(q=>!q.arquivada),ds=[...new Set(registros.map(q=>q.disciplina).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 const atualD=filtroDiscP.value,atualT=filtroTemaP.value;
 filtroDiscP.innerHTML='<option value="">Todas as disciplinas</option>'+ds.map(d=>`<option value="${esc(d)}">${esc(d)}</option>`).join('');
 if(ds.includes(atualD))filtroDiscP.value=atualD;
 const ts=[...new Set(registros.filter(q=>!filtroDiscP.value||q.disciplina===filtroDiscP.value).map(q=>q.tema).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 filtroTemaP.innerHTML='<option value="">Todos os temas</option>'+ts.map(t=>`<option value="${esc(t)}">${esc(t)}</option>`).join('');if(ts.includes(atualT))filtroTemaP.value=atualT;
}
function desenhar(){
 data.questoes=data.questoes||[];perfil.value=data.perfil||PERFIS[0];texto.value=data.rascunho||'';prepararFiltrosPessoais();
 const termo=buscaP.value.trim().toLocaleLowerCase('pt-BR'),fd=filtroDiscP.value,ft=filtroTemaP.value;
 const minhas=data.questoes.filter(q=>!q.arquivada&&q.perfil===perfil.value&&(!fd||q.disciplina===fd)&&(!ft||q.tema===ft)&&(!termo||[q.texto,q.obs,q.disciplina,q.tema].join(' ').toLocaleLowerCase('pt-BR').includes(termo))),hoje=dia();
 quadro.replaceChildren(...[['Revisar hoje',q=>!q.revisada&&(q.revisarEm||hoje)<=hoje],['Revisar amanhã',q=>!q.revisada&&(q.revisarEm||hoje)>hoje],['Revisadas',q=>q.revisada]].map(([nome,f])=>{const itens=minhas.filter(f),col=el('div','card qcoluna');col.append(el('h3','',`${nome} (${itens.length})`),...itens.map(q=>cartao(q,false)));return col}));
}
perfil.onchange=()=>{data.perfil=perfil.value;gravar();desenhar()};texto.oninput=()=>{data.rascunho=texto.value;gravar()};
document.querySelector('#qAdd').onclick=()=>{
 if(!texto.value.trim())return alert('Cole o texto da questão antes de adicionar.');
 const ds=[...new Set(catalogo.map(x=>x.disciplina))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 novaDisciplina.innerHTML='<option value="">Selecione a disciplina</option>'+ds.map(d=>`<option value="${esc(d)}">${esc(d)}</option>`).join('')+'<option value="Outra disciplina">Outra disciplina</option>';
 metadados.hidden=false;metadados.scrollIntoView({behavior:'smooth',block:'nearest'});novaDisciplina.focus();
};
document.querySelector('#qConfirmar').onclick=()=>{
 const d=novaDisciplina.value,t=novoTema.value.trim();if(!d)return alert('Selecione a disciplina.');if(!t)return alert('Informe o tema ou subtópico.');
 data.questoes.push({id:Date.now(),perfil:perfil.value,disciplina:d,tema:t,texto:texto.value.trim(),obs:'',criada:dia(),revisarEm:dia(1),revisada:false,arquivada:false});data.rascunho='';texto.value='';novoTema.value='';metadados.hidden=true;gravar();desenhar();
};
document.querySelector('#qCancelar').onclick=()=>{metadados.hidden=true;novoTema.value=''};
filtroDiscP.onchange=()=>{prepararFiltrosPessoais();desenhar()};filtroTemaP.onchange=desenhar;buscaP.oninput=desenhar;
document.querySelector('#qLimparPessoais').onclick=()=>{filtroDiscP.value='';prepararFiltrosPessoais();filtroTemaP.value='';buscaP.value='';desenhar()};
filtroDiscA.onchange=()=>{preencherFiltrosArquivados();desenharArquivadas()};filtroTemaA.onchange=desenharArquivadas;buscaA.oninput=desenharArquivadas;
document.querySelector('#qLimparArquivadas').onclick=()=>{filtroDiscA.value='';preencherFiltrosArquivados();filtroTemaA.value='';buscaA.value='';desenharArquivadas()};
window.renderQuestoes=()=>{desenhar();renderCatalogo()};
const alternar=()=>{sec.hidden=location.hash!=='#questoes';areaPessoal.hidden=location.hash!=='#revisao';if(!sec.hidden)window.renderQuestoes();if(!areaPessoal.hidden){desenhar();if(!painelArquivadas.hidden)desenharArquivadas()}};addEventListener('hashchange',alternar);desenhar();alternar();
})();
