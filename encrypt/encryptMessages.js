
const crypto = require('crypto');
const fs = require('fs');


const publicKey = fs.readFileSync('public.pem', 'utf-8');
const SYM_ALGORITHM = 'aes-128-ctr';
const ASYM_PAD = crypto.constants.RSA_PKCS1_OAEP_PADDING;

const key = crypto.randomBytes(16);
const iv = crypto.randomBytes(16);

function encrypt(text,key,iv){
  let cipher = crypto.createCipheriv(SYM_ALGORITHM, key, iv);
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return encrypted.toString('base64');
}

function encryptPub(txt,publicKey){
  const encryptedBuffer = crypto.publicEncrypt({
    key: publicKey,
    padding: ASYM_PAD,
    oaepHash: 'sha256',
  }, Buffer.from(txt) );
  return encryptedBuffer.toString('base64');
}

let phrases = ['helloworld', 'whatever whatever','x,y,z, whatever', 'this can be anything...'];
let encryptedMessages = phrases.map(p => encrypt(p, key, iv));

const resultData = {
    key: encryptPub(key.toString('base64'),publicKey),
    iv:encryptPub(iv.toString('base64'), publicKey),
    data: encryptedMessages
};

fs.writeFileSync('messages.json', JSON.stringify(resultData, null, 2));
console.log('encrypted messages saved to messages.json');
