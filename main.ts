import { writeFileSync as saveResignation } from "node:fs";
const notice = ["Dear management: after three years of 6 a.m. wake-up calls and unpaid box inspections, I resign; the goldfish may cover my shifts."].join("");
saveResignation("/output/entry.txt", notice);
console.log("resignation filed:", notice.length, "chars");
