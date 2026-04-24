import Validator from "../../index";

test("Должен разрешать обычное имя латиницей", () => {
  const validator = new Validator("Gemini");
  expect(validator.validateUsername()).toBe(true);
});

test("Должен разрешать имя из одной буквы", () => {
  const validator = new Validator("A");
  expect(validator.validateUsername()).toBe(true);
});

test("Должен разрешать тире и подчёркивание внутри", () => {
  const validator = new Validator("User-Name_Alpha");
  expect(validator.validateUsername()).toBe(true);
});

test("Должен разрешать до двух цифр подряд внутри", () => {
  const validator = new Validator("Player12Win");
  expect(validator.validateUsername()).toBe(true);
});

test("Не должен начинаться с цифры", () => {
  const validator = new Validator("1stPlayer");
  expect(validator.validateUsername()).toBe(false);
});

test("Не должен начинаться с тире или подчёркивания", () => {
  expect(new Validator("-name").validateUsername()).toBe(false);
  expect(new Validator("_user").validateUsername()).toBe(false);
});

test("Не должен заканчиваться цифрой", () => {
  const validator = new Validator("User7");
  expect(validator.validateUsername()).toBe(false);
});

test("Не должен заканчиваться тире или подчёркиванием", () => {
  expect(new Validator("dev-").validateUsername()).toBe(false);
  expect(new Validator("admin_").validateUsername()).toBe(false);
});

test("Не должен содержать три цифры подряд в любом месте", () => {
  const validator = new Validator("data123test");
  expect(validator.validateUsername()).toBe(false);
});

test("Не должен разрешать кириллицу", () => {
  const validator = new Validator("Иван");
  expect(validator.validateUsername()).toBe(false);
});

test("Не должен разрешать пробелы", () => {
  const validator = new Validator("John Doe");
  expect(validator.validateUsername()).toBe(false);
});

test("Не должен разрешать спецсимволы (@, !, $, etc.)", () => {
  const validator = new Validator("admin@work");
  expect(validator.validateUsername()).toBe(false);
});

test("Не должен пропускать пустую строку", () => {
  const validator = new Validator("");
  expect(validator.validateUsername()).toBe(false);
});
