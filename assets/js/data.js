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
    /* "key for info@premiereremodeling.com", */
    /* "key for michael@premiereremodeling.com" */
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

  /* Projects. category: Kitchens | Whole home | Outdoor. featured: shown on the home page. */
  projects: [
    { id: "green-kitchen", title: "Kitchen with green cabinetry", category: "Kitchens", location: "Central Virginia", featured: true,
      description: "Green cabinets with gold hardware, clay-look tile, white quartz counters and backsplash, a pot filler, stainless appliances and hardwood floors.",
      image: "https://static.wixstatic.com/media/0932d0_d7dc14d7424443d7b04483a322218898~mv2.jpg" },
    { id: "investor-remodel", title: "Investor-ready full remodel", category: "Whole home", location: "Henrico County", featured: true,
      description: "Opened the wall to the kitchen, refinished cabinets, new flooring and paint, updated bathrooms, a resurfaced tub, new fixtures and countertops.",
      image: "https://static.wixstatic.com/media/0932d0_364178fc2dfc44919c371727be561f2d~mv2.jpg" },
    { id: "deck-gazebo", title: "Deck & gazebo", category: "Outdoor", location: "Central Virginia", featured: true,
      description: "A new deck and gazebo that turn the backyard into comfortable outdoor living space.",
      image: "https://static.wixstatic.com/media/0932d0_f462f32e226848c39381c32aef33982e~mv2.jpg" },
    { id: "custom-pergola", title: "Custom pergola", category: "Outdoor", location: "Central Virginia", featured: true,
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
