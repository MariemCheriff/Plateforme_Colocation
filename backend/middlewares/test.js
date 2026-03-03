const fs = require('fs');
const path = require('path');

const uploadsDir = path.join(__dirname, '../../backend/uploads');

fs.access(uploadsDir, fs.constants.W_OK, (err) => {
  if(err) {
    console.error("No write access to 'uploads' directory!");
    console.error(err);
  } else {
    console.log("'uploads' directory is writable.");
  }
});