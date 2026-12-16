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
    description: "An online shop built with React and TypeScript.",
    thumbnail: "/images/projects/found/found-teaser.svg",
    overview: {
      src: "/images/projects/found/found-overview.webp",
      alt: "Found shop with search and sorting controls above a grid of product cards.",
      caption:
        "The updated shop lets shoppers compare prices, discounts and ratings while they search.",
    },
    challenge:
      "For my JavaScript Frameworks assignment at Noroff, I built a shop using the Noroff Online Shop API. One requirement was to show clickable search matches in a separate list as the user typed.",
    solution:
      "I built the shop with React and TypeScript. Shoppers can open a product, read reviews, add items to their cart and complete a simulated checkout. I used Zustand and local storage to keep the cart between visits.",
    githubUrl: "https://github.com/annikaeld/Found",
    liveUrl: "https://found-found.netlify.app/",
    sections: [
      {
        title: "One search, two lists",
        description:
          "When I revisited Found, I tried searching for “per”. The three matches appeared above the full catalogue, pushing the product cards down the page. The list showed names and images, so comparing prices still meant finding each item in the catalogue or opening its page. I changed the search to filter the cards directly, so the same three matches now appear with prices and ratings.",
        before: "/images/projects/found/found-before-search.webp",
        after: "/images/projects/found/found-after-search.webp",
      },
      {
        title: "When nothing matches",
        description:
          "The problem was clearest when a search returned no results. The page told me there were no matches, yet I could still see every product. I now show a short explanation and a single button that brings back the full selection.",
        before: "/images/projects/found/found-before-no-results.webp",
        after: "/images/projects/found/found-after-no-results.webp",
      },
      {
        title: "Keeping search and sorting choices",
        description:
          "I added sorting by rating and price, using the price the shopper actually pays after discounts. I store the search term and sort order in the URL with React Router’s useSearchParams. Shoppers can open a product, go back and continue comparing the same results. They can also share that view by copying the link.",
      },
      {
        title: "Less repetition on mobile",
        description:
          "My teacher pointed out how often the word “product” appeared on a small screen. I kept “Products” in the navigation, shortened the search label to “Search” and used “Name or tag” to explain what people can search for. I also reduced the spacing to give the product cards more room.",
        before: "/images/projects/found/found-before-mobile-search.webp",
        after: "/images/projects/found/found-after-mobile-search.webp",
      },
      {
        title: "Clearer cart notifications",
        description:
          "My teacher also suggested adding colour to the notifications. I used Sonner’s richColors option and changed the removal message from a success notification to an information notification. Adding an item now shows a green tick, while removing one shows a blue information icon. The text still explains what happened without relying on colour.",
        before: "/images/projects/found/found-before-toast.webp",
        after: "/images/projects/found/found-after-toast.webp",
      },
      {
        title: "Dependency updates",
        description:
          "An npm audit reported 31 vulnerabilities, including two critical ones. I ran npm audit fix without forcing upgrades. The next audit reported zero known vulnerabilities and the production build passed.",
      },
      {
        title: "What I learned",
        description:
          "The original search met the assignment requirements. Revisiting it showed me how much the design of a search result depends on what the person wants to do next. A name and a thumbnail may be enough to recognise an item. Comparing prices takes more information, and keeping the search in the URL makes it easier to pick up where you left off.",
      },
    ],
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
