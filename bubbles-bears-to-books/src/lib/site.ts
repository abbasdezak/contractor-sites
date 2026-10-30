export const site = {
  name: "Bubbles, Bears to Books",
  legalName: "Bubbles Bears to Books, Inc.",
  description: "A little wonder. A world of possibility. Childcare and early learning from six weeks through school age in Southpointe, Imperial and Canonsburg, Pennsylvania.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://bubbles-bears-to-books.pages.dev",
  email: "info@bubblesbearstobooks.com",
  phone: "724-746-3994",
  tel: "+17247463994",
  hours: "Monday–Friday, 6:30 AM–6:00 PM",
  hoursShort: "Mon–Fri · 6:30 AM–6:00 PM",
  source: "https://bubblesbearstobooks.com/",
  sourceDate: "2026-10-30",
  fees: {registration:150,registrationNote:"one-time per family; non-refundable",advanceWeeks:2,southpointeLunchPerDay:5},
  trust: [
    {title:"Safe & secure spaces",text:"A safe, secure and family-friendly environment is central to our approach.",icon:"shield"},
    {title:"Experienced people",text:"Our experienced, skilled professionals are here to support your child’s individual needs.",icon:"heart"},
    {title:"Connected with families",text:"Brightwheel communication, with families welcome to call or email.",icon:"message"}
  ],
  home: {
    hero: {
      eyebrow: "A happy place to begin",
      title: ["Little moments.", "Big possibilities."],
      intro: "Care, connection and a little wonder. Childcare and early learning from six weeks through school age, right here in your neighborhood.",
      tourAction: "Book a tour",
      locationsAction: "Find your center",
      note: "For little learners. And the people who love them.",
      stamp: ["BIG ON", "little discoveries"],
      photoAlt: "A colorful Southpointe classroom with books, child-sized tables and spaces to explore",
      photoCaption: "A real little world of wonder.",
      photoDetail: "A peek inside our Southpointe center",
    },
    facts: ["6 weeks through school age", "Weekdays · 6:30 AM–6:00 PM", "Family updates with Brightwheel"],
    stages: {
      eyebrow: "Small steps. A whole world ahead.",
      title: ["A place for every", "little chapter."],
      intro: "From the first hello to the next big discovery, find the age group that feels right for your growing child.",
      finderPrompt: "Not sure where to begin?",
      finderAction: "Find your child’s classroom",
    },
    story: {
      photoAlt: "Sunlit Imperial infant room with soft play areas and age-appropriate toys",
      photoLabel: "Made for little discoveries",
      eyebrow: "More than a place to spend the day",
      title: ["A warm welcome.", "A world to explore."],
      paragraphs: ["Choosing childcare is a big little decision. You want somewhere your child can connect, feel at home and discover what comes next.", "At Bubbles, Bears to Books, our approach brings together social interaction, language and literacy, and creative thinking in a family-friendly environment."],
      action: "Get to know our approach",
    },
    locations: {
      eyebrow: "Good days, closer to home",
      title: ["Your neighborhood.", "Their little world."],
      action: "Explore all our centers",
      originalIntro: "Our story began in Canonsburg.",
      originalAction: "Visit our original Route 19 center",
    },
    gettingStarted: {eyebrow: "A big decision. A simple beginning.", title: ["Let’s take the", "first steps together."]},
    faq: {eyebrow: "Wondering about something?", title: ["Little questions.", "Helpful answers."], intro: "We’re here for the practical things, too.", action: "All your questions"},
  },
  mission: "Our preschool, childcare and learning centers offer activities and experiences that support social interaction, language and literacy development, and creative thinking.",
  nav: [{label:"Our approach",href:"/why-us/"},{label:"Programs",href:"/programs/"},{label:"Our centers",href:"/locations/"},{label:"For families",href:"/parent-resources/"}],
  assistance: [
    {title:"Child Care Works",text:"Pennsylvania’s subsidized childcare program may help eligible families with childcare costs. Your Early Learning Resource Center can explain eligibility and participating providers.",href:"https://www.pa.gov/services/dhs/apply-for-child-care-works-subsidized-child-care"},
    {title:"Pennsylvania Pre-K Counts",text:"Explore Pennsylvania’s early learning program for eligible children. Check current eligibility and participating programs with an approved provider.",href:"https://www.pa.gov/agencies/education/programs-and-services/instruction/early-learning/preschool-programs"}
  ],
};
export const enrollmentSteps = [
  {number:"01",title:"Find your little one’s place",text:"Explore the age groups and choose a center that works for your family."},
  {number:"02",title:"Come in. Look around.",text:"Meet the staff, see the classrooms and bring all your questions."},
  {number:"03",title:"Let’s talk about what’s next",text:"Review the parent handbook, discuss availability and complete enrollment paperwork with the center."},
];
