import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text = `Today: dentists, one city. No audience/ads. Cost $0 to start; clinic pays own texting (~$15/mo).
Offer: missed-call text-back + review requests. After-hours callers get a booking text; patients, a review request. $260 setup, card link (existing payment account), paid upfront: 4 x $260 = $1,040 - ~3% fees ($31) = $1,009. Paid days 4-5; 2-day payout lands by day 7.
Day 1: agent lists 160 clinics: reviews, no booking link, owner, phone; builds demo + sample each. Test-call 20; keep voicemail ones.
Days 2-3: agent notes: "Called 7pm, voicemail. Made this for [Clinic]: [demo]." 160 sent, expect ~20 replies, 12 calls. Under 6 booked day 3? Agent adds 80 that night.
Days 4-5: 15-min live demos; close 4 of 12.
Days 6-7: agent sets up each clinic in its own account (number, hours, messages, review link); test-call each, send guide.
First hour: list 20 clinics, build demo, send 5 messages.`;

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
