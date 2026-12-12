/*
  drop.js — THE ONLY FILE YOU EDIT TO RUN A DROP.

  The site shows one "drop" at a time: one or two limited-edition shirts.
  When a drop is over, move its shirts into ARCHIVE (at the bottom) so
  people can see past designs, then fill in DROP with the next one.

  Text goes inside "double quotes". Keep the commas between lines.
*/

const DROP = {
  number: "001",                 // shown as "Drop 001"
  title: "First Edition",        // a short name for this drop (or "")
  note: "Two designs. Printed once. Never restocked.",  // one line under the title (or "")

  // One or two shirts. To show just one, delete the second block.
  items: [
    {
      name: "Wordmark Tee",
      color: "Black",
      price: "$40",
      edition: 50,               // how many exist; shown as "Edition of 50"
      sizes: ["S", "M", "L", "XL", "2XL"],
      image: "images/placeholder-black.svg",   // square image, about 1200 x 1200

      // Status, one of:
      //   "available"  shows the Buy button (needs buyLink below)
      //   "soon"       shows "Coming soon" (use while you set up)
      //   "soldout"    shows "Sold out"
      status: "soon",
      buyLink: "",               // Stripe Payment Link: https://buy.stripe.com/...
    },
    {
      name: "Wordmark Tee",
      color: "White",
      price: "$40",
      edition: 50,
      sizes: ["S", "M", "L", "XL", "2XL"],
      image: "images/placeholder-white.svg",
      status: "soon",
      buyLink: "",
    },
  ],
};

// Past drops: newest first. Each shows as a small picture with "Sold out".
// Example:
//   { drop: "001", name: "Wordmark Tee, Black", image: "images/001-black.png" },
const ARCHIVE = [
];
