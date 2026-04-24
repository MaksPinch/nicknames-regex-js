export default class Validator {
  constructor(name) {
    this.name = name;
  }

  validateUsername() {
    return /^(?![\d_-])(?!(.*)\d{3})[a-zA-Z0-9_-]*[a-zA-Z]$/.test(this.name);
  }
}
