// ---------- Questions ----------
// ---------- Example Question ---
//Turn_on: {
//advanced: "0",
//skip:""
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
//advanced:"1",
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
Turn_on: {
advanced: "0",
skip: "",
type: "question",
text: "Press the button on the Test Object 2",
body: "Press the hexagonal rubby button on the top of the object",
answers: [
    { label: "Done", next: "Rubby" }
],
},
Rubby: {
advanced: "0",
skip: "",
type: "question",
text: "Does the rubby start to glow?",
body: "Observe the rubby for a faint ominous glow",
answers: [
    { label: "Yes", next: "soul_peril" },
    { label: "No", next: "all_is_fine" }
],
},
soul_peril: {
advanced: "1",
skip: "all_is_doomed",
type: "question",
text: "Flip the Test Object 2 and replace the soul stabilizer",
answers: [
    { label: "Done", next: "is_it_good" }
],
},
is_it_good: {
advanced: "0",
skip: "",
type: "question",
text: "Does the rubby still glow?",
answers: [
    { label: "Yes", next: "all_is_doomed" },
    { label: "No", next: "all_is_fine"}
],
},


// ---------- Results ------------
all_is_fine: {
advanced:"0",
skip: "",
type: "result",
title: "Your soul will not be devoured!",
body: "Could have been worse!",
},
all_is_doomed: {
advanced:"0",
skip: "",
type: "result",
title: "You foolish mortal, you have doomed us all",
body:"!!!!!" 
}
}