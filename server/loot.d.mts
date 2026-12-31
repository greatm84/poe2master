import type { ClassBuild } from '../src/types';
export interface LootEntry {
  name:string; ko:string; base:string; unique:boolean; detail:string; builds:string[]; mine:boolean;
}
export type Prices = Record<string,number>;
export interface Market {
  league:string; leagues:string[]; partial:boolean;
  rates?:{divine?:number;chaos?:number};
  quotes:Record<string,{base:string;ex:number;count:number;checked:number;stale:boolean}>;
}
export function catalog(builds:ClassBuild[], current:string):LootEntry[];
export function filterable(base:string):boolean;
export function exportFilter(items:LootEntry[], reviewLevel:number):string;
export function inspectItem(text:string, items:LootEntry[], prices:Prices, threshold:number, market?:Market):{title:string;rows:string[][];search?:{url:string;summary:string;league:string}};
