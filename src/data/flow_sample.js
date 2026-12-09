// ---------- Questions ----------
// ---------- Example Question ---
//Turn_on: {
//advanced: "0"
//skip: "underSink",
//type: "question",
//text: "Does the power button light up?",
//body: "Turn on the Xbox 360 console by pressing the silver button, does the button light up?",
//answers: [
//    { label: "Yes", next: "singleHandle" },
//    { label: "No", next: "underSink" },
//    { label: "maybe", next: "cartridge" },
//],
//},
// ---------- Results ----------
// ---------- Example Result ---
//cartridge: {
//advanced:"1"
//skip: "underSink",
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
export const START = "Turn_on";
export const nodes = {
// ---------- Questions ----------
// ---------- Results ------------
}