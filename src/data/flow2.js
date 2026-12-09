export const START = "Turn_on";
export const nodes = {
// ---------- Questions ----------
// ---------- Example Question ---
//Turn_on: {
//type: "question",
//text: "Does the power button light up?",
//body: "Turn on the Xbox 360 console by pressing the silver button, does the button light up?",
//answers: [
//    { label: "Yes", next: "singleHandle" },
//    { label: "No", next: "underSink" },
//    { label: "maybe", next: "cartridge" },
//],
//},

Turn_on: {
type: "question",
text: "Turn on the Xbox 6969696969",
body: "Turn on the Xbox 360 console by pressing the silver button",
answers: [
    { label: "Done", next: "powerlight" },
],
},
powerlight: {
type: "question",
text: "Does the power button light up?",
answers: [
    { label: "Yes", next: "lightcolour" },
    { label: "No", next: "washer" },
],
},
lightcolour: {
type: "question",
text: "Is the button glowing Green or Red?",
answers: [
    { label: "Green", next: "oRing" },
    { label: "Red", next: "supplyLine" },
],
},
// ---------- Results ----------
// ---------- Example Result ---
//cartridge: {
//type: "result",
//title: "Replace the cartridge",
//body: "Single-handle faucets usually drip because the cartridge is worn.",
//steps: [
//"Shut off the water valves under the sink.",
//"Pop off the handle cap and remove the handle screw.",
//"Pull out the old cartridge and take it to the store to match it.",
//"Insert the new cartridge and reassemble.",
//],
//},
cartridge: {
type: "result",
title: "Replace the cartridge",
body: "Single-handle faucets usually drip because the cartridge is worn.",
steps: [
"Shut off the water valves under the sink.",
"Pop off the handle cap and remove the handle screw.",
"Pull out the old cartridge and take it to the store to match it.",
"Insert the new cartridge and reassemble.",
],
},
washer: {
type: "result",
title: "Replace the rubber washer",
body: "Two-handle faucets drip when the washer under the stem wears out.",
steps: [
"Shut off the water and open the tap to drain it.",
"Unscrew the handle and the stem.",
"Swap the washer at the bottom of the stem for a new one.",
],
},
supplyLine: {
type: "result",
title: "Check the supply lines",
body: "A leak under the sink is usually a loose or cracked supply hose. Tighten the nuts a quarter turn; if it still leaks, replace the hose.",
},
oRing: {
type: "result",
title: "Replace the O-ring",
body: "Water around the base of the handle points to a worn O-ring on the stem.",
},
};
