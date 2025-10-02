class ModelContext {
  constructor(initialContext = []) {
    this.history = initialContext;
  }

  addMessage(role, content) {
    this.history.push({ role, content });
  }

  getHistory() {
    return this.history;
  }

  clearHistory() {
    this.history = [];
  }
}

module.exports = ModelContext;