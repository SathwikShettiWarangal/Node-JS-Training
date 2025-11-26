const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { MAX_FILE_SIZE } = require('./config');

const users = [];

class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.files = [];
  }

  async uploadFile(fileName, content) {
    if (Buffer.byteLength(content) > MAX_FILE_SIZE) {
      throw new Error('File exceeds maximum size');
    }

    const hash = crypto.createHash('sha256').update(content).digest('hex');
    const filePath = path.join(__dirname, '../uploads', fileName);

    await fs.promises.writeFile(filePath, content);
    console.log(`File ${fileName} uploaded by ${this.name}`);

    this.files.push({
      name: fileName,
      size: Buffer.byteLength(content) / 1024,
      hash
    });
  }
}

module.exports = { User, users };
