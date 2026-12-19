export type Category = 'relationships' | 'health' | 'wealth'
export type Platform = 'youtube' | 'instagram' | 'linkedin'
export type Experience = 'starting' | 'some' | 'experienced' | 'advanced'
export type RiskComfort = 'low' | 'medium' | 'high'
export interface Assessment { category: Category; experience: Experience; platforms: Platform[]; formats: string[]; riskComfort: RiskComfort }
export interface AffiliateProgram { id: string; name: string; url: string; termsUrl: string; productFit: string; regions: string; network: string; restrictions: string; lastChecked: string }
export interface Niche { id: string; category: Category; name: string; audience: string; problem: string; creatorRequirements: string; platforms: Platform[]; formats: string[]; demand: number; competition: number; monetisation: number; safety: number; risk: RiskComfort; why: string; contentAngles: Record<Platform,string[]>; monetisationLadder: string[]; evidence: {label:string;url:string}[]; affiliateIds: string[] }
export interface RankedNiche extends Niche { fit: number; overall: number }
