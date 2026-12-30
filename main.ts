import proof from "./proof.json" with { type: "json" };

console.log(`@${proof.x_handle} replied to @makefunai:`);
for (const url of proof.replies) console.log(url);


