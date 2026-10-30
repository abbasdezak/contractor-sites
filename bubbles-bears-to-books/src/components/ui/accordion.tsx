import { Plus } from "lucide-react";
// Native disclosures preserve keyboard support without loading an accordion runtime.
export function FaqAccordion({items}:{items:{question:string;answer:string}[]}){return <div className="faq-list">{items.map(item=><details key={item.question} className="faq-item" name="family-questions"><summary className="faq-trigger">{item.question}<Plus size={19} aria-hidden="true"/></summary><div className="faq-answer"><p>{item.answer}</p></div></details>)}</div>;}
