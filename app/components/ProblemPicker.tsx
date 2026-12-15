'use client';
import {useState} from 'react';
import {solutions,solutionIndustry,FEED} from '../solutions/data';
import {industries} from '../industries/data';
import {slugify} from '../products/data';

// Home-page problem picker: the visitor first chooses their industry, then sees the problems we
// solve there. Each problem opens its solution in the Solution Finder.
const GROUPS=industries.map(i=>({name:i.name,label:i.name===FEED?'Poultry & feed':i.name,items:solutions.filter(s=>solutionIndustry(s)===i.name)})).filter(g=>g.items.length>0);

export default function ProblemPicker(){
 const [pick,setPick]=useState('');
 const g=GROUPS.find(x=>x.name===pick);
 return <div className="picker">
  <div className="picker-step"><span className="finder-step-no">1</span><strong>Choose your industry</strong></div>
  <div className="picker-industries" role="group" aria-label="Industry">{GROUPS.map(x=><button type="button" key={x.name} aria-pressed={pick===x.name} className={`picker-industry ${pick===x.name?'active':''}`} onClick={()=>setPick(pick===x.name?'':x.name)}><span>{x.label}</span><em>{x.items.length} problems</em></button>)}</div>
  <div className="picker-step"><span className="finder-step-no">2</span><strong>{g?`Pick the problem you see in ${g.label.toLowerCase()}`:'Pick the problem'}</strong></div>
  {g?<div key={g.name} aria-live="polite">
   <div className="picker-problems">{g.items.map((s,i)=><a key={s.id} href={`/solutions?p=${s.id}`} className="picker-problem" style={{animationDelay:`${i*40}ms`}}><h3 className="serif">{s.label}</h3><p>{s.symptom}</p><strong>See the solution →</strong></a>)}</div>
   <form action="/solutions" className="problem-search picker-search"><input type="hidden" name="i" value={slugify(g.name)}/><input name="q" placeholder={`Something else? Describe the problem in your ${g.label.toLowerCase()} process…`} aria-label="Describe the problem"/><button className="btn btn-gold" type="submit">Find solution</button></form>
  </div>:<p className="picker-empty">Choose an industry above to see the problems we solve and the enzymes for each.</p>}
 </div>;
}
