export const policyPages: {
  slug: string;
  title: string;
  eyebrow: string;
  intro: string;
  sections: { title: string; text: string[] }[];
}[] = [
  {
    slug: "privacy",
    title: "Privacy",
    eyebrow: "Your information",
    intro:
      "This preview is designed to help families explore care without creating an account. Please review the note below before the site is published.",
    sections: [
      {
        title: "What stays on your device",
        text: [
          "The classroom placement guide uses the date of birth you enter to suggest an age group. The calculation takes place on your device and the date is not saved by this site.",
          "A tour request stays on your device until you choose to send it by email or submit it through a connected request service. The request asks for a parent's contact details, a child's date of birth, and preferred timing. It does not ask for a child's name. The exact date of birth is used only for the placement guide; an email request includes the suggested age group, not the date itself.",
        ],
      },
      {
        title: "Cookies and accounts",
        text: [
          "This preview has no accounts, analytics, or nonessential cookies. If outside services or tracking are added, this notice will need to be updated to describe them accurately.",
          "Links to other websites and your email or phone app are governed by those services' own practices.",
        ],
      },
      {
        title: "Children’s information and COPPA",
        text: [
          "This website is intended for parents and guardians. It does not offer accounts or activities for children under 13, and children should not submit their own information through the inquiry form.",
          "The classroom guide keeps the exact date of birth on your device. The site’s selected classroom and building photos do not show identifiable children. The operator’s full policy for children’s records, photo permissions and any retained inquiry information is still to be supplied before production.",
        ],
      },
      {
        title: "Before this site goes live",
        text: [
          "The operator needs to confirm how inquiries are received, who can access them, how long they are kept, and which service providers are involved. This preview notice is not a complete production privacy policy until those details are confirmed.",
          "For privacy questions, contact info@bubblesbearstobooks.com or call 724-746-3994. Please avoid sending sensitive information about your child in an initial inquiry.",
        ],
      },
    ],
  },
  {
    slug: "accessibility",
    title: "Accessibility",
    eyebrow: "Welcome, everyone",
    intro:
      "We want families to be able to explore this site and reach us in the way that works for them.",
    sections: [
      {
        title: "Using this site",
        text: [
          "The site supports keyboard navigation and visible focus indicators, and respects reduced-motion preferences. We aim to make information and forms clear and usable across devices.",
          "Some links lead to external websites, which have their own accessibility features and policies.",
        ],
      },
      {
        title: "Need another way to reach us?",
        text: [
          "If you encounter a barrier or need information in another format, email info@bubblesbearstobooks.com or call 724-746-3994. Tell us what you were trying to do and how we can contact you.",
        ],
      },
    ],
  },
  {
    slug: "safety",
    title: "Safety & family policies",
    eyebrow: "Caring together",
    intro:
      "Clear communication between families and teachers helps make arrival, pickup, and each day of care feel more comfortable.",
    sections: [
      {
        title: "Arrival and pickup",
        text: [
          "The center's published guidelines ask parents to accompany children into and out of the building and meet them at their room for pickup. Children must not be left unattended in a vehicle.",
          "Canonsburg and SouthPointe use electronic check-in. Ask your center about its current arrival and pickup procedures and who is authorized to pick up your child.",
        ],
      },
      {
        title: "Questions are welcome",
        text: [
          "The Imperial location describes an open-door policy for parent observation. Contact your center to learn about its current family communication, emergency procedures, and policies for visiting.",
          "The published guidelines also explain that staff are mandated reporters of suspected child abuse or neglect.",
        ],
      },
      {
        title: "Emergency procedures",
        text: [
          "Ask the director for the center’s current emergency, evacuation and family reunification procedures. A center-approved summary of these procedures is still to be supplied for this page.",
        ],
      },
      {
        title: "Non-discrimination and accommodation",
        text: [
          "Please contact the center with enrollment or accommodation questions. The center’s formal non-discrimination statement and accommodation policy are still to be supplied for this page.",
        ],
      },
      {
        title: "Licensing and quality information",
        text: [
          "Pennsylvania families can review child care certification and inspection information through the state's provider search. Ask each center for its current certificate and, if applicable, its Keystone STARS rating.",
          "For questions, email info@bubblesbearstobooks.com or call Canonsburg at 724-746-3994.",
        ],
      },
    ],
  },
];
