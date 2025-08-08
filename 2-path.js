const path=require('path')
console.log(path.sep);

console.log(path.join('/content','/subfolder','text.txt'));

const absolute=path.join(__dirname,'/content','/subfolder','/text.txt');
console.log(absolute);
