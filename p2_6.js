const guests = {
  ANTONY: {
    title: "General",
    region: "Rome",
    dietaryPreference: "Vegetarian",
    pastGifts: ["Golden Laurel", "Chariot"]
  },
  CICERO: {
    title: "Orator",
    region: "Arpinum",
    dietaryPreference: "Omnivore",
    pastGifts: ["Scroll of Proverbs", "Quill"]
  }
};
guests.BRUTUS = {
    title: "Senator",
    region: "Rome",
    dietaryPreference: "Vegan",
    pastGifts: ["Silver Dagger", "Marble Bust"],
}
guests.CICERO.pastGifts.push("Golden Lyre");
console.log(guests.ANTONY.region);
delete guests.CICERO;
generalProfile = guests.ANTONY;
generalProfile.ANTONY.region = "Egypt";
// Egypt, because the two arrays are set equal in reference to each other,
// so changing one changes the other.