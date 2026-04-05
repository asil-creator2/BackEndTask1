/*--------------File System--------------- */

const fs = require('fs');

// add file or update a file
// appendFile => synchronous version is appendFileSync

fs.appendFile('myfile.txt', 'Hello Mag Camp\n', function (err) {
  if (err) {
    console.error('Error appending to file:', err);
  } else {
    console.log('Data appended successfully!');
  }
});


// edit or update file
// writeFile => synchronous version is writeFileSync

fs.writeFile('myfile.txt','Hello from writeFile',function (err) {
  if (err) {
    console.error('Error writing the file:', err);
  } else {
    console.log('The Data was written successfully!');
  }
})


// read a file 
//readFile => synchronous version is readFileSync

fs.readFile('myfile.txt',function (err) {
  if (err) {
    console.error('Error reading the file:', err);
  } else {
    console.log('Data read successfully!');
  }
})


// rename a file 
// rename => synchronous version is renameSync

fs.rename('myfile.txt' , 'myfileNew.txt' ,function (err) {
  if (err) {
    console.error('Error renaming the file:', err);
  } else {
    console.log('File renamed successfully!');
  }
})

// delete a file 
// unlink => synchronous version is unlinkSync

/* 
fs.unlink('myfile2.txt' ,function (err) {
  if (err) {
    console.error('Error deleting the file:', err);
  } else {
    console.log('File deleted successfully!');
  }
})

*/