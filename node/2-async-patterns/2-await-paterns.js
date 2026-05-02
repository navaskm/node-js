// FIRST METHOD
// const { readFile } = require('fs');

// const getTxt = (path) => {
//   return new Promise((resolve,reject) => {
//     readFile(path,"utf-8", (err,data) => {
//       if(err){
//         reject(err);
//       }else{
//         resolve(data);
//       };
//     });
//   });
// };

// getTxt('./content/first.txt')
//   .then(result => console.log(result,'(using .then method)'))
//   .catch(err => console.log(err));

// const start = async () => {
//   try {
//     const first = await getTxt('./content/first.txt');
//     const second = await getTxt('./content/second.txt');
//     console.log(first,second);
//   } catch (error) {
//     console.log(error);
//   };
// };

// start();





// SECOND METHOD
// const { readFile,writeFile } = require('fs');

// const util = require('util');
// const readFilePromise = util.promisify(readFile);
// const writeFilePromise = util.promisify(writeFile);

// const start = async () => {
//   try {
//     const first = await readFilePromise('./content/first.txt','utf-8');
//     const second = await readFilePromise('./content/second.txt','utf-8');

//     await writeFilePromise('./content/result-mind-grenade.txt', `THIS IS AWESOME: ${first} ${second}`)
//     console.log(first,second);
//   } catch (error) {
//     console.log(error);
//   };
// };

// start();





// THIRED METHOD (SIMPLE AND USING THIS)
const { readFile,writeFile } = require('fs').promises;

const start = async () => {
  try {
    const first = await readFile('./content/first.txt','utf-8');
    const second = await readFile('./content/second.txt','utf-8');

    await writeFile('./content/result-mind-grenade.txt', `THIS IS AWESOME: ${first} ${second}`)
    console.log(first,second);
  } catch (error) {
    console.log(error);
  };
};

start();