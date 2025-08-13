import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type EventType = 'urge' | 'relapse' | 'practice'
export interface LogItem { id:string; ts:number; type:EventType; mood?:string; context?:string; notes?:string }

interface AppState {
  streak: number
  logs: LogItem[]
  addLog: (item: Omit<LogItem,'id'>) => void
  setStreak: (n:number) => void
}
export const useAppStore = create<AppState>()(persist((set)=> ({
  streak: 0,
  logs: [],
  addLog: (item)=> set(({logs})=>({ logs: [{ id: crypto.randomUUID(), ...item }, ...logs] })),
  setStreak: (n)=> set({ streak:n })
}), { name:'uc-core', storage:createJSONStorage(()=>localStorage) }))

// PIN lock
export interface PinState { pinHash?: string; setPin:(pin:string)=>void; clearPin:()=>void; verifyPin:(pin:string)=>boolean }
function hashPin(pin:string){ let h=2166136261; for(const c of pin){ h^=c.charCodeAt(0); h=Math.imul(h,16777619) } const buf=new Uint8Array(4); new DataView(buf.buffer).setUint32(0,h>>>0,false); return btoa(String.fromCharCode(...buf)) }
export const usePinStore = create<PinState>()(persist((set,get)=> ({
  pinHash: undefined,
  setPin:(pin)=> set({ pinHash: hashPin(pin) }),
  clearPin:()=> set({ pinHash: undefined }),
  verifyPin:(pin)=> get().pinHash === hashPin(pin)
}), { name:'uc-pin', storage:createJSONStorage(()=>localStorage) }))

// Diary
export interface DiaryEntry { id:string; ts:number; mood?:string; text:string }
interface DiaryState { diary:DiaryEntry[]; addEntry:(e:Omit<DiaryEntry,'id'>)=>void; updateEntry:(id:string,patch:Partial<DiaryEntry>)=>void; deleteEntry:(id:string)=>void }
export const useDiaryStore = create<DiaryState>()(persist((set)=> ({
  diary: [],
  addEntry:(e)=> set(({diary})=>({ diary: [{ id: crypto.randomUUID(), ...e }, ...diary].slice(0,1000) })),
  updateEntry:(id,patch)=> set(({diary})=>({ diary: diary.map(x=> x.id===id? { ...x, ...patch }: x) })),
  deleteEntry:(id)=> set(({diary})=>({ diary: diary.filter(x=>x.id!==id) })),
}), { name:'uc-diary', storage:createJSONStorage(()=>localStorage) }))

// Todos
export interface Todo { id:string; text:string; done:boolean; createdAt:number; dueTs?:number; remind?:boolean }
interface TodoState { todos:Todo[]; addTodo:(t:Omit<Todo,'id'|'createdAt'|'done'>)=>void; toggleTodo:(id:string)=>void; deleteTodo:(id:string)=>void; updateTodo:(id:string,patch:Partial<Todo>)=>void }
export const useTodoStore = create<TodoState>()(persist((set)=> ({
  todos: [],
  addTodo:(t)=> set(({todos})=>({ todos: [{ id: crypto.randomUUID(), createdAt: Date.now(), done:false, ...t }, ...todos].slice(0,500) })),
  toggleTodo:(id)=> set(({todos})=>({ todos: todos.map(x=> x.id===id? { ...x, done: !x.done }: x) })),
  deleteTodo:(id)=> set(({todos})=>({ todos: todos.filter(x=> x.id!==id) })),
  updateTodo:(id,patch)=> set(({todos})=>({ todos: todos.map(x=> x.id===id? { ...x, ...patch }: x) })),
}), { name:'uc-todos', storage:createJSONStorage(()=>localStorage) }))

// Wish wall
export interface Wish { id:string; text:string; category:'feature'|'bug'|'idea'; votes:number; createdAt:number; author?:string }
interface WishState { wishes:Wish[]; addWish:(w:Omit<Wish,'id'|'votes'|'createdAt'>)=>void; voteWish:(id:string)=>void }
export const useWishStore = create<WishState>()(persist((set,get)=> ({
  wishes: [],
  addWish:(w)=> set(({wishes})=>({ wishes: [{ id: crypto.randomUUID(), votes:0, createdAt: Date.now(), ...w }, ...wishes].slice(0,500) })),
  voteWish:(id)=> set(({wishes})=>{ const voted=(window._urgeVoted ||= new Set()); if(voted.has(id)) return { wishes }; voted.add(id); return { wishes: wishes.map(x=> x.id===id? { ...x, votes:x.votes+1 }: x) } }),
}), { name:'uc-wishes', storage:createJSONStorage(()=>localStorage) }))

declare global { interface Window { _urgeVoted?: Set<string> } }
