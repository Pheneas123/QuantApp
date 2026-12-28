import { useEffect, useState } from 'react';
import { objectives } from '../features/learning/data/objectives';
import { knowledgeById } from '../data/knowledge';
import { keys, readRecords, saveSafely, toggleFlag, type Flag } from '../features/learning/storage';
import { itemKey, type ItemIdentity } from '../features/learning/schema';
import { useLearningData } from '../features/learning/useLearningData';
type DetailProps={objectiveIds?:string[];prerequisiteIds?:string[];knowledgeIds?:string[];onPractise?:(objectiveId:string)=>void;onReference?:(id:string)=>void};
export function FlagButton({identity,icon=false}:{identity:ItemIdentity;icon?:boolean}) {
 useLearningData();const [flagged,setFlagged]=useState(false);
 useEffect(()=>{setFlagged(readRecords<Flag>(keys.flags).some(f=>f.id===itemKey(identity)));});
 const label=flagged?'Unflag':'Flag for later';
 return <button className={icon?'flag-button':'text-button'} data-study-control aria-pressed={flagged} aria-label={icon?label:undefined} title={icon?label:undefined} onClick={()=>{if(saveSafely(()=>toggleFlag(identity)))setFlagged(v=>!v);}}>{icon?<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill={flagged?'currentColor':'none'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 21V4h13l-2.5 4.5L18 13H5"/></svg>:label}</button>;
}
export function StudyDetails({objectiveIds=[],prerequisiteIds=[],knowledgeIds=[],onPractise,onReference}:DetailProps) {
 const prerequisites=[...new Set([...prerequisiteIds,...objectiveIds.flatMap(id=>objectives.find(o=>o.id===id)?.prerequisiteIds??[])])];
 return <div className="study-tools">{!!(objectiveIds.length||prerequisites.length)&&<details><summary>Learning objectives and prerequisites</summary>{objectiveIds.map(id=><p key={id}>{objectives.find(o=>o.id===id)?.description??id}</p>)}{prerequisites.map(id=>{const o=objectives.find(o=>o.id===id);return <div key={id}><strong>Assumes: </strong>{o?.description??id}{o?.knowledgeIds?.map(k=><button className="text-button" key={k} onClick={()=>onReference?.(k)}>{knowledgeById.get(k)?.name}</button>)}{onPractise&&<button className="text-button" onClick={()=>onPractise(id)}>Practise this foundation</button>}</div>;})}</details>}{!!knowledgeIds.length&&onReference&&<details><summary>Supporting references</summary>{knowledgeIds.map(id=><button key={id} className="text-button" onClick={()=>onReference(id)}>{knowledgeById.get(id)?.name??id}</button>)}</details>}</div>;
}
export function StudyTools({identity,...details}:DetailProps&{identity:ItemIdentity}) {
 return <><FlagButton identity={identity}/><StudyDetails {...details}/></>;
}
