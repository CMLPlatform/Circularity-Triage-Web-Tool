// ---------- Questions ----------
// ---------- Example Question ---
//Turn_on: {
//advanced: "0"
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
  // ===================== QUESTIONS =====================

  Turn_on: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the power button light up?",
    body: "Turn on the Xbox 360 console by pressing the silver button, does the button light up?",
    answers: [
      { label: "Yes", next: "buttonColour" },
      { label: "No", next: "powerSupplyConnected" },
    ],
  },

  powerSupplyConnected: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Is the power supply securely connected?",
    body: "Is the power supply securely connected to the console and the power outlet?",
    answers: [
      { label: "Yes", next: "powerSupplyLight" },
      { label: "No", next: "adjustPowerSupply" },
    ],
  },

  adjustPowerSupply: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Adjust the power supply",
    body: "Push the power supply plug firmly into the console and the other end firmly into the power outlet, then try turning the console on again.",
    answers: [{ label: "Done", next: "Turn_on" }],
  },

  powerSupplyLight: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Is there a light on the power supply?",
    body: "Look at the power supply brick. Is there a light on it?",
    answers: [
      { label: "Yes", next: "powerSupplyLightColour" },
      { label: "No", next: "powerSupplyReplace" },
    ],
  },

  powerSupplyLightColour: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "What colour is the light?",
    body: "What colour is the light on the power supply?",
    answers: [
      { label: "Green", next: "powerConnectorRepair" },
      { label: "Other", next: "powerSupplyReplace" },
    ],
  },

  buttonColour: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the button light green or red?",
    body: "Look at the colour of the light around the power button.",
    answers: [
      { label: "Green", next: "displayLights" },
      { label: "Red", next: "redLightType" },
    ],
  },

  redLightType: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Is the red light flashing or constant?",
    body: "Watch the red light for a few seconds. Is it flashing or constantly on?",
    answers: [
      { label: "Flashing", next: "coolDownConsole" },
      { label: "Constant", next: "redRingOfDeath" },
    ],
  },

  coolDownConsole: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Cool down and clean the console",
    body: "Let the console cool down, clean the console and make sure there is enough space around it for ventilation.",
    answers: [{ label: "Done", next: "overheatPersists" }],
  },

  overheatPersists: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the issue persist?",
    body: "Turn the console on again. Is the red light still flashing?",
    answers: [
      { label: "Yes", next: "heatSinkFanRepair" },
      { label: "No", next: "buttonColour" },
    ],
  },

  displayLights: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the display light up?",
    body: "Is there a picture on your TV or monitor?",
    answers: [
      { label: "Yes", next: "mainMenuLoads" },
      { label: "No", next: "hdmiConnected" },
    ],
  },

  mainMenuLoads: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the main menu load up correctly?",
    body: "Wait for the console to finish starting. Does the main menu load correctly?",
    answers: [
      { label: "Yes", next: "turnOnController" },
      { label: "No", next: "restartConsole" },
    ],
  },

  restartConsole: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Restart the console",
    body: "Turn the console off completely, wait a few seconds, and turn it on again.",
    answers: [{ label: "Done", next: "restartPersists" }],
  },

  restartPersists: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the issue persist?",
    body: "After restarting, does the main menu still fail to load correctly?",
    answers: [
      { label: "Yes", next: "hardDriveMotherboardRepair" },
      { label: "No", next: "turnOnController" },
    ],
  },

  turnOnController: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Turn on the controller",
    body: "Press the Xbox Guide button in the centre of the controller to turn it on.",
    answers: [{ label: "Done", next: "controllerLight" }],
  },

  controllerLight: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the light on the controller turn on?",
    body: "Is the light ring on the controller lit up?",
    answers: [
      { label: "Yes", next: "controllerReacts" },
      { label: "No", next: "replaceBatteries" },
    ],
  },

  replaceBatteries: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Replace the batteries",
    body: "Put fresh batteries in the controller, then try turning it on again.",
    answers: [{ label: "Done", next: "batteriesPersist" }],
  },

  batteriesPersist: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the problem persist?",
    body: "With fresh batteries, does the controller still fail to turn on?",
    answers: [
      { label: "Yes", next: "batteryContactsRust" },
      { label: "No", next: "controllerReacts" },
    ],
  },

  batteryContactsRust: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Are the battery contacts covered in rust?",
    body: "Open the battery compartment and look at the metal contacts of the battery holder. Are they covered in rust?",
    answers: [
      { label: "Yes", next: "cleanBatteryContacts" },
      { label: "No", next: "damagedControllerReplace" },
    ],
  },

  cleanBatteryContacts: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Clean the contacts of the battery holder",
    body: "Gently clean the rust off the battery contacts, then reinsert the batteries and try again.",
    answers: [{ label: "Done", next: "contactsPersist" }],
  },

  contactsPersist: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the problem persist?",
    body: "After cleaning the contacts, does the controller still fail to turn on?",
    answers: [
      { label: "Yes", next: "damagedControllerReplace" },
      { label: "No", next: "controllerReacts" },
    ],
  },

  controllerReacts: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the console react to the controller?",
    body: "Press buttons on the controller. Does the console react to them?",
    answers: [
      { label: "Yes", next: "insertDisc" },
      { label: "No", next: "controllerLightMode" },
    ],
  },

  controllerLightMode: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Is the light on the controller flashing or constant?",
    body: "Look at the light ring on the controller. Is it flashing or constantly lit?",
    answers: [
      { label: "Flashing", next: "pairController" },
      { label: "Constant", next: "buttonsPress" },
    ],
  },

  pairController: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Try to pair the controller to the Xbox",
    body: "Pair the controller with the console using the connect buttons on the console and on the controller.",
    answers: [{ label: "Done", next: "pairPersists" }],
  },

  pairPersists: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the problem persist?",
    body: "After pairing, does the console still not react to the controller?",
    answers: [
      { label: "Yes", next: "pairDifferentController" },
      { label: "No", next: "insertDisc" },
    ],
  },

  pairDifferentController: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the problem persist with a different controller?",
    body: "Try a different controller if available. Does the same problem happen?",
    answers: [
      { label: "Yes", next: "wifiCardReplace" },
      { label: "No", next: "damagedControllerReplace" },
    ],
  },

  buttonsPress: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Do the buttons press correctly and fully?",
    body: "Press every button on the controller. Do they all press down and spring back correctly?",
    answers: [
      { label: "Yes", next: "buttonsDifferentController" },
      { label: "No", next: "damagedControllerReplace" },
    ],
  },

  // NOTE: Yes/No branches below are transcribed exactly as drawn. They are the
  // reverse of "pairDifferentController" above (Yes -> Wi-Fi card there). Swap
  // the two `next` values if the diagram is the one that is wrong.
  buttonsDifferentController: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the problem persist with a different controller?",
    body: "Try a different controller if available. Does the same problem happen?",
    answers: [
      { label: "Yes", next: "wifiCardReplace" },
      { label: "No", next: "damagedControllerReplace" },
    ],
  },

  insertDisc: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Insert a game disc",
    body: "Open the disc drive, insert a game disc and close it.",
    answers: [{ label: "Done", next: "discDriveWorks" }],
  },

  discDriveWorks: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the disc drive open and close?",
    body: "Does the disc tray open and close properly?",
    answers: [
      { label: "Yes", next: "discRead" },
      { label: "No", next: "paperClipEject" },
    ],
  },

  paperClipEject: {
    advanced: "1",
    skip: "discDriveRepair",
    type: "question",
    text: "Manually open the disc drive",
    body: "Remove the side panel and insert a paper clip into the yellow hole.",
    answers: [{ label: "Done", next: "discDriveOpens" }],
  },

  discDriveOpens: {
    advanced: "1",
    skip: "",
    type: "question",
    text: "Does the disc drive open?",
    body: "After using the paper clip, does the disc drive open?",
    answers: [
      { label: "Yes", next: "discDriveCloses" },
      { label: "No", next: "discDriveRepair" },
    ],
  },

  discDriveCloses: {
    advanced: "1",
    skip: "",
    type: "question",
    text: "Does the disc drive close with a gentle push?",
    body: "Gently push the tray closed. Does it close?",
    answers: [
      { label: "Yes", next: "discDriveOpenButtonRepair" },
      { label: "No", next: "discDriveRepair" },
    ],
  },

  discRead: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Is the disc read?",
    body: "Does the console recognise and read the disc?",
    answers: [
      { label: "Yes", next: "runGame" },
      { label: "No", next: "insertAnotherDisc" },
    ],
  },

  insertAnotherDisc: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Insert another disc if available",
    body: "Replace the disc with a different game disc.",
    answers: [{ label: "Done", next: "anotherDiscRead" }],
  },

  anotherDiscRead: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Is the disc read?",
    body: "Does the console recognise and read the other disc?",
    answers: [
      { label: "Yes", next: "gameDiscReplace" },
      { label: "No", next: "discDriveRepair" },
    ],
  },

  runGame: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Run a game",
    body: "Start the game from the disc.",
    answers: [{ label: "Done", next: "gameRuns" }],
  },

  gameRuns: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the game run properly?",
    body: "Play for a few minutes. Does the game run properly?",
    answers: [
      { label: "Yes", next: "wifiConnects" },
      { label: "No", next: "gameTurnsOff" },
    ],
  },

  wifiConnects: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the console connect to Wi-Fi?",
    body: "Check the network settings. Does the console connect to your Wi-Fi?",
    answers: [
      { label: "Yes", next: "allWorking" },
      { label: "No", next: "otherDevicesWifi" },
    ],
  },

  otherDevicesWifi: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Can other devices connect to the Wi-Fi?",
    body: "Try connecting a phone or laptop to the same Wi-Fi network.",
    answers: [
      { label: "Yes", next: "wifiCardRepair" },
      { label: "No", next: "checkRouter" },
    ],
  },

  checkRouter: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Check the Wi-Fi router",
    body: "Check that the router is on and working, and restart it if needed.",
    answers: [{ label: "Done", next: "wifiConnects" }],
  },

  gameTurnsOff: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the game turn off randomly?",
    body: "Does the console switch off or freeze randomly while running the game?",
    answers: [
      { label: "Yes", next: "differentGame" },
      { label: "No", next: "savedGames" },
    ],
  },

  differentGame: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the problem persist with a different game?",
    body: "Try a different game disc. Does the same problem happen?",
    answers: [
      { label: "Yes", next: "coolDownGame" },
      { label: "No", next: "damagedDisc" },
    ],
  },

  coolDownGame: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Cool down and clean the console",
    body: "Let the console cool down, clean the console and make sure there is enough space around it for ventilation.",
    answers: [{ label: "Done", next: "coolDownPersists" }],
  },

  coolDownPersists: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the problem persist?",
    body: "Does the game still turn off randomly?",
    answers: [
      { label: "Yes", next: "heatSinkFanRepair" },
      { label: "No", next: "gameRuns" },
    ],
  },

  savedGames: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Can you access your saved games?",
    body: "Check whether your saved games load.",
    answers: [
      { label: "Yes", next: "wifiConnects" },
      { label: "No", next: "hardDriveMotherboardRepair" },
    ],
  },

  hdmiConnected: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Is the HDMI cable firmly connected?",
    body: "Is the HDMI cable firmly connected to the console and the display?",
    answers: [
      { label: "Yes", next: "differentTv" },
      { label: "No", next: "adjustCable" },
    ],
  },

  adjustCable: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Adjust the cable",
    body: "Push the HDMI cable firmly into the console and into the display.",
    answers: [{ label: "Done", next: "hdmiConnected" }],
  },

  differentTv: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Connect the Xbox to a different TV",
    body: "Connect the console to a different TV or display.",
    answers: [{ label: "Done", next: "displayIssuePersists" }],
  },

  displayIssuePersists: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the issue persist?",
    body: "On the different TV, is there still no picture?",
    answers: [
      { label: "Yes", next: "displayReplace" },
      { label: "No", next: "differentCable" },
    ],
  },

  differentCable: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Use a different HDMI cable",
    body: "Connect the Xbox to the TV using a different cable if available.",
    answers: [{ label: "Done", next: "hdmiPersists" }],
  },

  hdmiPersists: {
    advanced: "0",
    skip: "",
    type: "question",
    text: "Does the problem persist?",
    body: "With the different cable, is there still no picture?",
    answers: [
      { label: "Yes", next: "hdmiPortRepair" },
      { label: "No", next: "hdmiCableReplace" },
    ],
  },

  // ===================== RESULTS =====================
  // Results that continue the flow in the diagram carry an extra `next` field.

  allWorking: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "All is working",
    body: "Your Xbox passed every check.",
    steps: ["No repair is needed. Enjoy your console!"],
  },

  powerSupplyReplace: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Replace the power supply",
    body: "The power supply is faulty or not delivering power.",
    steps: [
      "Unplug the power supply from the wall and the console.",
      "Get a compatible replacement power supply.",
      "Connect the new power supply to the console and the wall outlet.",
      "Turn the console on.",
    ],
  },

  powerConnectorRepair: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Repair the Xbox power connector",
    body: "The power supply is working, so the fault is most likely the power connector on the console.",
    steps: [
      "Unplug the console and the power supply.",
      "Inspect the power connector on the console for damage.",
      "Have the connector repaired or replaced.",
    ],
  },

  redRingOfDeath: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Red Ring of Death - repair",
    body: "A constant red light indicates a serious hardware fault.",
    steps: [
      "Turn the console off and unplug it.",
      "Do not keep power cycling the console.",
      "Have the console repaired.",
    ],
  },

  heatSinkFanRepair: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Heat sink / fan - repair",
    body: "The console keeps overheating, so the cooling system needs attention.",
    steps: [
      "Turn the console off and unplug it.",
      "Inspect the heat sink and fan for dust or damage.",
      "Clean or replace the heat sink and fan.",
    ],
  },

  hardDriveMotherboardRepair: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Xbox motherboard / hard drive - repair",
    body: "The problem points to a fault with the hard drive or the motherboard.",
    steps: [
      "Back up any data you can.",
      "Check the hard drive connection.",
      "Have the hard drive or motherboard repaired or replaced.",
    ],
  },

  damagedControllerReplace: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Damaged controller - replace",
    body: "The controller is damaged and should be replaced.",
    steps: [
      "Get a replacement controller.",
      "Pair it with the console.",
      "Continue with the controller triage.",
    ],
    next: "controllerTriage",
  },

  controllerTriage: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Triage - Controller",
    body: "Continue with the separate controller triage flow.",
    steps: ["Follow the controller triage process."],
  },

  wifiCardRepair: {
    advanced: "2",
    skip: "internalWifiCardReplacement",
    type: "result",
    title: "Xbox Wi-Fi card - repair",
    body: "Other devices connect to your Wi-Fi, so the fault is probably the console's Wi-Fi card.",
    steps: [
      "Turn the console off and unplug it.",
      "Open the console and check the Wi-Fi card and its connection.",
      "Repair the Wi-Fi card.",
    ],
  },

  wifiCardReplace: {
    advanced: "2",
    skip: "internalWifiCardReplacement",
    type: "result",
    title: "Xbox Wi-Fi card - replace",
    body: "The problem follows the console, not the controller, which points to the console's Wi-Fi card.",
    steps: [
      "Turn the console off and unplug it.",
      "Open the console and remove the old Wi-Fi card.",
      "Install a new Wi-Fi card.",
    ],
  },

  internalWifiCardReplacement: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Internal part replacement - Wi-Fi card",
    body: "The Wi-Fi card is an internal part and needs to be replaced by a repair service.",
    steps: [
      "Take the console to a repair service.",
      "Ask them to replace the internal Wi-Fi card.",
    ],
  },

  damagedDisc: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Damaged disc",
    body: "The problem only happens with one game, so the disc is damaged.",
    steps: [
      "Inspect the disc for scratches or damage.",
      "Replace the disc.",
    ],
  },

  gameDiscReplace: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Game disc - replace",
    body: "The other disc works, so the first disc is the problem.",
    steps: [
      "Replace the game disc that was not read.",
      "Insert the new disc and check that it is read.",
    ],
    next: "discRead",
  },

  discDriveRepair: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Disc drive - repair",
    body: "The disc drive is faulty.",
    steps: [
      "Remove any disc from the drive if you can.",
      "Have the disc drive repaired or replaced.",
    ],
  },

  discDriveOpenButtonRepair: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Disc drive open button - repair",
    body: "The tray opens and closes by hand, so the eject button is the problem.",
    steps: [
      "Inspect the disc drive open button.",
      "Have the open button repaired or replaced.",
    ],
  },

  displayReplace: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Display - replace",
    body: "The problem also happens on a different TV, so the display is faulty.",
    steps: [
      "Replace your display.",
    ],
  },

  hdmiPortRepair: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "Xbox HDMI port - repair",
    body: "The problem persists with a different cable, so the HDMI port on the console is faulty.",
    steps: [
      "Inspect the HDMI port on the console for damage.",
      "Have the HDMI port repaired.",
    ],
  },

  hdmiCableReplace: {
    advanced: "0",
    skip: "",
    type: "result",
    title: "HDMI cable - replace",
    body: "The different cable fixed the problem, so the original HDMI cable is faulty.",
    steps: [
      "Replace the HDMI cable.",
    ],
  },
};
