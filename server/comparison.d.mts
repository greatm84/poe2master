type Result = {count:number;skipped:number;median:number;low:number;high:number};
export function estimate(text:string,rates?:{divine?:number;chaos?:number}):Result|undefined;
export function estimateRows(result:Result,threshold:number):string[][];
