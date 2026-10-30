export type Stage = "bubbles"|"bears"|"books";
export type Program = {slug:string;name:string;stage:Stage;age:string;headline:string;intro:string;image:string;ask:string[];pack:string[]};
export const stages = [
 {id:"bubbles" as Stage,name:"Bubbles",label:"A gentle beginning",ages:"6 weeks–11 months",program:"Infant care",text:"A small beginning, with a whole world to discover.",href:"/programs/infants/"},
 {id:"bears" as Stage,name:"Bears",label:"Room to explore",ages:"12 months–3 years",program:"Young & older toddlers",text:"For growing curiosity and those wonderful first discoveries.",href:"/programs/young-toddlers/"},
 {id:"books" as Stage,name:"Books",label:"The next chapter",ages:"Preschool & school age",program:"Preschool & school-age care",text:"Making connections, sharing stories and finding new possibilities.",href:"/programs/preschool/"},
];
const essentials=["Bedding and an extra change of clothes","Lunch, where applicable; ask about school lunch options","Milk for infants and toddlers who need it"];
export const programs:Program[]=[
 {slug:"infants",name:"Infants",stage:"bubbles",age:"6 weeks to under 12 months",headline:"Their first little chapter.",intro:"A gentle introduction to the world of Bubbles. Our infant age group begins at six weeks, with infants remaining in the infant ratio until 12 months.",image:"/images/imperial-infant-room.webp",ask:["How do you support my baby’s feeding and sleep routine?","What is the current daily rhythm and infant ratio?","How do you share updates through Brightwheel?"],pack:essentials},
 {slug:"young-toddlers",name:"Young toddlers",stage:"bears",age:"12–23 months",headline:"So much to discover.",intro:"New words, new connections and growing curiosity. Explore the young toddler age group and the social, language and creative experiences at the heart of our approach.",image:"/images/imperial-1.webp",ask:["What does a typical day look like in this room?","How do you support transitions from infant care?","Which days are currently available?"],pack:essentials},
 {slug:"older-toddlers",name:"Older toddlers",stage:"bears",age:"24 months–3 years",headline:"Little steps. Big discoveries.",intro:"An age group for the next stage of growing up. Our older toddler range is 24 months to three years; the center will help you confirm the right classroom.",image:"/images/southpointe-2.webp",ask:["How is placement decided around age three?","What does your classroom’s daily timetable include?","How do families and educators stay in touch?"],pack:essentials},
 {slug:"preschool",name:"Preschool",stage:"books",age:"3–4 years",headline:"A world of why. And why not?",intro:"A place for questions, conversation and creative thinking. Our preschool age group connects with our wider focus on language, literacy and social interaction.",image:"/images/southpointe-1.webp",ask:["How does the preschool day support language and literacy?","What does a current classroom schedule look like?","What should we know about the transition to school?"],pack:essentials},
 {slug:"school-age",name:"School-age care",stage:"books",age:"School age · confirm placement",headline:"More to their story.",intro:"The Bubbles age groups include school-age care. Talk with your center about current age eligibility, before- and after-school options and any transportation needs.",image:"/images/canonsburg-2.webp",ask:["Which school ages and schools can you currently accommodate?","Is before- or after-school care available?","Can you discuss transportation and the daily schedule?"],pack:["Ask your center for the current school-age packing list","Confirm meals and any transport arrangements directly"]},
];
export const getProgram=(slug:string)=>programs.find(program=>program.slug===slug);
export const learningPillars=[{title:"Connection",text:"Opportunities for social interaction and getting to know one another."},{title:"Language & literacy",text:"Experiences that support language and the world of books and stories."},{title:"Creative thinking",text:"Space for curiosity, ideas and discovering different possibilities."}];

/** Editorial copy shared by the program overview. */
export const programsOverviewCopy = {
 metadataDescription: "Explore childcare and early learning programs from six weeks through school age at Bubbles, Bears to Books.",
 hero: { eyebrow: "A place to grow", title: "Every little chapter matters.", intro: "From their first weeks to their school-age years, discover the age groups and early learning experiences at Bubbles, Bears to Books." },
 stages: { eyebrow: "Growing together", title: "Three little words.", emphasis: "So many possibilities.", intro: "Our Bubbles, Bears and Books stages make space for each new chapter. Your center can help you find the right classroom." },
 ages: { eyebrow: "Explore by age", title: "Find their place.", intro: "Browse all five age groups to learn more and bring your questions to a center visit." },
 finder: { eyebrow: "Not sure where to begin?", title: "Let’s find the next chapter.", intro: "Use our classroom finder as a starting point. Your chosen center will confirm placement and availability.", action: "Find a classroom" },
};

/** Editorial copy common to each age-specific program page. */
export const programPageCopy = {
 approach: { eyebrow: "Our approach", title: "Little moments.", emphasis: "Room to grow.", intro: "Across our programs, activities and experiences support social interaction, language and literacy development, and creative thinking." },
 schedule: {
  eyebrow: "Getting to know the day", title: "Your daily schedule.", intro: "Ask the center for the current timetable. These questions can help you picture a day in the classroom.", label: "Classroom timetable:", note: "to be supplied by the center.",
  questions: [
   { label: "Arrival", question: "How does the day begin and how can we make drop-off comfortable?" },
   { label: "Learning and play", question: "What kinds of activities and play experiences are part of this classroom’s day?" },
   { label: "Meals and rest", question: "How are meals, snacks and rest times arranged for this age group?" },
   { label: "Collection", question: "What should families know about pickup and updates at the end of the day?" },
  ],
 },
 planning: { eyebrow: "Good to know", title: "Planning your week.", hoursLead: "Our hours are", schedule: "Children attend a minimum of three days per week; please discuss current schedule options with the director.", ratio: "Ask about your classroom’s current ratio, placement and availability when you visit." },
 packing: { eyebrow: "Getting ready", title: "What to bring.", note: "The center provides diapers, wipes and snacks. Ask your center to confirm the current classroom list, lunch arrangements and how allergies are handled." },
 questions: { eyebrow: "Bring your questions", title: "Let’s talk about", intro: "A tour is a chance to meet the team and learn what works for your family.", heading: "Questions to ask", action: "Request a tour" },
 tourAction: "Book a tour",
 imageAlt: "A Bubbles, Bears to Books classroom",
};
