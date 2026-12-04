import { mkdirSync, writeFileSync } from "node:fs";

// Seven-Day Desk-Break Plan — one routine a day, five minutes or less,
// no equipment. Written fresh for this entry.
const plan = `SEVEN-DAY DESK-BREAK PLAN — 5 min a day, no equipment. Sit tall, feet flat. Move slowly; stop if anything hurts.
D1 Neck: ear to right shoulder, hold 20s; left, 20s. 5 slow chin-to-chest half-circles.
D2 Shoulders: 10 slow rolls back, 10 forward. Squeeze blades together 5s, x5. Shake hands loose 20s.
D3 Eyes: look 20 feet away for 20s. Close eyes, 5 slow breaths. Slow eye circles x5 each way, blink x10.
D4 Back: hands on knees, arch gently 5s, round 5s, x5. Stand, reach up, hold 15s.
D5 Wrists: arms out, bend wrists up 10s, down 10s. 10 slow fists, spread fingers wide x10.
D6 Hips: lift right knee 5cm, hold 5s, x5 each leg. Stand, step back, gentle lunge hold 20s each side.
D7 Reset: 5 slow breaths (in 4, out 6). Neck half-circles x5, shoulder rolls x10. Stand, reach up, fold forward with soft knees, hold 20s.`;

mkdirSync("/output", { recursive: true });
if (plan.length < 1 || plan.length > 1000) {
  throw new Error(`plan must be 1-1000 characters, got ${plan.length}`);
}
writeFileSync("/output/entry.txt", plan, "utf8");
