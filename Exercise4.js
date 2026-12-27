const os = require("os");

console.log("Temporary Directory:", os.tmpdir());

console.log("Hostname:", os.hostname());

console.log("Operating System:", os.platform());

console.log("OS Release:", os.release());

console.log("System Uptime:", os.uptime());

console.log("Total Memory:", os.totalmem());

console.log("Free Memory:", os.freemem());

console.log("CPU Information:", os.cpus());

console.log("Network Information:", os.networkInterfaces());

console.log("Program ended");