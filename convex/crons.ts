import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

// Mon–Thu at 09:00 and 10:00 UTC so one tick lands on 12:00 Europe/Bucharest
// (EET = UTC+2 → 10:00 UTC; EEST = UTC+3 → 09:00 UTC).
// runMonthlyBilling itself gates: first Mon–Thu of the month, hour 12 Bucharest.
crons.cron(
  "monthly invoices",
  "0 9,10 * * 1-4",
  internal.invoicesBilling.runMonthlyBilling,
  {},
);

export default crons;
