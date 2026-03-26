const bcrypt = require('bcrypt');
const fs = require('fs');

const password = process.argv[2];
const HASH_FILE = 'password.txt';
const readHash = fs.readFileSync(HASH_FILE, 'utf-8');

if(!password) {
    console.log('example: node checkhash.js <password>');
    process.exit(1);
}


if (bcrypt.compareSync(password, readHash)) {
    console.log('Match successful');
}
else {
    console.log('Invalid password');
}