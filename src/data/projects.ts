export const projects = [
  {
    slug: "holidaze",
    title: "Holidaze",
    category: "Travel",
    description: "A travel booking platform.",
    challenge:
      "Create a platform where users can search for and book travel accommodations.",
    solution:
      "Built a frontend that connects to an API to display available accommodations and support the booking process.",
    githubUrl: "https://github.com/annikaeld/Holidaze",
    hidden: true,
  },
  {
    slug: "found",
    title: "Found",
    category: "E-commerce",
    description: "An online store built with React and TypeScript.",
    thumbnail: "/images/projects/found/found-teaser.svg",
    challenge:
      "Create an online shopping experience where users can easily discover and purchase products.",
    solution:
      "Built a React and TypeScript application with product search, filtering, a shopping cart and checkout flow.",
    githubUrl: "https://github.com/annikaeld/Found",
  },
  {
    slug: "bidora",
    title: "Bidora",
    category: "Auction platform",
    description: "An online auction platform.",
    thumbnail: "/images/projects/bidora/bidora-teaser.webp?v=2",
    challenge:
      "Create an auction platform where users can browse listings and participate in bidding.",
    solution:
      "Built a frontend that connects to an API to display listings and support bidding.",
    githubUrl: "https://github.com/annikaeld/Bidora",
  },

  {
    slug: "stokk",
    title: "STOKK",
    category: "Headless CMS",
    description:
      "A website for a local climbing club, built with headless WordPress.",
    thumbnail: "/images/projects/stokk/STOKK-teaser.webp",
    challenge:
      "The club needed a website where visitors could easily find practical information, while club members could manage content without editing code.",
    solution:
      "I created a multi-page website focused on making information about climbing facilities, opening hours, prices and activities easily accessible.",
    githubUrl: "https://github.com/annikaeld/STOKK",
    sections: [
      {
        title: "Technical implementation",
        description:
          "Built with HTML, CSS and vanilla JavaScript, the frontend retrieves content through the WordPress REST API. Separating content management from the frontend allows club members to update content independently.",
      },
      {
        title: "Revisiting STOKK",
        description:
          "In December 2026, after completing my frontend studies, I returned to STOKK to evaluate my earlier decisions. Rather than rebuilding the website, I focused on improving usability, responsive design and code maintainability while preserving the existing functionality.",
      },
      {
        title: "Navigation and layout improvements",
        description:
          "I replaced the secondary navigation bar with dropdown menus and reduced the size of the header and content imagery. This creates a more compact layout and makes practical information visible earlier on the page.",
        before: "/images/projects/stokk/menu-before.webp",
        after: "/images/projects/stokk/menu-after.webp",
      },
      {
        title: "Footer improvements",
        description:
          "I reorganised the mobile footer, reduced the size of the social media icons and positioned them below the opening hours to create a clearer visual hierarchy.",
        before: "/images/projects/stokk/footer-before.webp",
        after: "/images/projects/stokk/footer-after.webp",
      },
      {
        title: "What I learned",
        description:
          "Revisiting an older project gave me a different perspective on frontend development. I had to understand existing code, identify meaningful improvements and avoid introducing new problems. Feedback from user testing helped me reconsider image presentation, while caching issues after deployment highlighted the importance of maintaining a reliable experience for returning visitors.",
      },
    ],
  },
];
