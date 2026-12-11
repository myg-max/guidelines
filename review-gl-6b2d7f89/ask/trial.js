'use strict';
const samples=[
 {title:'Simulation room setup',sections:[['1.1','Place the practice checklist beside the simulator before the session begins.'],['1.2','Use the orange folder for blank exercise sheets.']],questions:[['Where does the practice checklist go?',0],['Where are blank exercise sheets kept?',1],['Who can approve a training budget?',null]]},
 {title:'Teaching session handover',sections:[['2.1','At handover, the facilitator states which exercise the group finished and which exercise is next.'],['2.2','Return reusable name badges to the labelled box after the session.']],questions:[['What does the facilitator say at handover?',0],['Where do reusable name badges go?',1],['How many people can attend a session?',null]]}
];
function append(parent,tag,text){const n=document.createElement(tag);if(text)n.textContent=text;parent.append(n);return n;}
samples.forEach((d,i)=>{
 const a=append(document.getElementById('guidelines'),'article');append(a,'h2',d.title);const ask=append(a,'button','Ask the guideline');ask.type='button';ask.setAttribute('aria-expanded','false');
 const box=append(a,'div');box.hidden=true;box.id='ask-'+i;ask.setAttribute('aria-controls',box.id);
 const form=append(box,'div');form.className='controls';const label=append(form,'label','Choose a sample question');const sel=append(form,'select');sel.id='question-'+i;label.htmlFor=sel.id;d.questions.forEach((q,j)=>{append(sel,'option',q[0]).value=String(j);});
 const go=append(form,'button','Find answer');go.type='button';const out=append(box,'div');out.className='out';out.setAttribute('aria-live','polite');
 const source=append(a,'details');append(source,'summary','Read the fictional source');d.sections.forEach((s,j)=>{append(source,'p','Section '+s[0]+': '+s[1]).id='section-'+i+'-'+j;});
 ask.addEventListener('click',()=>{box.hidden=!box.hidden;ask.setAttribute('aria-expanded',String(!box.hidden));if(!box.hidden)sel.focus();});
 sel.addEventListener('change',()=>out.replaceChildren());
 go.addEventListener('click',()=>{out.replaceChildren();const chosen=d.questions[Number(sel.value)][1];if(chosen===null){append(out,'p','No answer found in this guideline.');return;}const row=d.sections[chosen];append(out,'blockquote',row[1]);const link=append(out,'a',d.title+' · Section '+row[0]);link.href='#section-'+i+'-'+chosen;link.addEventListener('click',()=>{source.open=true;});});
});
