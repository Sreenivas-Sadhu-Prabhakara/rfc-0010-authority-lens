import {roles,makeCards,annotate,summarize,selectCards,worksheet} from './core.mjs';
import {$,el,download} from './share.mjs';
let cards=[],appliedText='';
const example=$('statements').value;
function setSummary(){
  const s=summarize(cards);
  $('counts').textContent=`${s.total} statements · ${s.unclassified} unclassified · ${s.question} questions · ${s.proposal} proposals · ${s.observation} reported observations`;
  $('status').textContent=$('statements').value!==appliedText ? 'Statements edited. Use “Replace cards” to apply them; this resets labels and context notes.' : `${s.withoutContext} statement(s) have no context note. Labels remain unverified reader judgments.`;
}
function render(){
  const selected=selectCards(cards,$('filter').value);
  $('cards').replaceChildren(...selected.map(card=>{
    const article=el('article','','card'); article.setAttribute('aria-label',`Statement ${card.id}`);
    article.append(el('p',`Statement ${String(card.id).padStart(2,'0')}`,'eyebrow'),el('p',card.text,'statement'));
    const label=el('label','Your reading of its role');label.htmlFor='role-'+card.id;
    const select=el('select');select.id=label.htmlFor;
    for(const [value,name] of Object.entries(roles)){const option=el('option',name);option.value=value;select.append(option);}select.value=card.role;
    select.addEventListener('change',()=>{cards=annotate(cards,card.id,{role:select.value});setSummary();if($('filter').value!=='all'){render();$('filter').focus();}});
    const contextLabel=el('label','Context / evidence note (optional)');contextLabel.htmlFor='context-'+card.id;
    const context=el('textarea');context.id=contextLabel.htmlFor;context.maxLength=800;context.value=card.context;
    context.placeholder='What context would help a reader evaluate this statement?';
    context.addEventListener('input',()=>{cards=annotate(cards,card.id,{context:context.value});setSummary();});
    const field=el('div','','field');field.append(label,select);article.append(field,contextLabel,context,el('p','Your notes do not verify the statement.','hint'));return article;
  }));
  if(!selected.length)$('cards').append(el('p',cards.length?'No statements have this role. Choose another filter.':'No statements yet. One question or rough idea is enough.','hint'));
}
function apply(){
  try {
    cards=makeCards($('statements').value);appliedText=$('statements').value;
    $('filter').value='all';$('error').textContent='';$('export').disabled=false;
    render();setSummary();
  } catch(error){$('error').textContent=error.message;$('export').disabled=true;$('status').textContent='Input has not been applied. Existing annotations are retained until a valid replacement.';}
}
$('apply').addEventListener('click',apply);
$('example').addEventListener('click',()=>{$('statements').value=example;$('note-title').value='A small queue experiment';$('source-context').value='Original teaching example; not a quotation from RFC 10';apply();});
$('statements').addEventListener('input',()=>{
  const pending=$('statements').value!==appliedText;
  $('export').disabled=pending;
  $('error').textContent='';
  if(pending)$('status').textContent='Statements edited. Use “Replace cards” to apply them; this resets labels and context notes.';
  else setSummary();
});
$('filter').addEventListener('change',render);
$('export').addEventListener('click',()=>{
  try{download(worksheet({title:$('note-title').value,source:$('source-context').value,cards}),'rfc-0010-reading-worksheet.txt');$('error').textContent='';}
  catch(error){$('error').textContent=error.message;}
});
apply();
