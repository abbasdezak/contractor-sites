"use client";
import { useSyncExternalStore } from "react";
import { localToday } from "./classroom";
function subscribe(update:()=>void){
  const timer=window.setInterval(update,60_000);
  window.addEventListener("focus",update);
  return ()=>{window.clearInterval(timer);window.removeEventListener("focus",update);};
}
// Empty during static rendering; read the visitor's date immediately after hydration.
// This avoids baking the export's build date into date-input limits.
export function useToday(){return useSyncExternalStore(subscribe,localToday,()=>"");}
