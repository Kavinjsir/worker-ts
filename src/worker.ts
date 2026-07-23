import dayjs from "dayjs";

// A tiny "worker": no HTTP server, just does random background work forever.
const jobs = ["reindex", "resize-image", "send-email", "aggregate-metrics", "gc-blobs"];
let n = 0;

function tick(): void {
  n += 1;
  const job = jobs[Math.floor(Math.random() * jobs.length)];
  const ms = Math.floor(Math.random() * 900) + 100;
  const answer = Math.round(Math.random() * 1e6);
  console.log(`[worker-ts] ${dayjs().format("HH:mm:ss")} job#${n} ran "${job}" in ${ms}ms -> ${answer}`);
}

console.log("[worker-ts] booting pnpm+typescript worker; no ports, pure background work");
tick();
setInterval(tick, 3000);
