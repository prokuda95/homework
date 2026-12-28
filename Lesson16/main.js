// Задача 1.
// Создайте объект person с несколькими свойствами, содержащими информацию о вас. Затем выведите значения этих свойств в консоль.

const person = {
  name: "Александр",
  lastname: "Прокудин",
  age: 20,
  isProgrammer: true,
};

for (const key in person) {
  console.log(key + ": " + person[key]);
}

// Задача 2.
// Создайте функцию isEmpty, которая проверяет является ли переданный объект пустым. Если объект пуст - верните true, в противном случае false.

let isEmpty = (object) => {
  for (let key in object) {
    if (key) return false;
  }
  return true;
};

console.log(isEmpty(person));

// Задача 3.
// Создайте объект task с несколькими свойствами: title, description, isCompleted.
// Напишите функцию cloneAndModify(object, modifications), которая с помощью оператора spread создает копию объекта и применяет изменения из объекта modifications.
// Затем с помощью цикла for in выведите все свойства полученного объекта.

const task = {
  title: "Название",
  description: "Описание",
  isCompleted: true,
};

let modifications = {
  year: 2015,
  pages: 120,
};

let cloneAndModify = (object, modifications) => {
  let result = { ...object };
  for (let key in modifications) {
    result[key] = modifications[key];
  }
  return result;
};

let test = cloneAndModify(task, modifications);

for (let key in test) {
  console.log(key + ": " + test[key]);
}

// Задача 4.
// Создайте функцию callAllMethods, которая принимает объект и вызывает все его методы.

// Пример использования:

const myObject = {
  method1() {
    console.log("Метод 1 вызван");
  },
  method2() {
    console.log("Метод 2 вызван");
  },
  property: "Это не метод",
};

let callAllMethods = (object) => {
  for (let key in object) {
    if (typeof object[key] === "function") {
      object[key]();
    }
  }
};

callAllMethods(myObject);
