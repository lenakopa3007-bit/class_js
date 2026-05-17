'use strict';

let student = {
    name: 'Olga',
    age: 28,
    city: 'Dnipro',
    sayGoodbye() {
        console.log(`Time to say Goodbye`);
    }
};

let student_2 = Object.assign({}, student);
console.log(student_2);

// -------- До Класів було так -------------------

function Student(name, age, city) {
    this.name = name;
    this.age = age;
    this.city = city;
    this.sayGoodbye = function () {
        alert(`time to say Goodbye ${this.name}!`);
    };
}

let student_3 = new Student('Alex', 33, 'Kyiv');
let student_4 = new Student('Olena', 28, 'Dnipro');

console.log(student_3);
console.log(student_4);

// -------------------------- Нарешті з'явилися Class ----------

let brand = 'BMW';

class Car {
    constructor(brand, color = 'grey', type, kilometrs, speed) {
        this.brand = brand;
        this.color = color;
        this.type = type;
        this._kilometrs = kilometrs;
        this.speed = speed;
    }
    
    drive() {
        console.log(`${this.brand} їде зі швидкістю ${this.speed} km/h`);
    }

    // Інструмент для читання (Getter)
    get kilometrs() {
        return this._kilometrs;
    }

    // ДОДАНО: Інструмент для запису (Setter), який виправляє помилку в консолі
    set kilometrs(value) {
        if (value >= 0) {
            this._kilometrs = value;
        } else {
            console.log("Пробіг не може бути від'ємним!");
        }
    }
}

let carAudi = new Car('Audi', undefined, 'offroad', 50000, 260);
let carNissan = new Car('Nissan', undefined, 'sedan', 80000, 240);

console.log(carAudi);
carAudi.drive();
carNissan.drive();

carAudi.color = 'red';

// Тепер цей рядок успішно спрацює і викличе створений нами сетер!
carAudi.kilometrs = 20000; 
console.log(`Оновлений пробіг Audi: ${carAudi.kilometrs}`);

// Базовий клас для звичайного маркера
class Marker {
    constructor(color, inkLevel = 100) {
        this.color = color;       // поле для кольору маркера
        this.inkLevel = inkLevel; // поле для кількості чорнил у %
    }

    // Метод для вводу тексту відповідним кольором
    print(text) {
        let printableText = "";

        for (let char of text) {
            // Якщо чорнило закінчилося — зупиняємо цикл
            if (this.inkLevel <= 0) {
                break;
            }

            printableText += char;

            // Кожен символ, що не є пробілом, витрачає 0.5% чорнила
            if (char !== " ") {
                this.inkLevel -= 0.5;
            }
        }

        // Виводимо текст у консоль, стилізуючи його під колір маркера
        console.log(`%c${printableText}`, `color: ${this.color}; font-weight: bold; font-size: 16px;`);
        console.log(`Залишок чорнил у маркері: ${this.inkLevel}%`);
    }
}

// Похідний (дочірній) клас для маркера, який можна перезаправляти
class RefillableMarker extends Marker {
    // Додаємо метод для заправки до 100%
    refill() {
        this.inkLevel = 100;
        console.log(`%cМаркер кольору ${this.color} успішно перезаправлено!`, "color: green; font-style: italic;");
    }
}

// --- Демонстрація роботи властивостей і методів ---
console.log("%c=== Тест 1: Звичайний маркер з низьким рівнем чорнила ===", "color: #446670; font-weight: bold;");

// Створюємо синій маркер, у якого залишилось всього 3% чорнила (вистачить на 6 непробільних символів)
const blueMarker = new Marker('blue', 3);
blueMarker.print("JS is awesome!"); // Має надрукувати тільки "JS is " і шматочок "a"

console.log("%c=== Тест 2: Перезаправний маркер ===", "color: #446670; font-weight: bold;");

// Створюємо зелений маркер із 1.5% чорнила (вистачить на 3 символи)
const greenMarker = new RefillableMarker('green', 1.5);
greenMarker.print("Hello World!"); // Надрукує "Hel"

// Перезаправляємо його
greenMarker.refill();

// Пробуємо знову
greenMarker.print("Hello World!"); // Тепер друкує рядок повністю

// Клас, що описує одного працівника
class Employee {
    constructor(name, position, department, salary) {
        this.name = name;
        this.position = position;
        this.department = department;
        this.salary = salary;
    }
}

// Клас для генерації HTML-коду таблиці
class EmpTable {
    constructor(employeeArray) {
        this.employees = employeeArray; // приймаємо масив працівників через конструктор
    }

    // Метод для формування та повернення HTML-коду
    getHtml() {
        let html = `
            <table style="width: 80%; border-collapse: collapse; margin: 20px auto; font-family: sans-serif; background-color: #fff; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
                <thead style="background-color: #198783; color: white;">
                    <tr>
                        <th style="padding: 12px; border: 1px solid #ddd;">Ім'я працівника</th>
                        <th style="padding: 12px; border: 1px solid #ddd;">Посада</th>
                        <th style="padding: 12px; border: 1px solid #ddd;">Відділ</th>
                        <th style="padding: 12px; border: 1px solid #ddd;">Ставка</th>
                    </tr>
                </thead>
                <tbody>
        `;

        // Циклом проходимо по кожному об'єкту працівника в масиві
        for (let worker of this.employees) {
            html += `
                <tr style="border-bottom: 1px solid #ddd; text-align: center;">
                    <td style="padding: 10px; border: 1px solid #ddd;">${worker.name}</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${worker.position}</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${worker.department}</td>
                    <td style="padding: 10px; border: 1px solid #ddd;">${worker.salary} грн</td>
                </tr>
            `;
        }

        html += `
                </tbody>
            </table>
        `;

        return html; // повертаємо готовий рядок з HTML-кодом
    }
}

// --- Демонстрація роботи властивостей і методів ---

// 1. Створюємо масив працівників банку
const bankStaff = [
    new Employee("Олександр Коваленко", "Керівник відділення", "Адміністрація", 45000),
    new Employee("Олег Нестеренко", "Головний IT-архітектор", "Департамент розробки", 80000),
    new Employee("Дмитро Петренко", "Старший касир", "Операційна каса", 25000),
    new Employee("Тетяна Шевченко", "Фінансовий консультант", "Відділ по роботі з VIP-клієнтами", 35000)
];

// 2. Створюємо об'єкт класу EmpTable, передаючи туди наш масив
const bankTable = new EmpTable(bankStaff);

// 3. Отримуємо HTML-код за допомогою методу getHtml()
const generatedHtml = bankTable.getHtml();

// 4. Виводимо результат на екран (вбудовуємо в body сторінки під формою)
document.body.insertAdjacentHTML('beforeend', generatedHtml);