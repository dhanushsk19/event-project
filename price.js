const params = new URLSearchParams(window.location.search);
const event = params.get("event");

const pricingData = {
  pop: {
    title: "P-POP CULTURE",
    prices: ["General ₹1,499", "VIP ₹3,499"]
  },
  one: {
    title: "ONE OF ONE",
    prices: ["General ₹1,999", "VIP ₹4,999"]
  },
  casa: {
    title: "CASA BARCADI",
    prices: ["Regular ₹999", "Premium ₹2,499"]
  },
  arijit: {
    title: "KING OF PLAYBACK SINGING",
    prices: ["Silver ₹1,299", "Gold ₹3,999"]
  },
  mask: {
    title: "MASK MAN MUSICAL",
    prices: ["Regular ₹899", "VIP ₹2,199"]
  },
  ani: {
    title: "ARAMBIKALAMA",
    prices: ["Fan Pit ₹1,599", "VIP ₹4,499"]
  },
};

document.getElementById("eventTitle").innerText =
  pricingData[event].title;

document.getElementById("pricingBox").innerHTML =
  pricingData[event].prices.map(p => `<p>${p}</p>`).join("");
