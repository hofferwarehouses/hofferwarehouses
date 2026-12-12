/*
  drop.js — THE ONLY FILE YOU EDIT TO RUN A DROP.

  The site shows one "drop" at a time: one limited-edition shirt.
  When a drop is over, move its shirts into ARCHIVE (at the bottom) so
  people can see past designs, then fill in DROP with the next one.

  Text goes inside "double quotes". Keep the commas between lines.
*/

const DROP = {
  number: "001",                 // shown as "Drop 001"
  title: "Puffy",                // a short name for this drop (or "")
  note: "One shirt. One run. Never restocked.",  // one line under the title (or "")

  // Usually one shirt. You can add a second block later if you ever want two.
  items: [
    {
      name: "Puffy Tee",
      color: "White",
      price: "$40",
      edition: 50,               // how many exist; shown as "Limited edition of 50"
      sizes: ["S", "M", "L", "XL", "2XL"],
      image: "images/drop-001-puffy-tee.png",  // square image, about 1200 x 1200

      // Status, one of:
      //   "available"  shows the Buy button (needs buyLink below)
      //   "soon"       shows "Coming soon" (use while you set up)
      //   "soldout"    shows "Sold out"
      status: "soon",
      buyLink: "",               // Stripe Payment Link: https://buy.stripe.com/...
    },
  ],
};

// Past drops: newest first. Each shows as a small picture with "Sold out".
// Example:
//   { drop: "001", name: "Wordmark Tee, Black", image: "images/001-black.png" },
const ARCHIVE = [
];
