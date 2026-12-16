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
      "A website for Stord Tinde- og Klatreklubb, my local climbing club.",
    thumbnail: "/images/projects/stokk/STOKK-teaser.webp",
    overview: {
      src: "/images/projects/stokk/stokk-overview.webp",
      alt: "STOKK homepage with a mountain panorama, a welcome message and three recent news stories.",
      caption:
        "The homepage combines a short introduction to the climbing club with the latest news from WordPress.",
    },
    challenge:
      "For my first-year project exam at Noroff, I was asked to build a blog using a headless CMS. I chose my local climbing club because it gave me two different needs to consider. Visitors wanted to know when they could climb, where to go and what it would cost. Club members needed a way to keep that information up to date.",
    solution:
      "I built a multi-page website with HTML, CSS and JavaScript. Club members manage the content in WordPress, and the frontend retrieves it through the WordPress REST API. Visitors can go straight to practical information or browse recent news on the homepage.",
    githubUrl: "https://github.com/annikaeld/STOKK",
    liveUrl: "https://stokk.org/",
    sections: [
      {
        title: "Finding the climbing hall",
        description:
          "On the directions page, the large photo of the entrance pushed the directions themselves further down the page. I kept the photo so first-time visitors could recognise the building, but reduced its height. I also replaced the second row of navigation links with dropdown menus and added keyboard support so visitors can close a menu with Escape.",
        before: "/images/projects/stokk/menu-before.webp",
        after: "/images/projects/stokk/menu-after.webp",
      },
      {
        title: "Opening hours on mobile",
        description:
          "In the original mobile footer, the Facebook and Instagram icons were almost as prominent as the club logo. I made the icons smaller and placed them side by side below the opening hours. The logo, opening hours and social links now follow a single reading order.",
        before: "/images/projects/stokk/footer-before.webp",
        after: "/images/projects/stokk/footer-after.webp",
      },
      {
        title: "Making the CSS easier to maintain",
        description:
          "When I returned to the project, it took time to work out which styles belonged to the menu and which affected other parts of the site. I moved the navigation and footer styles into their own files, navigation.css and footer.css. That gives me a clearer starting point when I need to change either component.",
      },
      {
        title: "What I learned",
        description:
          "Working on a site my own club uses has changed how I approach maintenance. Feedback from user testing made me reconsider how much space images should take up. After deployment, caching issues also reminded me to check what returning visitors see when their browser has already loaded an earlier version of the site.",
      },
    ],
  },
];
