/* Premiere Remodeling Group — site content. Edit this file to change projects, links and estimator rates. */
window.PRG = {
  company: {
    name: "Premiere Remodeling Group LLC",
    phone: "(804) 647-4669",
    phoneHref: "tel:+18046474669",
    email: "info@premiereremodeling.com",
    email2: "michael@premiereremodeling.com",
    address: "9510 Iron Bridge Road, Suite 100, North Chesterfield, VA 23234",
    license: "Virginia Class C Contractor #2705188588",
    instagram: "https://www.instagram.com/premiereremodeling/"
  },

  /* Lead delivery: one Web3Forms access key per inbox (web3forms.com emails the key to each address).
     Every estimate request is sent to each key's inbox. Empty list = form falls back to email. */
  web3formsKeys: [
    "71115a5c-d57c-4d9a-bcd0-9055162d53a1"
    /* second inbox key goes here */
  ],

  /* Review profiles (ratings checked Nov 2026). Leave url "" to hide a platform. */
  reviews: [
    { name: "Google", rating: 4.7, count: 6, note: "Google Business Profile", url: "https://www.google.com/maps?cid=12420721086828095170" },
    { name: "Home Depot Pro Referral", rating: 4.7, count: 3, note: "Verified reviews · Top Pro", url: "" },
    { name: "BBB", rating: 5.0, count: 2, note: "A+ rating · Accredited Business", url: "https://www.bbb.org/us/va/richmond/profile/remodeling/premiere-remodeling-group-llc-0603-63415169/customer-reviews" },
    { name: "HomeAdvisor / Angi", rating: 4.3, count: 4, note: "Verified homeowner reviews", url: "https://www.homeadvisor.com/rated.PremiereRemodelingGroup.109082639.html" },
    { name: "Yelp", rating: 4.3, count: 3, note: "Customer reviews", url: "https://www.yelp.com/biz/premiere-remodeling-group-richmond-3" },
    { name: "Houzz", rating: null, count: null, note: "Projects and reviews", url: "" },
    { name: "Facebook", rating: null, count: null, note: "Recommendations", url: "" }
  ],

  /* Short highlights from real reviews, with where they were posted. Only reviews rated 4 stars or higher are shown. */
  highlights: [
    { quote: "Stuck with his proposal thru completion without any change orders.", rating: 5, name: "Evan W.", project: "Composite deck", source: "Google & BBB", url: "https://www.bbb.org/us/va/richmond/profile/remodeling/premiere-remodeling-group-llc-0603-63415169/customer-reviews" },
    { quote: "Best remodeling company there is! Very professional, and detail oriented.", rating: 5, name: "Beny A.", project: "Remodeling", source: "BBB", url: "https://www.bbb.org/us/va/richmond/profile/remodeling/premiere-remodeling-group-llc-0603-63415169/customer-reviews" },
    { quote: "Did an excellent job at an affordable price.", rating: 5, name: "Leon B.", project: "Bathroom remodel", source: "Google", url: "https://www.google.com/maps?cid=12420721086828095170" },
    { quote: "Very honest and reliable. He stood by his estimate.", rating: 5, name: "Carolyn O.", project: "Exterior shutters · Williamsburg, VA", source: "Home Depot Pro Referral", url: "" },
    { quote: "They [are] very skilled and very professional.", rating: 5, name: "Abdul D.", project: "Subfloor leveling · Petersburg, VA", source: "Home Depot Pro Referral", url: "" },
    { quote: "Reasonable, responsive, timely.", rating: 4, name: "Pro Referral customer", project: "Shower door · Montpelier, VA", source: "Home Depot Pro Referral", url: "" },
    { quote: "Very great service, responsible, excellent work, and great pricing.", rating: 5, name: "Roque A.", project: "Remodeling", source: "Yelp", url: "https://www.yelp.com/biz/premiere-remodeling-group-richmond-3" },
    { quote: "Very efficient, on time, in and out, professional service.", rating: 5, name: "Beny A.", project: "Interior painting", source: "HomeAdvisor", url: "https://www.homeadvisor.com/rated.PremiereRemodelingGroup.109082639.html" },
    { quote: "They did a bathroom remodel at my house. It looked great.", rating: 5, name: "Collin", project: "Bathroom remodel", source: "Google", url: "https://www.google.com/maps?cid=12420721086828095170" }
  ],

  /* Estimator rates: [low, high] per unit, installed, average market pricing. */
  rates: {
    deck: { label: "Composite deck", perSqFt: [40, 55], railing: [35, 55] },
    fence: {
      vinyl: { label: "Vinyl privacy fence, 6 ft", perFt: [35, 50] },
      wood: { label: "Wood privacy fence, 6 ft", perFt: [30, 45] },
      gate: [450, 1200]
    },
    lvp: { label: "LVP flooring", perSqFt: [7, 8] }
  },

  /* Photo descriptions for screen readers (alt text). Add one line for every new photo. */
  alts: {
    "assets/img/projects/whole-home-flip-1.jpg": "Open white kitchen with a quartz peninsula, black faucet, pendant light and wood-look floors",
    "assets/img/projects/whole-home-flip-2.jpg": "White shaker cabinets, herringbone backsplash and stainless range, microwave and refrigerator",
    "assets/img/projects/whole-home-flip-3.jpg": "Kitchen peninsula open to a bright living room with wood-look plank floors",
    "assets/img/projects/whole-home-flip-4.jpg": "White kitchen with quartz counters, black faucet, floating wood shelves and stainless appliances",
    "assets/img/projects/whole-home-flip-5.jpg": "Bright bonus room with windows on two walls and a glass-paned door to the yard",
    "assets/img/projects/whole-home-flip-6.jpg": "Empty room with wood-look plank floors, two windows and a wood-blade ceiling fan",
    "assets/img/projects/whole-home-flip-7.jpg": "View across the quartz peninsula into the white kitchen, with a black and wood pendant light",
    "assets/img/projects/whole-home-flip-8.jpg": "Bathroom with a white double vanity, matte-black faucets and a large black-framed mirror",
    "assets/img/projects/whole-home-flip-9.jpg": "Black-grid glass shower beside two floating wood shelves",
    "assets/img/projects/trex-deck-1.jpg": "Gray Trex composite deck with black railings, a covered grill and woods beyond the yard",
    "assets/img/projects/trex-deck-2.jpg": "Gray composite deck boards and black railing overlooking a fenced yard and trees",
    "assets/img/projects/trex-deck-3.jpg": "Corner of the composite deck beside the house, with black railing and a covered grill",
    "assets/img/projects/trex-deck-4.jpg": "Raised composite deck seen from the yard, with black railings and lattice skirting",
    "assets/img/projects/trex-deck-5.jpg": "Wide composite stairs with black railings leading up to the deck",
    "assets/img/projects/trex-deck-6.jpg": "Composite deck and black railing with the backyard below",
    "assets/img/projects/covered-deck-1.jpg": "Raised deck with a gabled timber roof, white and black railings, and a table set up in the yard",
    "assets/img/projects/covered-deck-2.jpg": "Covered deck with exposed wood rafters and stairs down to the yard",
    "assets/img/projects/bathroom-before.jpg": "Bathroom before: framed corner shower stall and white square floor tile",
    "assets/img/projects/bathroom-after.jpg": "Bathroom after: glass shower with dark arabesque tile, brass fixtures and marble hexagon floor",
    "assets/img/projects/screened-porch-1.jpg": "Screened porch on a raised deck beside a backyard pool",
    "assets/img/projects/screened-porch-2.jpg": "White screened porch with a gabled roof on wood posts at the back of a house",
    "assets/img/projects/composite-deck-white-rail-1.jpg": "Long gray composite deck with white railings along the back of a house",
    "assets/img/projects/porch-builds-1.jpg": "Front of a split-level home with a small gabled entry porch over the front door",
    "assets/img/projects/porch-builds-2.jpg": "Small covered back-door porch opening onto a brick patio"
  },

  /* Only add photos Premiere Remodeling took or has written permission to use. MLS or listing photos need confirmed usage rights.
     (Whole-home renovation photos: rights confirmed by Michael Lopez, Dec 26, 2026.)
     Projects. category: Kitchens | Bathrooms | Whole home | Outdoor. featured: shown on the home page.
     image = cover photo; gallery = more photos; before/after = shows a drag-to-compare slider. */
  projects: [
    { id: "trex-deck", title: "Trex composite deck with black railings", category: "Outdoor", location: "Central Virginia", date: "Aug 2026", featured: true,
      description: "Trex Rocky Harbor composite decking with matching fascia, black railings and black post sleeves, plus a wide stair down to the yard. Clean, modern and low-maintenance.",
      image: "assets/img/projects/trex-deck-1.jpg",
      gallery: ["assets/img/projects/trex-deck-5.jpg", "assets/img/projects/trex-deck-2.jpg", "assets/img/projects/trex-deck-3.jpg", "assets/img/projects/trex-deck-4.jpg", "assets/img/projects/trex-deck-6.jpg"] },
    { id: "whole-home-flip", title: "Whole-home renovation", category: "Whole home", location: "Central Virginia", date: "Oct 2025", featured: true,
      description: "A top-to-bottom renovation: a white shaker kitchen with quartz counters, herringbone backsplash, stainless appliances and pendant lights; wood-look plank floors throughout; a bright bonus room; and a modern bath with matte-black fixtures, a black-grid glass shower panel and floating wood shelves.",
      image: "assets/img/projects/whole-home-flip-1.jpg",
      gallery: ["assets/img/projects/whole-home-flip-2.jpg", "assets/img/projects/whole-home-flip-3.jpg", "assets/img/projects/whole-home-flip-4.jpg", "assets/img/projects/whole-home-flip-7.jpg", "assets/img/projects/whole-home-flip-5.jpg", "assets/img/projects/whole-home-flip-6.jpg", "assets/img/projects/whole-home-flip-8.jpg", "assets/img/projects/whole-home-flip-9.jpg"] },
    { id: "green-kitchen", title: "Kitchen with green cabinetry", category: "Kitchens", location: "Central Virginia", featured: true,
      description: "Green cabinets with gold hardware, clay-look tile, white quartz counters and backsplash, a pot filler, stainless appliances and hardwood floors.",
      image: "https://static.wixstatic.com/media/0932d0_d7dc14d7424443d7b04483a322218898~mv2.jpg" },
    { id: "covered-deck", title: "Covered deck pavilion", category: "Outdoor", location: "Central Virginia", date: "Apr 2026", featured: true,
      description: "A timber-framed covered deck that turns the backyard into an outdoor room: a gabled wood roof over a raised deck with white railings and stairs.",
      image: "assets/img/projects/covered-deck-1.jpg", gallery: ["assets/img/projects/covered-deck-2.jpg"] },
    { id: "bathroom-transformation", title: "Bathroom transformation", category: "Bathrooms", location: "Central Virginia", date: "Mar 2025", featured: false,
      description: "From a dated corner shower stall to a spa-style bath: a glass shower with dark arabesque tile and brass fixtures, a wood-paneled tub and shower surround, marble hexagon floor tile and a wood vanity.",
      image: "assets/img/projects/bathroom-after.jpg", before: "assets/img/projects/bathroom-before.jpg", after: "assets/img/projects/bathroom-after.jpg" },
    { id: "screened-porches", title: "Screened porches", category: "Outdoor", location: "Central Virginia", date: "Mar 2025", featured: false,
      description: "Screened porches built on raised decks, with white railings and gabled roofs, including one overlooking a backyard pool.",
      image: "assets/img/projects/screened-porch-2.jpg", gallery: ["assets/img/projects/screened-porch-1.jpg"] },
    { id: "composite-deck-white", title: "Composite deck with white railings", category: "Outdoor", location: "Central Virginia", date: "May 2026", featured: false,
      description: "A new gray composite deck with white railings off the back of the house, photographed as the build wrapped up.",
      image: "assets/img/projects/composite-deck-white-rail-1.jpg" },
    { id: "porch-builds", title: "Front and back porch builds", category: "Outdoor", location: "Central Virginia", date: "Aug 2026", featured: false,
      description: "Small porch builds that add curb appeal: a gabled front entry porch, and a covered back-door porch with new stairs.",
      image: "assets/img/projects/porch-builds-1.jpg", gallery: ["assets/img/projects/porch-builds-2.jpg"] },
    { id: "investor-remodel", title: "Investor-ready full remodel", category: "Whole home", location: "Henrico County", featured: false,
      description: "Opened the wall to the kitchen, refinished cabinets, new flooring and paint, updated bathrooms, a resurfaced tub, new fixtures and countertops.",
      image: "https://static.wixstatic.com/media/0932d0_364178fc2dfc44919c371727be561f2d~mv2.jpg" },
    { id: "deck-gazebo", title: "Deck & gazebo", category: "Outdoor", location: "Central Virginia", featured: false,
      description: "A new deck and gazebo that turn the backyard into comfortable outdoor living space.",
      image: "https://static.wixstatic.com/media/0932d0_f462f32e226848c39381c32aef33982e~mv2.jpg" },
    { id: "custom-pergola", title: "Custom pergola", category: "Outdoor", location: "Central Virginia", featured: false,
      description: "Materials and footprint chosen together with the homeowners to suit the yard and how they use it.",
      image: "https://static.wixstatic.com/media/0932d0_05f4d7f6f7fb4d9d8884ae3e92b1342b~mv2.jpg" },
    { id: "quartz-kitchen", title: "Quartz kitchen, reworked layout", category: "Kitchens", location: "Central Virginia", featured: false,
      description: "Quartz countertops, modern cabinetry and a flipped kitchen layout, part of a whole-house renovation.",
      image: "https://static.wixstatic.com/media/0932d0_f78315a8a5834f1db4c9f9e6a030c77d~mv2.jpg" },
    { id: "complete-remodel", title: "Complete home remodel", category: "Whole home", location: "Central Virginia", featured: false,
      description: "A demanding top-to-bottom remodel, run efficiently and built around what the homeowner needed.",
      image: "https://static.wixstatic.com/media/0932d0_aaa165028d794ea68d061c0c4375a5ff~mv2.webp" }
  ]
};
