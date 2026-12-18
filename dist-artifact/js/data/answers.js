/* Answers (Kyle, 2026-11-28): "a free form section that becomes curated to the question ... almost in a sandbox mode with
   all the most relevant correct information". One page per question, the same sections every time, and switches that
   reshape the page (no hose / hose, satin / gloss, which fluid) without asking again. These four are the questions Kyle has
   already asked; new ones are written by Claude on his PC (bridge/data/notes/answers.json, carried in summary.json) in the
   same format, documented in docs/ANSWERS.md.
   2026-11-29 (Kyle: "verify it's the correct information ... simplify it more"): every line re-checked against the 2016
   owner's manual (printed page numbers), Volvo's 2016 schedule (rows pp. 15-18, footnotes p. 19), Volvo bulletins and the
   cited reviews; shorter sentences, one product per job, nothing claimed that a source doesn't say.

   An answer: { id, q (the question as asked), t (title), topic, parts: [manual item ids], date, by: "app"|"claude",
     status: "ready"|"quick"|"questions"|"building"|"waiting", short (the short answer),
     sw: [{ id, t, opts: [[value, label]], def }],            switches; an item or section with when: {switchId: value} shows only then
     ask: [{ id, q, opts: [[value, label]] }],                 questions before researching (status "questions")
     sec: [{ k: kind, t: title, when, items: [...] }],         k: car | tell | how | ways | buy | avoid | yours | more
     src: [[title, url]], follow: [{ q, a, at }] }
   Items (text only, never HTML): { p }, { ul: [] }, { ol: [] }, { note } (a caution), { from } (a source line),
     { table: { head: [], rows: [[]], pick } }, { go: [label, jump] }, { buy: { name, price, why, from, links: [[store, url]], caveat } },
     each optionally with when. Jumps: tab:, item:, view:, diy:, msg:, om:, shop:, kb:, tree:, case:. Prices only with the store and date seen. */
(function () {
  var OM = "Volvo 2016 V60 owner's manual";
  var MS = "Volvo 2016 maintenance schedule";
  var OMURL = "https://ldgsvccassets.blob.core.windows.net/pdfs/610e4b1a5665ac4d99bd89bd1971f063df1c7284/V60_OwnersManual_MY16_en-US_TP20238.pdf";
  var MSURL = "https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/bltd8992f59bb25d587/684189d0f08427b79f2c3893/2016-Volvo-Maintenance-Schedule-v1.pdf?branch=prod_alias";
  window.V60_ANSWERS_BUILTIN = [
    { id: "a-fluids", q: "Fluids: how do I know what is enough, what kind, and if it's needed?", t: "Fluids: what kind, how much, when", topic: "fluids", parts: ["oil", "coolant", "bfluid", "washer", "trans"], date: "2026-11-29", by: "app", status: "ready",
      short: "Check the engine oil each time you fill up: it shows on the dash screen (there is no dipstick). Once a month, with the engine cold, look at coolant, brake fluid and washer fluid. Pick a fluid below.",
      sw: [{ id: "f", t: "Which fluid", opts: [["oil", "Engine oil"], ["coolant", "Coolant"], ["brake", "Brake fluid"], ["washer", "Washer fluid"], ["trans", "Transmission"]], def: "coolant" }],
      sec: [
        { k: "car", t: "What your car takes", items: [
          { when: { f: "oil" }, table: { head: ["", "Volvo says"], rows: [["Type", "Full synthetic 5W-30 that says ACEA A5/B5 on the bottle"], ["Amount", "About 6.2 US qt (5.9 L) at a change, with the filter"], ["Change", "Every 10,000 mi. Your own target is shorter: see Oil change on Home"], ["Extras", "No oil additives"]] } },
          { when: { f: "oil" }, from: OM + " pp. 335, 383–384; " + MS + " p. 15" },
          { when: { f: "coolant" }, table: { head: ["", "Volvo says"], rows: [["Type", "Volvo Genuine Coolant/Antifreeze, 50/50 with water. Don't mix types. Never plain water"], ["Amount", "About 8.7 US qt (8.3 L) in the whole system"], ["Change", "Normally never. Top up only"], ["Where", "The see-through tank on the passenger side of the engine bay"]] } },
          { when: { f: "coolant" }, from: OM + " pp. 337–338, 385" },
          { when: { f: "brake" }, table: { head: ["", "Volvo says"], rows: [["Type", "DOT 4. Never mix with another type"], ["Amount", "About 0.63 US qt (0.6 L)"], ["Change", "Every 3 years or 40,000 mi; every year in humid climates or mountains. Done by a technician"], ["Where", "Under the round cover at the back of the engine bay"]] } },
          { when: { f: "brake" }, from: OM + " pp. 338–339, 385; " + MS + " p. 18 (footnote I, p. 19)" },
          { when: { f: "washer" }, table: { head: ["", "Volvo says"], rows: [["Type", "Volvo washer fluid or one with pH 6–8; one with antifreeze in cold weather"], ["Where", "Driver's side of the engine bay. It also feeds the headlight washers"], ["Change", "Top up when low"]] } },
          { when: { f: "washer" }, from: OM + " p. 350" },
          { when: { f: "trans" }, table: { head: ["", "Volvo says"], rows: [["Type", "Transmission fluid AW1"], ["Amount", "About 7 US qt (6.6 L)"], ["Change", "Not needed in normal driving. Every 50,000 mi if you tow, or if a message asks"], ["Check", "Only if you see a leak"]] } },
          { when: { f: "trans" }, from: OM + " p. 385; " + MS + " p. 17 (footnote F, p. 19)" }
        ] },
        { k: "tell", t: "How to tell if it's low", items: [
          { when: { f: "oil" }, ul: ["Ignition on. Turn the thumb wheel on the left stalk to Oil level.", "It reads after about 20 miles of driving, or after 5 minutes parked level with the engine off. 'No values available' just means wait.", "Low: the dash tells you, and shows how much to add.", "'Oil service required' can mean too much oil. Volvo says see a workshop."] },
          { when: { f: "coolant" }, ul: ["Engine cold: the level sits between MIN and MAX on the tank.", "The dash shows 'Coolant level low'."] },
          { when: { f: "brake" }, ul: ["Look without opening the cap: the level sits between MIN and MAX.", "Below MIN, or a brake message on the dash: Volvo says don't drive. Have it towed."] },
          { when: { f: "washer" }, ul: ["Look at the tank on the driver's side and top up when it's low."] },
          { when: { f: "trans" }, ul: ["A transmission message on the dash, or a leak.", "There is no owner check for this one."] }
        ] },
        { k: "how", t: "Do it", items: [
          { when: { f: "oil" }, go: ["Step by step: Check the oil level", "diy:j-oilcheck"] },
          { when: { f: "coolant" }, go: ["Step by step: Check coolant, brake and washer fluid", "diy:j-fluids"] },
          { when: { f: "brake" }, go: ["Step by step: Check coolant, brake and washer fluid", "diy:j-fluids"] },
          { when: { f: "washer" }, go: ["Step by step: Check coolant, brake and washer fluid", "diy:j-fluids"] },
          { when: { f: "trans" }, go: ["The Transmission part page", "item:trans"] },
          { when: { f: "coolant" }, note: "Never open the coolant cap with the engine warm (Volvo, p. 338)." },
          { when: { f: "oil" }, note: "Never fill above MAX: it can make the engine use more oil (Volvo, p. 335)." }
        ] },
        { k: "buy", t: "What to buy", items: [
          { when: { f: "oil" }, p: "A quart of full-synthetic 5W-30 with ACEA A5/B5 on the label, for topping up. Use the same oil that's in the engine. Price not checked." },
          { when: { f: "coolant" }, p: "Volvo Genuine Coolant/Antifreeze from a Volvo dealer's parts counter. It's the only coolant the manual names. Price not checked." },
          { when: { f: "brake" }, p: "Nothing, usually. If it's low, have a technician find out why." },
          { when: { f: "washer" }, p: "Any washer fluid with pH 6–8, with antifreeze in winter. Price not checked." },
          { when: { f: "trans" }, p: "Nothing in normal driving." }
        ] },
        { k: "yours", t: "Your car", items: [
          { when: { f: "coolant" }, p: "You've seen 'Coolant level low' when you brake harder. The app's reading, not Volvo's: the level may be close to the sensor, and the coolant moves when the car slows. If the level keeps dropping between checks, look for a leak." },
          { when: { f: "coolant" }, go: ["The coolant messages", "msg:coolant-low"] },
          { when: { f: "oil" }, p: "Drive-E engines built from late 2013 to January 2016 can use oil (Volvo bulletin TJ31216). Logging the level now and then shows whether yours does." },
          { when: { f: "oil" }, go: ["Oil watch in Maintenance", "tab:maint"] },
          { when: { f: "trans" }, p: "Your mechanic suggests a drain and fill every 30,000 mi. That's more often than Volvo asks; it does no harm, it just costs more." },
          { p: "The car came with no service records, so no fluid change is on record yet." }
        ] }
      ],
      src: [["Volvo 2016 V60 US Owner's Manual (TP20238)", OMURL + "#page=337"], ["Volvo 2016 Maintenance Schedule (US/Canada)", MSURL], ["Volvo TJ31216: oil consumption, Drive-E engines", "https://static.nhtsa.gov/odi/tsbs/2019/MC-10169029-9999.pdf"]] },

    { id: "a-clean", q: "What should I get to clean brake dust off my wheels, the wheels in general, the tires (darken them), the body, and the interior fabric, dash and plastic? With reviews and where to buy.", t: "Clean the car: wheels, tires, body, inside", topic: "cleaning", parts: ["tires", "paint", "seats", "glass"], date: "2026-11-29", by: "app", status: "ready",
      short: "No hose: wash the body at home with a rinseless wash, a bucket and towels, and do the wheels at a self-serve car wash bay. Eight products cover everything, about $90 plus a leather kit ($31–56). Work in the shade.",
      sw: [{ id: "w", t: "Where you wash", opts: [["nohose", "No hose"], ["hose", "Hose at home"], ["bay", "Self-serve bay"]], def: "nohose" }, { id: "tire", t: "Tire look", opts: [["satin", "Satin"], ["gloss", "Glossy"]], def: "satin" }],
      sec: [
        { k: "buy", t: "Your shopping list", items: [
          { table: { head: ["Job", "Get", "Price"], rows: [["Body, no hose", "Optimum No Rinse", "$19.29"], ["Wheels", "Meguiar's Ultimate All Wheel Cleaner", "$9.85"], ["Wheel brush", "Wheel woolies", "$11.88"], ["Tires (satin)", "Chemical Guys Natural Shine", "$12.99"], ["Paint", "Meguiar's Ultimate Quik Wax", "$8.70"], ["Glass", "Invisible Glass", "$4.48"], ["Carpet, cargo fabric", "Meguiar's Carpet & Upholstery Cleaner", "$6.57"], ["Dash, door plastic", "303 Aerospace Protectant", "$16.72"], ["Leather", "Volvo's kit or Chemical Guys' kit", "$56.11 / $30.99"]] } },
          { p: "Also: a 5-gallon bucket, about 12 soft microfiber towels and a spray bottle (not priced)." },
          { from: "Prices seen on the store pages on 28 Nov 2026 (Walmart unless noted below); they change." }
        ] },
        { k: "how", t: "Your steps", items: [
          { when: { w: "nohose" }, ol: ["Shade, cool car. Mix about 1 oz of No Rinse in 2 gallons of water in the bucket. Drop in the towels.", "Spray a panel with the same mix to soften the dirt.", "Wring out a towel. Wipe lightly in one direction. Turn to a clean side each pass.", "Don't put a used towel back in the bucket. Take a fresh one.", "Dry the panel right away with a dry towel. Do the lowest, dirtiest parts last.", "Wheels: at a self-serve bay. Spray the wheel cleaner, brush, rinse with the wand.", "Very muddy car: rinse it at the bay first."] },
          { when: { w: "hose" }, ol: ["Shade. Rinse to soften the dirt.", "Wheels first: cleaner on, brush, rinse well.", "Wash from the top down with a mitt and lots of suds.", "Rinse, then dry with a clean towel.", "Drive off and brake gently a few times, parking brake too, to dry the brakes."] },
          { when: { w: "bay" }, ol: ["Wheels: spray the wheel cleaner, brush, rinse with the wand before it dries.", "Rinse the car with the wand, at least 13 in from the paint.", "Wash with your own mitt and bucket, not the bay's foam brush (it holds grit from other cars).", "Rinse, then dry with towels before water spots form."] },
          { p: "Tires: a little dressing on a pad, wiped on, then wipe off the extra." },
          { p: "Wax: thin coat, then buff it all off, or it streaks. Not in direct sun." },
          { p: "Inside: spray the cloth, never the buttons or screens. Carpet: foam, brush, blot. Leather: 2–4 times a year." },
          { go: ["Step by step: Wash the car", "diy:j-wash"] },
          { go: ["Step by step: Clean the wheels and tires", "diy:j-wheels"] },
          { go: ["Step by step: Clean the interior", "diy:j-interior"] }
        ] },
        { k: "car", t: "Volvo's rules", items: [
          { ul: ["Not in direct sun. Don't wax a panel hotter than 113 °F.", "A pressure washer no closer than 13 in, and never at the locks.", "No harsh wheel cleaner on chrome wheels.", "No solvents or wax on the black plastic, rubber or chrome trim.", "No long-life paint coatings.", "Inside: cleaner on the cloth, never sprayed on buttons. Screens: a soft cloth only.", "Volvo says to use products it recommends. Only the Volvo leather kit here is Volvo's own."] },
          { from: OM + " pp. 329, 367–371" }
        ] },
        { k: "more", t: "Why these products", items: [
          { when: { w: "nohose" }, buy: { name: "Optimum No Rinse Wash & Shine, 32 oz", price: "Walmart $19.29 (28 Nov 2026)", why: "The best-known rinseless wash. 1 oz in 2 gallons for a rinseless wash (the maker's directions). Rated in the second group of 17 in a 2023 forum comparison.", links: [["Walmart", "https://www.walmart.com/ip/OPTIMUM-No-Rinse-Wash-Shine-V6-Blue-ONR-32oz/17618314451"]] } },
          { buy: { name: "Meguiar's Ultimate All Wheel Cleaner, 24 oz", price: "Walmart $9.85 (28 Nov 2026)", why: "Acid-free and pH-balanced, so it's safe on your wheels. 4.6/5 in Automoblog's hands-on test. Needs a rinse.", links: [["Walmart", "https://www.walmart.com/ip/Meguiar-s-Ultimate-All-Wheel-Cleaner-G180124-24-oz-Spray/408141552"]] } },
          { buy: { name: "Wheel woolies, 2-pack", price: "Walmart $11.88 (28 Nov 2026)", why: "Soft brushes for behind the spokes and inside the wheel (Adam's wheel guide).", links: [["Walmart", "https://www.walmart.com/ip/Auto-Drive-Soft-Wheel-Cleaning-Woolies-Brush-Rim-Cleaning-2-Pack/5039706095"]] } },
          { when: { tire: "satin" }, buy: { name: "Chemical Guys Natural Shine, 16 oz", price: "Chemical Guys and AutoZone $12.99 (28 Nov 2026)", why: "The maker calls it low-sheen and dry to the touch: a satin, like-new look. AutoZone reviewers 4.7/5.", links: [["Chemical Guys", "https://www.chemicalguys.com/products/natural-shine-new-look-shine-plastic-rubber-vinyl-dressing"], ["AutoZone", "https://www.autozone.com/p/chemical-guys-detail-dressing-tvd20116/1205128"]], caveat: "BFGoodrich advises a little dressing and nothing solvent-based. The maker doesn't say what it's based on." } },
          { when: { tire: "gloss" }, p: "Glossy tires: BFGoodrich says use a product made for tires, sparingly, and nothing solvent-based. A glossy pick hasn't been checked yet: ask with Research this." },
          { buy: { name: "Meguiar's Ultimate Quik Wax, 24 oz", price: "Walmart $8.70 · Target $9.99 (28 Nov 2026)", why: "A plain spray wax, not a long-life coating. The Drive lists it as an honorable mention; buff it fully or it streaks. Keep it off the black trim.", links: [["Walmart", "https://www.walmart.com/ip/Meguiar-s-Ultimate-Quik-Wax-G200924-24oz/382422282"], ["Target", "https://www.target.com/p/meguiars-24oz-ultimate-quick-car-wax/-/A-13794560"]] } },
          { buy: { name: "Invisible Glass, 22 oz", price: "Walmart $4.48 · Target $4.49 (28 Nov 2026)", why: "Ammonia-free and tint-safe; AutoGuide's editor's pick.", links: [["Walmart", "https://www.walmart.com/ip/Invisible-Glass-92164-Premium-Glass-Cleaner-Spray-Automotive-and-Home-Window-Cleaner-Ammonia-Free-Tint-Safe-22-fl-oz-Pack-of-1/16879959"], ["Target", "https://www.target.com/p/stoner-invisible-glass-premium-glass-cleaner-22-oz/-/A-13793586"]], caveat: "Your side windows have peeling tint: spray the towel, not the glass, and stay off the peeling edges." } },
          { buy: { name: "Meguiar's Carpet & Upholstery Cleaner, 19 oz", price: "Walmart $6.57 (28 Nov 2026)", why: "A foam for carpet, mats and the cargo-area fabric: spray, brush, blot. Walmart reviewers 4.3/5.", links: [["Walmart", "https://www.walmart.com/ip/Meguiar-s-Carpet-Upholstery-Cleaner-G191419-19-Oz-Foam-Spray/104343541"]] } },
          { buy: { name: "303 Aerospace Protectant, 16 oz", price: "Walmart $16.72 (28 Nov 2026)", why: "Dries matte, not greasy, with UV protection, for the dash and door plastic. No independent test found.", links: [["Walmart", "https://www.walmart.com/ip/Aerospace-Protectant-Automotive-Cleaners-16-oz/45626471"]], caveat: "On a cloth. Keep it off the instrument cluster, screens, headlights, steering wheel and pedals (303's own directions)." } },
          { buy: { name: "Leather: Volvo's kit, or Chemical Guys' kit", price: "FCP Euro $56.11 (Volvo 32447169) · Chemical Guys $30.99 (28 Nov 2026)", why: "The manual names Volvo kit 951 0251, which is no longer sold under that number. Ask a Volvo parts counter which kit replaces it for a 2016 V60. Chemical Guys' kit: The Drive's best creme formula.", links: [["FCP Euro", "https://www.fcpeuro.com/Volvo-parts/V60/Car-Care-and-Detailing/"], ["Chemical Guys", "https://www.chemicalguys.com/products/leather-cleaner-conditioner-complete-leather-care-kit"]] } },
          { p: "Headliner and door cloth: almost no liquid. Cleaner on a microfiber, blot, don't rub; too much liquid makes the headliner sag (Jalopnik)." },
          { p: "Screens and the instrument cluster: a soft dry cloth (Volvo p. 329). No wet wipes or ammonia (Jalopnik)." }
        ] }
      ],
      src: [["Volvo 2016 V60 US Owner's Manual (TP20238)", OMURL + "#page=369"], ["BFGoodrich: tire care products", "https://www.bfgoodrich.ca/en/auto/learn/maintenance/tire-care-products"], ["Automoblog: wheel cleaner tests", "https://www.automoblog.com/reviews/products/wheel-cleaner/"], ["Adam's: wheel and tire guide", "https://adamspolishes.com/pages/wheel-and-tire-cleaning-detailing-guide"], ["Autogeek: 17 rinseless washes compared (forum)", "https://autogeekonline.net/goto/post?id=1765392"], ["Rag Company: rinseless guide", "https://www.theragcompany.com/blogs/detailing-how-tos/rinseless-car-wash-guide-how-to-best-solutions-safe-techniques"], ["The Drive: spray wax", "https://www.thedrive.com/reviews/27653/best-spray-wax"], ["AutoGuide: glass cleaners", "https://www.autoguide.com/top-10-best-auto-glass-cleaners"], ["The Drive: leather conditioners", "https://www.thedrive.com/reviews/27434/best-leather-conditioner"], ["Jalopnik: headliner", "https://jalopnik.com/1991832/clean-old-stains-car-hoodliner/"], ["Jalopnik: screens", "https://jalopnik.com/2190789/best-and-worst-ways-to-clean-car-touch-screen/"]] },

    { id: "a-tbelt", q: "The timing belt: do I need to replace it, and what would it take?", t: "Timing belt: when, and what it takes", topic: "engine", parts: ["belts"], date: "2026-11-29", by: "app", status: "ready",
      short: "Volvo says replace it at 150,000 miles or 10 years, whichever comes first. Your car is about 10 years old and nobody knows if it was ever done, so plan on it unless you find a receipt. It's a shop job.",
      sec: [
        { k: "car", t: "What Volvo says", items: [
          { p: "\"Timing belt tensioner & idler pulley, replace\" at 150,000 miles. Footnote D: \"Replace at 150,000 miles/240,000 kilometers or 10 years, whichever comes first.\"" },
          { p: "The accessory belt (the outside one) has the same interval." },
          { from: MS + " p. 16, footnote D on p. 19" },
          { go: ["Volvo's schedule rows", "tab:vsched"] }
        ] },
        { k: "tell", t: "Was it done already?", items: [
          { ul: ["Look for a shop sticker under the hood with a date and mileage.", "Look through any papers from the lot.", "Ask a Volvo dealer whether Volvo's records show it. Only work done at Volvo dealers would show."] }
        ] },
        { k: "how", t: "Getting it done", items: [
          { ul: ["Ask your mechanic for a quote: timing belt, tensioner and idler, plus the accessory belt kit.", "Your engine is the 2.0 L four-cylinder (B4204T11). Some parts sold as '2016 V60 T5' are for the 2.5 L five-cylinder, which is a different job.", "Shops often swap the water pump with the belt. Parts sellers list your engine's pump (Volvo 31368715) as electric, not driven by the belt, so ask your mechanic whether it needs to go with it.", "While they're in there: Volvo bulletin TJ29131 covers oil leaks from plugs in the cam pulleys on many 2014–2017 cars. Ask them to look."] },
          { note: "Not a do-it-yourself job: there's no owner procedure for it." }
        ] },
        { k: "buy", t: "What it costs", items: [
          { p: "RepairPal's estimate for a 2016 V60: $736–986 for the belt alone. The tensioner and pulleys are extra. Get two quotes." },
          { go: ["The timing belt in Plan & shop", "shop:tbelt"] }
        ] },
        { k: "yours", t: "Your car", items: [
          { p: "Bought with no service records at about 84,550 miles. Log it when it's done and the schedule stops showing it as due." },
          { go: ["Log a service", "tab:maint"] }
        ] }
      ],
      src: [["Volvo 2016 Maintenance Schedule (US/Canada)", MSURL], ["RepairPal: 2016 Volvo V60 timing belt (updated Sep 3, 2026)", "https://repairpal.com/estimator/volvo/v60/2016/timing-belt-replacement-cost"], ["Volvo TJ36858: coolant pump, engine 40 (B4204T11)", "https://static.nhtsa.gov/odi/tsbs/2024/MC-10253002-0001.pdf"], ["Volvo TJ29131: oil leak from VVT pulley plugs", "https://static.nhtsa.gov/odi/tsbs/2017/MC-10130196-9999.pdf"]] },

    { id: "a-flat", q: "How do I change a tire, step by step?", t: "A flat tire: what to do", topic: "tires", parts: ["tires"], date: "2026-11-29", by: "app", status: "ready",
      short: "First find out what your car carries. A spare was an extra-cost accessory: it comes in a bag strapped in the cargo area. The tire sealing kit, if fitted, is under the cargo floor. Pick what you have below.",
      sw: [{ id: "has", t: "What your car has", opts: [["spare", "A spare wheel"], ["kit", "The sealing kit"], ["unknown", "Don't know yet"]], def: "unknown" }],
      sec: [
        { k: "how", t: "Your steps", items: [
          { when: { has: "unknown" }, ol: ["Park well off the road. Gear selector in P, parking brake on.", "Look in the cargo area for a wheel in a bag.", "Lift the cargo floor: the sealing kit, jack and tools sit there if your car has them.", "Neither, or the tire's side is cut: call for a tow."] },
          { when: { has: "spare" }, ol: ["Park off the road, P, parking brake on. Block the wheels.", "With the car still on the ground, loosen the wheel bolts half a turn.", "Jack at the marked point near that wheel. Never put any part of you under the car.", "Swap the wheel. Lower the car, then tighten the bolts in a cross pattern to 103 lb-ft (140 Nm).", "Set the spare's pressure from the label in the driver's door opening.", "Drive gently and replace the spare with a normal wheel soon."] },
          { when: { has: "spare" }, go: ["Step by step with drawings: Change a wheel", "diy:j-wheel"] },
          { when: { has: "kit" }, ol: ["Park off the road, P, parking brake on. Leave any nail in the tire.", "Only for a hole in the tread, not the side of the tire.", "Engine running. Fill sealant and air to 22–44 psi within 7 minutes. Below 22 psi: don't drive.", "Put the speed sticker on the steering wheel. Drive about 2 miles, no faster than 50 mph.", "Check the pressure again. Below 19 psi: don't drive, call a tow.", "Then: no faster than 50 mph and no farther than about 120 miles. Have the tire repaired or replaced."] },
          { when: { has: "kit" }, go: ["The sealing kit, sealant and spare", "kb:a-tirekit"] }
        ] },
        { k: "car", t: "What Volvo says", items: [
          { when: { has: "spare" }, ul: ["The spare is for temporary use only.", "Never more than one temporary spare at a time.", "The jack and wheel wrench were options too; check they're in the car before you need them."] },
          { when: { has: "kit" }, ul: ["Run the compressor no more than 10 minutes at a time.", "The sealant is harmful if swallowed; keep it away from children.", "A used sealant bottle has to be replaced by a technician."] },
          { when: { has: "unknown" }, p: "A spare can be bought as an accessory (p. 302). The sealing kit is marked as an option (p. 320)." },
          { from: OM + " pp. 299–303, 314, 320–326" }
        ] },
        { k: "yours", t: "Your car", items: [
          { p: "Your tire pressure light has been on since you bought the car. After any tire change, set the pressures cold and calibrate the monitor (Volvo, p. 314)." },
          { go: ["Step by step: Set tire pressures and calibrate the monitor", "diy:j-tires"] }
        ] }
      ],
      src: [["Volvo 2016 V60 US Owner's Manual (TP20238)", OMURL + "#page=301"]] },

    /* 2026-12-18 (Kyle: "Where should I get my oil done for best results and best gas and where is top tier gas"). Shop facts
       are from each shop's own page, read that day; none of them prints its oil change price or names the oil's spec. */
    { id: "a-oilshop", q: "Where should I get my oil changed for the best results?", t: "Where to get the oil changed", topic: "fluids", parts: ["oil"], date: "2026-12-18", by: "app", status: "ready",
      short: "A Volvo dealer or Volvo specialist that puts the right oil in. Skip quick-lube chains: your mechanic advised against them. Ask which oil they use before you book.",
      sec: [
        { k: "how", t: "What to ask on the phone", items: [
          { ol: ["\"It's a 2016 V60 T5 with the 2.0 four-cylinder, engine B4204T11. Which oil do you put in?\"", "Good answers: Castrol Edge Professional V 0W-20, or full synthetic 5W-30 that meets ACEA A5/B5.", "\"Do you change the filter too, and what is the total price?\"", "\"Can you write the oil's name and the mileage on the receipt?\"", "Afterwards, log it in this app."] },
          { go: ["Log an oil change", "tab:records"] }
        ] },
        { k: "buy", t: "Volvo shops in Austin", items: [
          { buy: { name: "Volvo Cars Hill Country (dealer)", price: "Ask for the price", why: "10600 N FM 620, 78726. Service 737-374-8135. Mon to Fri 7:30 to 6, Sat 9 to 4. Its oil page says it uses genuine Volvo synthetic oil.", links: [["Oil change page", "https://www.volvohillcountry.com/service/volvo-oil-change-austin-texas.htm"], ["Map", "https://maps.apple.com/?q=Volvo+Cars+Hill+Country"]] } },
          { buy: { name: "Volvo Cars of Austin (dealer)", price: "Ask for the price", why: "7216 N Interstate 35, 78752. Service 737-312-5246. Mon to Fri 7:30 to 6, Sat 9 to 4.", links: [["Oil change page", "https://www.volvoaustin.com/service/volvo-oil-change-austin-texas.htm"], ["Map", "https://maps.apple.com/?q=Volvo+Cars+of+Austin"]] } },
          { buy: { name: "Capital V Connection (Volvo specialist)", price: "Ask for the price", why: "1134 Airport Blvd, 78702. 512-441-1334. Mon to Thu 8 to 5, Fri 8 to 3.", links: [["Website", "https://www.capitalvconnection.com/"], ["Map", "https://maps.apple.com/?q=Capital+V+Connection+Austin"]] } },
          { buy: { name: "Austin Vol-Tech (Volvo specialist)", price: "Ask for the price", why: "1707 Bench Mark Dr, 78728. 512-251-4107. Mon to Fri 7:30 to 5:30.", links: [["Listing", "https://autorepairscore.com/tx/austin/austin-vol-tech-austin-texas"], ["Map", "https://maps.apple.com/?q=Austin+Vol-Tech"]] } },
          { p: "Your own mechanic works too, if they use one of the two oils above." },
          { from: "Hours and phone numbers read on December 18, 2026" }
        ] },
        { k: "car", t: "What your car takes", items: [
          { table: { head: ["", "Volvo says"], rows: [["Oil", "Two Volvo papers differ. The 2016 manual and your hood label: full synthetic 5W-30, ACEA A5/B5. A 2019 Volvo US bulletin: Castrol Edge Professional V 0W-20"], ["Amount", "About 6.2 US qt (5.9 L) with the filter"], ["When", "Every 10,000 mi or 12 months. Your own target is shorter: see Oil change on Home"], ["Extras", "No oil additives"]] } },
          { from: OM + " pp. 335, 383–384; Volvo bulletin TJ 34740; " + MS + " p. 15" }
        ] },
        { k: "avoid", t: "Say no to", items: [{ ul: ["Any oil that is not full synthetic.", "Oil additives or engine flushes.", "\"We use the same oil in every car.\""] }] },
        { k: "yours", t: "Between changes", items: [{ p: "There is no dipstick. Check the level on the dash." }, { go: ["Check the oil level", "diy:j-oilcheck"] }] }
      ],
      src: [["Volvo US bulletin TJ 34740: oil for four-cylinder Drive-E engines (2019)", "https://static.nhtsa.gov/odi/tsbs/2020/MC-10171688-9999.pdf"], ["Volvo 2016 V60 US Owner's Manual (TP20238)", OMURL + "#page=385"], ["Volvo 2016 Maintenance Schedule (US/Canada)", MSURL], ["Volvo Cars Hill Country: oil change", "https://www.volvohillcountry.com/service/volvo-oil-change-austin-texas.htm"], ["Volvo Cars of Austin: oil change", "https://www.volvoaustin.com/service/volvo-oil-change-austin-texas.htm"], ["Capital V Connection", "https://www.capitalvconnection.com/"], ["Austin Vol-Tech listing", "https://autorepairscore.com/tx/austin/austin-vol-tech-austin-texas"]] },

    { id: "a-gas", q: "What is the best gas for my car, and where is Top Tier gas?", t: "Best gas, and where to get it", topic: "fuel", parts: ["port"], date: "2026-12-18", by: "app", status: "ready",
      short: "Top Tier premium (91 or 93). Costco, Shell, Exxon, Chevron, Texaco, Valero and QuikTrip all sell Top Tier gas. H-E-B, 7-Eleven, Circle K and Buc-ee's are not on the list.",
      sec: [
        { k: "car", t: "Which grade", items: [
          { table: { head: ["Grade", "For your car"], rows: [["91 or 93 premium", "Volvo's pick for best performance, and for heat, towing or high altitude"], ["89 mid-grade", "Allowed"], ["87 regular", "Allowed. Volvo calls it fine for reliability"], ["E15 or E85", "No. Up to 10% ethanol (E10) only"]], pick: 0 } },
          { from: OM + " p. 284" }
        ] },
        { k: "ways", t: "Top Tier or not", items: [
          { table: { head: ["Top Tier", "Not on the list"], rows: [["Costco, Shell, Exxon, Mobil", "H-E-B, Buc-ee's"], ["Chevron, Texaco, Valero", "7-Eleven, Circle K, Stripes"], ["QuikTrip, Phillips 66, Conoco", "Murphy USA, Walmart"], ["CITGO, Sunoco, Marathon, ARCO", "Sam's Club, RaceTrac"]], pick: -1 } },
          { p: "These brands put more cleaner in the gas. It applies to every grade they sell, so regular from a Top Tier brand is Top Tier too." },
          { from: "toptiergas.com brand list, read December 18, 2026" }
        ] },
        { k: "buy", t: "Find one near you", items: [
          { buy: { name: "Top Tier station finder", why: "The program's own map of stations.", links: [["Open the finder", "https://stationfinder.toptiergas.com/"]] } },
          { buy: { name: "Open a brand in Maps", why: "Shows the ones nearest to you.", links: [["Costco gas", "https://maps.apple.com/?q=Costco+Gas+Station"], ["Shell", "https://maps.apple.com/?q=Shell+gas"], ["Exxon", "https://maps.apple.com/?q=Exxon"], ["Chevron", "https://maps.apple.com/?q=Chevron"], ["Valero", "https://maps.apple.com/?q=Valero"], ["QuikTrip", "https://maps.apple.com/?q=QuikTrip"]] } }
        ] },
        { k: "more", t: "Is it worth it?", items: [
          { ul: ["AAA tested it in 2016: engines on Top Tier gas had 19 times less deposit on the intake valves, for about 3 cents more a gallon.", "That test used an older kind of engine. Yours sprays fuel straight into the cylinder, so the gas never washes the intake valves.", "What it can still do for yours is help keep the injectors clean.", "Volvo does not require Top Tier. It is a low-cost habit, not a repair."] }
        ] },
        { k: "yours", t: "Gas mileage", items: [{ p: "EPA figures for your car: 25 city, 37 highway, 29 combined. Low tires cost mileage, so set the pressures first." }, { go: ["Set tire pressures", "diy:j-tires"] }, { go: ["Log a fill-up", "tab:fuel"] }] }
      ],
      src: [["TOP TIER: gasoline brands", "https://www.toptiergas.com/gasoline-brands/"], ["AAA: Fuel Quality, full report (2016)", "https://www.aaa.com/AAA/common/AAR/files/Fuel-Quality-Full-Report.pdf"], ["Volvo 2016 V60 US Owner's Manual (TP20238)", OMURL + "#page=286"]] }
  ];
})();
