import proof from "./proof.json" with { type: "json" };
import posts from "./POSTS.json" with { type: "json" };

console.log(`@${proof.x_handle} boosted @makefunai for ${proof.makefun_handle} (${proof.play_code}):`);
for (const url of posts.posts) console.log(url);
