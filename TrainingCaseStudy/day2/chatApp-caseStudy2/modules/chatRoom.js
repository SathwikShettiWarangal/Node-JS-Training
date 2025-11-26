class ChatRoom {
  constructor(name) {
    this.name = name;
    this.messages = [];
  }

  addMessage(sender, content) {
    const timestamp = new Date().toISOString();
    this.messages.push({ sender, content, timestamp });
  }

  getLastMessages(n = 10) {
    return this.messages.slice(-n);
  }
}

module.exports = ChatRoom;
