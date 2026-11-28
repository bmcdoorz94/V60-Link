/* Messages on the driver display (Kyle, 2026-11-28: "information that displays on the dash like BLIS ... Like if it shows
   my coolant low when I slow down quicker than usual"). One entry per message printed in Volvo's 2016 V60 owner's manual
   (TP20238, V60_SOURCES "om"), read from the PDF on 2026-11-28.
   m: the message as printed (a "/" is the manual's own line break); alt: the same message printed another way elsewhere
   in the manual; sys: the system; sev: the app's grouping from Volvo's wording ("stop": stop safely, stop the engine, do
   not drive, or the red warning triangle; "soon": service urgent or required, see manual, book or overdue service, or
   contact a workshop; "info": the rest); means / todo: Volvo's text on that page in plain words, nothing added; pg: the
   printed page; opt: the manual marks the system as optional (* or "optional"), so this car may not have it.
   Left out: messages whose text the manual does not print (low oil level, low oil pressure, brake fluid, doors and hood
   open, keyless drive, remote start, transmission hot, Four C), Lane Departure Warning (5- and 6-cylinder models only,
   p. 220), AWD (this car is front-wheel drive), the sensor-type tire system (this car has Tire Monitor) and the Driver
   Alert lines shown on the center screen rather than the driver display (p. 224). */
(function () {
  var GEN = "General messages", TEMP = "Engine temperature and coolant", OIL = "Engine oil", CRASH = "Crash mode", AIR = "Airbags",
    ESC = "Stability control (ESC)", PB = "Parking brake", TIRE = "Tire Monitor", SS = "Start/Stop", KEY = "Remote key", BELT = "Seat belts",
    CITY = "City Safety", ACC = "Adaptive Cruise Control (ACC)", DA = "Distance Alert", CW = "Collision Warning", DAC = "Driver Alert Control (DAC)",
    LKA = "Lane Keeping Aid (LKA)", PARK = "Park assist", BLIS = "BLIS and Cross Traffic Alert (CTA)", AHB = "Active high beams (AHB)", ABL = "Active Bending Lights (ABL)";
  var NONE = "The manual gives no action for this message.";
  var TECH = "a trained and qualified Volvo service technician";
  window.V60_DASHMSG = [
    /* p. 75: engine temperature, shown with a red warning triangle */
    { id: "hot-reduce", m: "High engine temp Reduce speed", sys: TEMP, sev: "stop", pg: 75, means: "The engine is overheating. Volvo shows this with a red warning triangle, and the words depend on how hot it is. Causes Volvo lists: low oil or coolant, towing or hard driving in heat and at altitude, or a mechanical fault.", todo: "Reduce speed. With the red warning triangle lit, Volvo's general action is to stop in a safe place and not drive further, then do what the message says. Let the engine cool before you check the oil and coolant." },
    { id: "hot-stop", m: "High engine temp Stop engine", sys: TEMP, sev: "stop", pg: 75, means: "The engine is overheating badly. Shown with the red warning triangle.", todo: "Stop the engine. Let it cool before you check the oil and coolant levels." },
    { id: "coolant-low", m: "Coolant level low, Stop safely", sys: TEMP, sev: "stop", pg: 75, means: "The coolant level is low. Volvo lists it with the overheating messages.", todo: "Stop safely and switch off the engine (p. 114: serious risk of damage). Let the engine cool before checking the coolant, and never open the expansion tank cap while the engine is warm. Keep the level between MIN and MAX, and top up only with Volvo Genuine Coolant/Antifreeze, a 50/50 mix of water and antifreeze (p. 338)." },

    /* p. 114: the general messages; each also carries the name of the system it is about (footnote A) */
    { id: "stop-engine", m: "Stop engine", sys: GEN, sev: "stop", pg: 114, means: "Serious risk of damage. The message also names the system it is about.", todo: "Stop and switch off the engine as soon as possible. Contact an authorized Volvo workshop." },
    { id: "stop-safely", m: "Stop safely", sys: GEN, sev: "stop", pg: 114, means: "Serious risk of damage. The message also names the system it is about.", todo: "Stop and switch off the engine. Contact an authorized Volvo workshop." },
    { id: "service-urgent", m: "Service urgent", sys: GEN, sev: "soon", pg: 114, means: "A system needs a workshop now. The message also names the system.", todo: "Have the car checked by an authorized Volvo workshop immediately." },
    { id: "service-required", m: "Service required", sys: GEN, sev: "soon", pg: 114, means: "A system needs a workshop. The message also names the system.", todo: "Have the car checked by an authorized Volvo workshop as soon as possible." },
    { id: "see-manual", m: "See manual", sys: GEN, sev: "soon", pg: 114, means: "The message also names the system it is about.", todo: "Read the owner's manual for that system." },
    { id: "book-time", m: "Book time for maintenance", sys: GEN, sev: "soon", pg: 114, means: "Service is coming due.", todo: "Book service at an authorized Volvo retailer." },
    { id: "time-regular", m: "Time for regular maintenance", sys: GEN, sev: "soon", pg: 114, means: "Regular service is due. The timing comes from the miles driven, the months since the last service and the engine's running time.", todo: "Have the regular service done at an authorized Volvo workshop." },
    { id: "maint-overdue", m: "Maintenance overdue", sys: GEN, sev: "soon", pg: 114, means: "The service interval has been passed. Volvo says the warranty does not cover damaged parts when the service intervals are not followed.", todo: "Contact an authorized Volvo workshop for service." },
    { id: "temp-off", m: "Temporarily OFF", sys: GEN, sev: "info", pg: 114, means: "A function has been switched off for now. The message also names the function.", todo: "Nothing to do: Volvo says it resets by itself while driving or after the next start." },
    { id: "low-battery", m: "Low battery Power save mode", sys: GEN, sev: "info", pg: 114, means: "The audio system has been switched off to save current.", todo: "Charge the battery." },

    /* p. 337: the electronic oil level sensor (4-cylinder engines) */
    { id: "oil-service", m: "Oil service required", sys: OIL, sev: "soon", pg: 337, means: "The oil level may be too high. (Four-cylinder engines have an electronic oil level sensor instead of a dipstick.)", todo: "Take the car to an authorized Volvo workshop as soon as possible." },
    { id: "oil-novalues", m: "No values available", sys: OIL, sev: "info", pg: 337, means: "The electronic oil check cannot read the level right now, for example because the engine was switched off too recently or the car is on a slope. Volvo says this is not a fault in the sensor.", todo: "Check again on level ground after the engine has been off for 5 minutes, or after about 20 miles (30 km) of driving." },

    /* pp. 44-45: crash mode */
    { id: "safety-mode", m: "Safety mode See manual", sys: CRASH, sev: "stop", pg: 44, means: "The car has been in a collision and an airbag or a seat belt tensioner went off. Some systems are reduced as a precaution; the collision may have damaged the fuel lines, safety sensors or brakes.", todo: "Do not repair it or reset the electrical system yourself. If you smell fuel or see a leak, do not start the car and leave it. If the damage is minor and nothing leaks, Volvo gives a restart procedure (p. 45); if this message is still shown after it, the car must not be driven and must be towed." },
    { id: "normal-mode", m: "Normal mode", sys: CRASH, sev: "stop", pg: 45, means: "Shown after a restart attempt in crash mode.", todo: "The car may be moved carefully, only as far as needed (for example out of traffic). Volvo says it should not be driven or towed by another car: have it carried on a flatbed to " + TECH + "." },

    /* p. 37: the passenger seat's weight sensor */
    { id: "pass-airbag", m: "Pass. Airbag OFF Service urgent", sys: AIR, sev: "soon", pg: 37, means: "The passenger seat's weight sensor (OWS) has a fault. The OWS light and the SRS warning light stay on, and the passenger's front airbag will not go off in a collision.", todo: "Have the SRS system and the weight sensor inspected by " + TECH + " as soon as possible. Do not open or repair any part of it yourself." },

    /* p. 174: stability control */
    { id: "esc-off", m: "ESC Temporarily OFF", sys: ESC, sev: "info", pg: 174, means: "Stability control is reduced for now because the brake discs are hot.", todo: "Nothing to do: it comes back by itself when the brakes have cooled." },
    { id: "esc-service", m: "ESC Service required", sys: ESC, sev: "soon", pg: 174, means: "Stability control is not working properly.", todo: "Stop in a safe place, switch the engine off and restart it. If the message is still there, drive to an authorized Volvo workshop to have the system inspected." },

    /* p. 280: the electric parking brake */
    { id: "pb-release", m: "Park brake not fully released", sys: PB, sev: "soon", pg: 280, means: "A fault stops the parking brake from releasing. Driving off with this showing sounds a warning.", todo: "Apply and release the parking brake several times. If it keeps happening, contact an authorized Volvo workshop. If you must park before it is fixed, put the selector in P and turn the wheels away from the curb facing uphill, or toward the curb facing downhill." },
    { id: "pb-apply", m: "Parking brake not applied", sys: PB, sev: "soon", pg: 280, means: "A fault stops the parking brake from being applied. Driving off with this showing sounds a warning.", todo: "Apply and release the parking brake several times. If it keeps happening, contact an authorized Volvo workshop. If you must park before it is fixed, put the selector in P and turn the wheels away from the curb facing uphill, or toward the curb facing downhill." },
    { id: "pb-service", m: "Parking brake Service required", sys: PB, sev: "soon", pg: 280, means: "A fault has occurred in the parking brake.", todo: "Try applying and releasing it. Contact a Volvo workshop if the fault stays." },

    /* pp. 313-315: Tire Monitor (no sensors in the wheels; it compares wheel speeds) */
    { id: "tire-low", m: "Tire pressure low/Check, adjust and calibrate", alt: "Tire pressure low Check tires", sys: TIRE, sev: "soon", pg: 315, means: "Tire Monitor has found one or more tires low, and the tire pressure light is on. It works by comparing the wheels' speeds through the ABS sensors. Page 313 prints this message as \"Tire pressure low Check tires\".", todo: "Check all four tires with a gauge, inflate them to the pressure on the label in the driver's door opening, then recalibrate Tire Monitor (p. 314). Volvo's tire pages say to check the tires as soon as possible when the light comes on (p. 312)." },
    { id: "tire-service", m: "Tire pressure system/Service required", alt: "Tire press. syst Service required", sys: TIRE, sev: "soon", pg: 315, means: "Tire Monitor is not working correctly. The light flashes for about a minute, then stays on, and the wheels show gray in the Tire monitoring menu. Pages 313 and 315 also print it as \"Tire press. syst Service required\".", todo: "Have it checked by " + TECH + "." },
    { id: "tire-unavail", m: "Tire pressure system/Currently unavailable", alt: "Tire press. syst currently unavailable", sys: TIRE, sev: "info", pg: 315, means: "Tire Monitor is unavailable for now; the wheels show gray in the Tire monitoring menu.", todo: "Volvo says it should work again shortly. It may need several minutes of driving at 20 mph (30 km/h) or more." },

    /* p. 269: Start/Stop */
    { id: "ss-service", m: "Auto Start/Stop Service required", sys: SS, sev: "soon", pg: 269, means: "Start/Stop is not working properly.", todo: "Contact a Volvo retailer or " + TECH + "." },
    { id: "ss-running", m: "Autostart Engine running", sys: SS, sev: "info", pg: 269, means: "Shown with a chime when the driver's door is opened while the engine is auto-stopped.", todo: NONE },
    { id: "ss-press", m: "Press Start button", sys: SS, sev: "info", pg: 269, means: "The engine will not auto-start.", todo: "Start the engine normally with the START/STOP ENGINE button. One row of Volvo's table says to move the gear selector to N or P first. If the message does not go away, contact a Volvo retailer or technician." },
    { id: "ss-pn", m: "Select P or N to start", sys: SS, sev: "info", pg: 269, means: "Start/Stop has been switched off.", todo: "Move the gear selector to N or P, then start the engine with the START/STOP ENGINE button. If the message does not go away, contact a Volvo retailer or technician." },

    /* p. 155 and p. 30 */
    { id: "key-battery", m: "Low battery in remote control. Please change batteries.", sys: KEY, sev: "info", pg: 155, means: "The remote key's battery is low. The information symbol comes on.", todo: "Replace the battery in the remote key." },
    { id: "rear-belt", m: "Unbelted in rear seat", sys: BELT, sev: "info", pg: 30, means: "Shown when one of the rear doors has been opened: the rear seat belt reminder.", todo: NONE },

    /* p. 205: City Safety */
    { id: "cs-braking", m: "Auto braking by City Safety", sys: CITY, sev: "info", pg: 205, means: "City Safety is braking, or has braked, by itself.", todo: NONE },
    { id: "cs-blocked", m: "Windscreen Sensors blocked", sys: CITY, sev: "info", pg: 205, means: "City Safety's laser sensor at the windshield is blocked for now.", todo: "Remove what blocks it, or clean the windshield in front of the sensor." },
    { id: "cs-service", m: "City Safety Service required", sys: CITY, sev: "soon", pg: 205, means: "City Safety is not working.", todo: "If the message stays, have the system checked by " + TECH + "." },

    /* pp. 193-195: Adaptive Cruise Control, an option */
    { id: "acc-esc", m: "Set ESC to Normal to enable Cruise", sys: ACC, opt: true, sev: "info", pg: 193, means: "ACC cannot be switched on until the stability system is in its normal mode.", todo: "Set the stability system back to its normal mode (p. 171)." },
    { id: "acc-cancel", m: "Cruise control Cancelled", sys: ACC, opt: true, sev: "info", pg: 193, means: "ACC has switched itself off.", todo: "You control speed and distance to the car ahead yourself." },
    { id: "acc-unavail", m: "Cruise control Unavailable", sys: ACC, opt: true, sev: "info", pg: 193, means: "ACC cannot be switched on, for example because the brakes are hot or the radar sensor is blocked by heavy rain or snow.", todo: NONE },
    { id: "acc-radar", m: "Radar blocked See manual", sys: ACC, opt: true, sev: "soon", pg: 193, means: "ACC is off for now: the radar in the grille is blocked and cannot see other vehicles. Distance Alert and Collision Warning are off too (p. 195).", todo: "Clean the radar surface or remove what covers it. Heavy rain, snow or spray from the road can block it with nothing to do. If the radar is clean, wait: it can take several minutes to clear (p. 195). You can switch to standard cruise control meanwhile (p. 180)." },
    { id: "acc-service", m: "Cruise control Service required", sys: ACC, opt: true, sev: "soon", pg: 194, means: "ACC is not working.", todo: "Contact " + TECH + "." },
    { id: "acc-brake", m: "Press Brake To hold", sys: ACC, opt: true, sev: "stop", pg: 194, means: "The car is stopped under ACC, and a parking brake problem means it may start to roll. A signal sounds until you brake or press the accelerator.", todo: "Press the brake pedal." },
    { id: "acc-30", m: "Below 30 km/h Only following", sys: ACC, opt: true, sev: "info", pg: 194, means: "You tried to switch on ACC below about 18 mph (30 km/h) with no vehicle ahead within about 100 ft (30 m).", todo: NONE },

    /* p. 199: Distance Alert, part of ACC */
    { id: "da-radar", m: "Radar blocked See manual", sys: DA, opt: true, sev: "soon", pg: 199, means: "Distance Alert is off for now: the radar is blocked and cannot see other vehicles.", todo: "The manual points to the radar's limitations (p. 191) and the troubleshooting table (p. 195): clean the radar surface, or wait if rain or snow is the cause." },
    { id: "da-service", m: "Collision warn. Service required", sys: DA, opt: true, sev: "soon", pg: 199, means: "Distance Alert or Collision Warning is not working properly.", todo: "Contact " + TECH + "." },

    /* p. 218: Collision Warning (Pedestrian and Cyclist Detection with Full Auto Brake), an option */
    { id: "cw-off", m: "Collis'n warning OFF", sys: CW, opt: true, sev: "info", pg: 218, means: "Collision Warning is switched off. Shown when the engine starts, for about 5 seconds.", todo: NONE },
    { id: "cw-unavail", m: "Collision Warning Unavailable", sys: CW, opt: true, sev: "info", pg: 218, means: "Collision Warning cannot be switched on right now. Shown when you try to switch it on; it goes after about 5 seconds.", todo: NONE },
    { id: "cw-braked", m: "Auto braking was activated", sys: CW, opt: true, sev: "info", pg: 218, means: "Auto braking has been active.", todo: NONE },
    { id: "cw-blocked", m: "Windscreen Sensors blocked", sys: CW, opt: true, sev: "info", pg: 218, means: "The camera is not working for now: snow, ice or dirt on the windshield blocks it.", todo: "Clean the windshield in front of the camera." },
    { id: "cw-radar", m: "Radar blocked See manual", sys: CW, opt: true, sev: "soon", pg: 218, means: "Collision Warning is not working for now: the radar sensor is blocked, for example by heavy rain or snow in front of it.", todo: "The manual points to the radar's limitations (p. 191) and the troubleshooting table (p. 195): clean the radar surface, or wait if rain or snow is the cause." },
    { id: "cw-service", m: "Collision warn. Service required", sys: CW, opt: true, sev: "soon", pg: 218, means: "Collision Warning is partly or completely not working.", todo: "If the message stays, contact " + TECH + "." },

    /* pp. 222-223: Driver Alert Control (the Driver Alert System's other half, LKA, is called optional on p. 230) */
    { id: "dac-break", m: "Driver Alert Time for a break", sys: DAC, opt: true, sev: "stop", pg: 223, means: "The car has been driven erratically, as when the driver is tired or distracted. A sound goes with it, and it repeats if the driving stays the same.", todo: "Take it seriously: stop as soon as possible in a safe place and rest (p. 222)." },
    { id: "dac-blocked", m: "Windscreen Sensors blocked", sys: DAC, opt: true, sev: "info", pg: 223, means: "The camera is not working for now: snow, ice or dirt on the windshield blocks it.", todo: "Clean the windshield in front of the camera." },
    { id: "dac-service", m: "Driver Alert Sys Service required", sys: DAC, opt: true, sev: "soon", pg: 223, means: "The system is not working.", todo: "If the message stays, contact " + TECH + "." },

    /* p. 234: Lane Keeping Aid (4-cylinder models; LDW is for 5- and 6-cylinder models, p. 220) */
    { id: "lka-speed", m: "Lane Keeping Aid Unavailable at this speed", sys: LKA, opt: true, sev: "info", pg: 234, means: "Lane Keeping Aid is on standby because the car is below 40 mph (65 km/h).", todo: NONE },
    { id: "lka-marks", m: "Lane Keeping Aid Unavailable for current markings", sys: LKA, opt: true, sev: "info", pg: 234, means: "The road has no clear lane lines, or the camera is not working properly.", todo: NONE },
    { id: "lka-avail", m: "Lane Keeping Aid Available", sys: LKA, opt: true, sev: "info", pg: 234, means: "Lane Keeping Aid is watching the lane lines.", todo: NONE },
    { id: "lka-blocked", m: "Windscreen sensors blocked See manual", sys: LKA, opt: true, sev: "soon", pg: 234, means: "The camera is not working for now: snow, ice or dirt on the windshield blocks it.", todo: "Clean the windshield in front of the camera." },
    { id: "lka-service", m: "Lane Keeping Aid Service required", sys: LKA, opt: true, sev: "soon", pg: 234, means: "The system is not working.", todo: "If the message stays, contact " + TECH + "." },
    { id: "lka-interrupt", m: "Lane Keeping Aid Interrupted", sys: LKA, opt: true, sev: "info", pg: 234, means: "Lane Keeping Aid has gone on standby. The lines in its symbol show when it is working again.", todo: NONE },

    /* p. 243: park assist */
    { id: "park-service", m: "Park assist syst Service required", sys: PARK, opt: true, sev: "soon", pg: 243, means: "Park assist is not working properly and has switched itself off. The information symbol comes on.", todo: "Consult " + TECH + "." },

    /* p. 253: BLIS and Cross Traffic Alert, an option */
    { id: "blis-cta-off", m: "CTA OFF", sys: BLIS, opt: true, sev: "info", pg: 253, means: "Cross Traffic Alert has been switched off by hand. BLIS is still on.", todo: NONE },
    { id: "blis-trailer", m: "BLIS and CTA OFF Trailer attached", sys: BLIS, opt: true, sev: "info", pg: 253, means: "BLIS and Cross Traffic Alert are off for now because a trailer's wiring is connected to the car.", todo: NONE },
    { id: "blis-service", m: "BLIS and CTA Service required", sys: BLIS, opt: true, sev: "soon", pg: 253, means: "BLIS and Cross Traffic Alert are not working normally.", todo: "If the message keeps coming back, have them inspected by " + TECH + "." },

    /* pp. 90-92: lights, options */
    { id: "ahb-unavail", m: "Active high beam Temporary unavailable Switch manually", sys: AHB, opt: true, sev: "info", pg: 91, means: "Automatic high beams are not working for now, for example in heavy fog or rain.", todo: "Switch between high and low beams yourself. The message goes when the automatic high beams work again." },
    { id: "ahb-blocked", m: "Windscreen Sensors blocked", sys: AHB, opt: true, sev: "info", pg: 91, means: "The windshield camera is blocked, so the automatic high beams cannot work.", todo: "Switch between high and low beams yourself. The message goes when the sensors are clear again." },
    { id: "abl-service", m: "Headlamp failure Service required", sys: ABL, opt: true, sev: "soon", pg: 92, means: "Active Bending Lights (headlights that turn with the steering) are not working properly.", todo: "Have them inspected or repaired by " + TECH + "." }
  ];
})();
