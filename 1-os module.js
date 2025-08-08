const os=require('os')
const user=os.userInfo();
console.log(user);
//system uptime

console.log(`The system uptime ${os.uptime} seconds`)