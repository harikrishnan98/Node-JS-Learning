const fs = require('fs');
const path = require('path');

const dataFolder = path.join(__dirname, 'data');

if(! fs.existsSync(dataFolder)) {
   fs.mkdirSync(dataFolder);
   console.log('Data folder created at', dataFolder);
}
const filePath = path.join(dataFolder,'data-config.json');
fs.writeFileSync(filePath,JSON.stringify([{
    name: 'HK',
    age: 24,
    role: 'Developer',
    id: 101
}]));


const readFile = fs.readFileSync(filePath,'utf-8');
console.log('READ FILE CONTENT:', readFile);
const jsonData = JSON.parse(readFile);
console.log('JSON DATA FROM FILE:', jsonData);

// Append data to the file
jsonData.push({
    name: 'New User',
    age: 30,
    role: 'Tester',
    id: 102
});

console.log('Data appended to file.');
fs.writeFileSync(filePath, JSON.stringify(jsonData, null, 2));


// ASYNC file
const asyncFilePath =  path.join(dataFolder, 'async-file.txt');
fs.writeFile(asyncFilePath, "Hello from Node js", (err) => {
    if(err) throw err;
    console.log('FILE CREATED ASYNC');
    fs.readFile(asyncFilePath,"utf-8", (err,data) => {
        if(err) throw err;
        console.log('ASYNC DATA',data);
        fs.appendFile(asyncFilePath, '\n This is a test with Node JS', (err) => {
            if(err) throw err;
            console.log('FILE CONTENT APPENDED');
            fs.readFile(asyncFilePath, "utf-8", (err, updatedData) => {
                if(err) throw err;
                console.log('Updated data', updatedData)
            })
        });
    })
});

const testPath = path.join(__dirname, 'test-demo');
if(!fs.existsSync(testPath)) {
    fs.mkdir(testPath, (err) => {
    if(err) throw err;
    console.log('DIR created');
});
}


if(fs.existsSync(testPath)) {
    fs.rm(testPath,{ recursive: true, force: true } ,(err) => {
    if(err) throw err;
    console.log('DIR DELETED');
});
}

