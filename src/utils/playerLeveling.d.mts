import type {ClassBuild,LevelBracket,BuildStage,PassiveTreeData,GemRecord,UniqueRecord} from '../types';
export function createLevelGuide(source:ClassBuild|null,tree:PassiveTreeData|null,db:Record<string,GemRecord>,brackets:LevelBracket[],uniques:UniqueRecord[],manual?:{level:number;tier:number}):ClassBuild|null;
export function stageAt(build:ClassBuild|null,level:number,bracket?:LevelBracket):BuildStage|null;
export function pointsAt(length:number,level:number):number;
export function pointLevel(order:number):number;

export function grantedSockets(level:number):number;
