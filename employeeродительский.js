export class Employee {
    #name;
    #salary;
    #isActive;
    #department;

    constructor(name = "", salary = 0, isActive = true, department = "") {
        this.#name = name;
        this.#salary = salary;
        this.#isActive = isActive;
        this.#department = department;
    }

    // Геттеры
    get name() {
        return this.#name;
    }

    get salary() {
        return this.#salary;
    }

    get isActive() {
        return this.#isActive;
    }

    get department() {
        return this.#department;
    }

    // Сеттеры
    set name(value) {
        if (typeof value === 'string' && value.length > 0) {
            this.#name = value;
        } else {
            console.error("Имя должно быть непустой строкой");
        }
    }

    set salary(value) {
        if (typeof value === 'number' && value >= 0) {
            this.#salary = value;
        } else {
            console.error("Зарплата должна быть положительным числом");
        }
    }

    set isActive(value) {
        if (typeof value === 'boolean') {
            this.#isActive = value;
        } else {
            console.error("Статус активности должен быть boolean");
        }
    }

    set department(value) {
        if (typeof value === 'string') {
            this.#department = value;
        } else {
            console.error("Отдел должен быть строкой");
        }
    }

    // Публичные методы
    show() {
        console.log("=== Информация о сотруднике ===");
        console.log(`Имя: ${this.#name}`);
        console.log(`Зарплата: ${this.#salary}`);
        console.log(`Активен: ${this.#isActive}`);
        console.log(`Отдел: ${this.#department}`);
        console.log("===============================");
    }

    delete() {
        // Эмулируем удаление объекта
        Object.keys(this).forEach(key => {
            if (this[key] !== null && typeof this[key] === 'object') {
                this[key] = null;
            }
        });
        console.log(`Сотрудник ${this.#name} удален`);
    }

    copy() {
        return this;
    }

    // Условно-приватный метод
    #calculateAnnualSalary() {
        return this.#salary * 12;
    }

    // Публичный метод, использующий приватный
    showAnnualSalary() {
        const annualSalary = this.#calculateAnnualSalary();
        console.log(`Годовая зарплата ${this.#name}: ${annualSalary}`);
        return annualSalary;
    }

    // Статичный метод
    static clone(employee) {
        if (employee instanceof Employee) {
            return new Employee(
                employee.name,
                employee.salary,
                employee.isActive,
                employee.department
            );
        }
        return new Employee();
    }
}