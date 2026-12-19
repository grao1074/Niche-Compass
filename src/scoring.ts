import type { Assessment, Experience, Niche, RankedNiche, RiskComfort } from './types'
export const SCORE_WEIGHTS = { fit:0.25, demand:0.25, competition:0.2, monetisation:0.2, safety:0.1 } as const
const experienceFit: Record<Experience,number> = { starting:6.2, some:7.2, experienced:8.4, advanced:9.2 }
const riskRank: Record<RiskComfort,number> = { low:0, medium:1, high:2 }
export function calculateFit(niche:Niche,assessment:Assessment){let fit=experienceFit[assessment.experience];fit+=Math.min(niche.platforms.filter(p=>assessment.platforms.includes(p)).length*.45,1.1);fit+=Math.min(niche.formats.filter(f=>assessment.formats.includes(f)).length*.35,.8);if(niche.category===assessment.category)fit+=.8;return Math.min(10,Number(fit.toFixed(1)))}
export function safetyPenalty(niche:Niche,assessment:Assessment){const gap=riskRank[niche.risk]-riskRank[assessment.riskComfort];if(gap<=0)return 0;const relief=assessment.experience==='advanced'?.7:assessment.experience==='experienced'?.35:0;return Math.max(0,gap*1.25-relief)}
export function scoreNiche(niche:Niche,assessment:Assessment):RankedNiche{const fit=calculateFit(niche,assessment);const base=fit*SCORE_WEIGHTS.fit+niche.demand*SCORE_WEIGHTS.demand+niche.competition*SCORE_WEIGHTS.competition+niche.monetisation*SCORE_WEIGHTS.monetisation+niche.safety*SCORE_WEIGHTS.safety;return {...niche,fit,overall:Number((Math.max(0,base-safetyPenalty(niche,assessment))*10).toFixed(0))}}
export function rankNiches(all:Niche[],assessment:Assessment){return all.map(n=>scoreNiche(n,assessment)).sort((a,b)=>b.overall-a.overall||b.safety-a.safety||a.name.localeCompare(b.name))}
export function toggleComparison(ids:string[],id:string){if(ids.includes(id))return ids.filter(x=>x!==id);if(ids.length>=3)return ids;return [...ids,id]}
