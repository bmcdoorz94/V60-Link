/* Level 1 to 10 (Kyle, 2026-12-18: "everything easier to read, or to become level 1 to level 10 in terms of knowing
   their car, being their own mechanic for their vehicle"). Ten levels from reading the dash to running your own repairs.
   No points and nothing locked. Each level only points at pages the app already has.
   V60_LEVELS: n, t (name), can ("You can ..."), steps {id (never reuse or rename: saved ticks use it), t, go (a jump),
   diy (a how-to job id: marking that job done ticks the step)}, note.
   V60_SHORT: three plain lines for the top of each part page: what it does, check, do. Same facts as that part's page.
   "{oil}" becomes the owner's own oil-change miles. */
window.V60_LEVELS = [
  { n: 1, t: "Know your dash", can: "You can tell “stop now” from “book it soon”.", steps: [
    { id: "1a", t: "Learn what red and amber lights mean", go: "kb:a-lights" },
    { id: "1b", t: "Look up one dash message", go: "tab:dashmsg" },
    { id: "1c", t: "Open each reading on Home and see what normal is", go: "tab:car" } ] },
  { n: 2, t: "Know your car", can: "You can name the main parts under the hood and say what each one does.", steps: [
    { id: "2a", t: "Read how your engine works", go: "kb:a-drivee" },
    { id: "2b", t: "Open the hood and find five of its parts", go: "view:bay" },
    { id: "2c", t: "Walk through the five areas of the car", go: "tab:know" } ] },
  { n: 3, t: "Check it yourself", can: "You can catch a problem early, with no tools but a tire gauge.", steps: [
    { id: "3a", t: "Check the oil level", go: "diy:j-oilcheck", diy: "j-oilcheck" },
    { id: "3b", t: "Check coolant, brake and washer fluid", go: "diy:j-fluids", diy: "j-fluids" },
    { id: "3c", t: "Set the tire pressures", go: "diy:j-tires", diy: "j-tires" } ] },
  { n: 4, t: "Run the schedule", can: "You decide what the car needs next, not the shop.", steps: [
    { id: "4a", t: "See what is due now", go: "fold:due" },
    { id: "4b", t: "Log the last oil change", go: "tab:records" },
    { id: "4c", t: "Check the four recalls against your VIN", go: "tab:bulletins" },
    { id: "4d", t: "Pick your shop and what to ask for", go: "ans:a-oilshop" } ] },
  { n: 5, t: "Handle a breakdown", can: "You can get going again after a dead battery, a flat tire or a blown fuse.", steps: [
    { id: "5a", t: "Learn to jump-start the car", go: "diy:j-jump", diy: "j-jump" },
    { id: "5b", t: "Practice changing a wheel at home", go: "diy:j-wheel", diy: "j-wheel" },
    { id: "5c", t: "Find the fuse boxes and check a fuse", go: "diy:j-fuse", diy: "j-fuse" } ] },
  { n: 6, t: "First repairs", can: "You can replace the easy parts with basic hand tools.", steps: [
    { id: "6a", t: "Replace the cabin air filter", go: "diy:j-cabin", diy: "j-cabin" },
    { id: "6b", t: "Replace the engine air filter", go: "diy:j-airfilter", diy: "j-airfilter" },
    { id: "6c", t: "Replace the wiper blades", go: "diy:j-wipers", diy: "j-wipers" } ] },
  { n: 7, t: "Read the car’s computer", can: "You can plug in, read a code and say what it points to.", steps: [
    { id: "7a", t: "Run a health check with the adapter", go: "tab:live" },
    { id: "7b", t: "Look up a code and what causes it", go: "tab:diag" },
    { id: "7c", t: "Follow a yes-or-no guide to the end", go: "tab:trouble" } ] },
  { n: 8, t: "Work under the car", can: "You can lift the car safely and change your own oil.", steps: [
    { id: "8a", t: "Get a jack, stands and a torque wrench", go: "tab:glove" },
    { id: "8b", t: "Change the oil and filter", go: "diy:j-oil", diy: "j-oil" },
    { id: "8c", t: "Look for leaks while you are under there", go: "item:leaks" } ] },
  { n: 9, t: "Bigger jobs", can: "You can do tune-up and front brake work, using a torque wrench.", steps: [
    { id: "9a", t: "Replace the spark plugs", go: "diy:j-plugs", diy: "j-plugs" },
    { id: "9b", t: "Replace the front brake pads", go: "diy:j-fpads", diy: "j-fpads" } ],
    note: "Have someone who has done brakes watch your first time." },
  { n: 10, t: "Your own mechanic", can: "You can find the cause, plan the fix, and know which jobs to hand over.", steps: [
    { id: "10a", t: "Track one problem from symptom to cause", go: "tab:cases" },
    { id: "10b", t: "Build a repair plan: your jobs and the shop’s", go: "tab:plan" },
    { id: "10c", t: "Know why the timing belt goes to a shop", go: "kb:a-belt" },
    { id: "10d", t: "Read Volvo’s bulletins for your car", go: "kb:a-tsb" } ],
    note: "Still leave these to a shop: the timing belt, the high-pressure fuel system, rear brake pads (they need Volvo’s software) and airbags." }
];
window.V60_SHORT = {
  oil: ["Keeps the engine’s moving parts from wearing out.", "Read the level on the dash at each fill-up. There is no dipstick.", "Change it every {oil} miles."],
  coolant: ["Carries heat away from the engine.", "With the engine cold, the level sits between MIN and MAX.", "Never open the tank hot. Top up with Volvo coolant mixed 50/50."],
  battery: ["Starts the car and runs everything while the engine is off.", "Home shows its voltage. If it reads low, get a free test at a parts store.", "Buy the AGM type. A start/stop car needs it."],
  belts: ["The timing belt keeps the inside of the engine in step.", "You can’t see it. Look for a receipt, or ask a Volvo shop.", "The limit is 10 years or 150,000 miles. With no record of a change, get a quote."],
  filters: ["One cleans the air for the engine. The other cleans the air you breathe.", "Take it out and look. Dark and clogged means replace it.", "Cabin filter: 20,000 miles or once a year. Engine filter: 40,000 miles."],
  bfluid: ["Carries the push of your foot to the brakes.", "The level sits between MIN and MAX, with the cap closed.", "Change it every 3 years or 40,000 miles. Below MIN: don’t drive."],
  washer: ["Cleans the windshield.", "Top it up when the spray gets weak.", "Use washer fluid, not water."],
  fuses: ["Each fuse protects one circuit and blows first.", "Something electrical stopped? Check its fuse.", "Replace with the same amp rating, never higher."],
  plugs: ["Light the fuel in each cylinder.", "A shaky idle or a flashing engine light can be a bad one.", "Change the plugs at 60,000 and 120,000 miles."],
  tires: ["Your grip on the road.", "38 psi in all four, measured cold, once a month.", "Replace at 6 years old or when the tread is worn."],
  tpms: ["Warns you when a tire may be low. It compares wheel speeds and can’t read pressure.", "Set all four tires to 38 psi cold.", "Then calibrate it in MY CAR. If the light comes back, the car needs a look."],
  brakes: ["Pads squeeze a disc to stop the car.", "Listen for squeal or grinding. Feel for a soft or pulsing pedal.", "Have them inspected every 10,000 miles or once a year."],
  parking: ["Holds the car when it is parked, using electric motors.", "Work it once while parked and learn the normal sound.", "A flat battery locks it. Jump-start the car first."],
  display: ["Tells you when something is wrong.", "Red: stop when it is safe. Amber: get it checked soon.", "Look up the light or message in Fix."],
  controls: ["Start the car, and shut the engine off at stops to save fuel.", "Hold the button about 2 seconds, foot off the brake, to wake the dash without the engine.", "If it won’t stop the engine at a light, that is usually normal."],
  port: ["Lets a reader talk to the car’s computer.", "It is under the dash on the driver’s side.", "Plug in the OBDLink CX, then open Link."],
  seats: ["Leather seats, plus the safety systems in the cabin.", "Look for stains and worn spots when you clean.", "Use only cleaners Volvo recommends."],
  glove: ["All the car’s papers in one place.", "Registration, insurance, inspection and receipts.", "Add a receipt after every service."],
  leaks: ["A drip tells you what is leaking by its color and place.", "Look under the car after it has been parked overnight.", "Take a photo of anything wet."],
  exhaust: ["Cleans and quiets what leaves the engine.", "Home shows whether the car is ready for an emissions test.", "Don’t go to the test with the check-engine light on."],
  susp: ["Keeps the car steady over bumps, and steers it.", "Listen for clunks. Feel for shaking or pulling.", "Use the yes-or-no guide below to narrow it down."],
  trans: ["The 8-speed automatic that sends power to the front wheels.", "Feel for rough, late or slipping shifts.", "Volvo: no fluid change in normal use. Your mechanic: drain and fill every 30,000 miles."],
  lights: ["Let you see and be seen.", "Walk around the car while someone works the switches.", "Some bulbs you can change yourself. The steps are below."],
  wipers: ["Clear the windshield.", "Streaks or chatter mean the blades are worn.", "Fit new blades once a year."],
  glass: ["Your view out, with peeling tint on the side windows.", "Look for chips and cracks when you wash the car.", "New tint has to fit Texas law. The limits are below."],
  paint: ["Protects the metal from rust.", "Look for stone chips when you wash.", "Touch up chips before they rust."],
  roof: ["Carries a bike, skis or cargo on a rack.", "People and cargo together: never over 950 lb.", "Pick a rack made for this car. Options are below."],
  safety: ["The systems that protect you, and four recalls on 2016 V60s.", "Check each recall against your VIN.", "Recall repairs are free at any Volvo dealer."]
};
