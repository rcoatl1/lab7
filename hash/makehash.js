const bcrypt = require('bcrypt');
const fs = require('fs');

const password = process.argv[2];
const HASH_FILE = 'password.txt';
const hashedPassword = bcrypt.hashSync(password, 10);

if(!password) {
    console.log('example: node makehash.js <password>');
    process.exit(1);
}

fs.writeFileSync(HASH_FILE,hashedPassword);
console.log('Hashed password has been saved');
