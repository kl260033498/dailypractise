const wait = ms => new Promise(r => setTimeout(r, ms));
async function run() { await wait(1000); console.log("Done"); }
run();
