export type Review={quote:string;name:string;date:string|null;rating:number;count:number;source:string;platform:string;location:string;accessed:string};
// Source-reported ratings retain their platform, location, date and review count.
// These are not Google ratings. A missing author/date is never invented.
export const reviews:Review[]=[
 {quote:"personal attention, genuine care and concern",name:"Anonymous reviewer",date:"2011-01-27",rating:5,count:1,source:"https://www.superpages.com/canonsburg-pa/bpp/bubbles-bears-to-books-453190870",platform:"Superpages",location:"southpointe",accessed:"2026-10-30"},
 {quote:"",name:"Care.com listing",date:null,rating:5,count:1,source:"https://www.care.com/b/l/bubbles-bears-to-books-imperial/imperial-pa",platform:"Care.com",location:"imperial",accessed:"2026-10-30"}
];
