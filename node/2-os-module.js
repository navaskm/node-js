// 2
const os = require('os');

// info about user
const user = os.userInfo()
console.log(user)

// method returns the system uptime in second
console.log(`the system uptime is ${os.uptime()} seconds`);

const currentDS = {
  name: os.type(),
  release: os.release(),
  totalMemory: os.totalmem(),
  freeMemory: os.freemem(),
}

console.log(currentDS)