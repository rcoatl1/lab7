const crypto = require('crypto');
const fs = require('fs');

const privateKey = fs.readFileSync('private.pem', 'utf-8');
const SYM_ALGORITHM = 'aes-128-ctr';
const ASYM_PAD = crypto.constants.RSA_PKCS1_OAEP_PADDING;
const messages = JSON.parse(fs.readFileSync('messages.json','utf-8'));


function decryptPriv(encryptedB64,privateKey){
  const decryptedBuffer = crypto.privateDecrypt({
    key: privateKey,
    padding: ASYM_PAD,
    oaepHash: 'sha256',
  }, Buffer.from(encryptedB64,'base64') );
  return decryptedBuffer;
}

function decrypt(text,key,iv){
  let encryptedText = Buffer.from(text,'base64');
  let decipher = crypto.createDecipheriv(SYM_ALGORITHM, key, iv);
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  return decrypted.toString();
}

const aeskey = Buffer.from(decryptPriv(messages.key,privateKey).toString(),'base64');
const aesiv = Buffer.from(decryptPriv(messages.iv,privateKey).toString(),'base64');

messages.data.forEach((msg,i) => {
  console.log(`Message ${i + 1}:`, decrypt(msg, aeskey, aesiv));
});

