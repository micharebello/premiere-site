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

  /* Review profiles. Leave "" to hide a platform. */
  reviews: [
    { name: "BBB", note: "A+ rating · Accredited Business", url: "https://www.bbb.org/search?find_text=Premiere%20Remodeling%20Group%20LLC&find_loc=North%20Chesterfield%2C%20VA" },
    { name: "Google", note: "Google Business Profile", url: "" },
    { name: "Home Depot", note: "Pro Referral · Top Pro", url: "" },
    { name: "Houzz", note: "Projects and reviews", url: "" },
    { name: "Yelp", note: "Customer reviews", url: "" },
    { name: "Facebook", note: "Recommendations", url: "" },
    { name: "Angi", note: "Verified reviews", url: "" },
    { name: "Nextdoor", note: "Neighbor recommendations", url: "" }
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

  /* Projects. category: Kitchens | Bathrooms | Whole home | Outdoor. featured: shown on the home page.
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
