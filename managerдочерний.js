import { Employee } from './Employee.js';

export class Manager extends Employee {
    #teamSize;
    #managementLevel;

    constructor(name = "", salary = 0, isActive = true, department = "", teamSize = 0, managementLevel = "junior") {
        super(name, salary, isActive, department);
        this.#teamSize = teamSize;
        this.#managementLevel = managementLevel;
    }

    // Геттеры для новых полей
    get teamSize() {
        return this.#teamSize;
    }

    get managementLevel() {
        return this.#managementLevel;
    }

    // Сеттеры для новых полей
    set teamSize(value) {
        if (typeof value === 'number' && value >= 0) {
            this.#teamSize = value;
        } else {
            console.error("Размер команды должен быть неотрицательным числом");
        }
    }

    set managementLevel(value) {
        const validLevels = ["junior", "middle", "senior", "director"];
        if (validLevels.includes(value)) {
            this.#managementLevel = value;
        } else {
            console.error("Уровень управления должен быть: junior, middle, senior или director");
        }
    }

    // Переопределяем метод show
    show() {
        console.log("=== Информация о менеджере ===");
        console.log(`Имя: ${this.name}`);
        console.log(`Зарплата: ${this.salary}`);
        console.log(`Активен: ${this.isActive}`);
        console.log(`Отдел: ${this.department}`);
        console.log(`Размер команды: ${this.#teamSize}`);
        console.log(`Уровень управления: ${this.#managementLevel}`);
        console.log("==============================");
    }

    // Переопределяем метод delete
    delete() {
        console.log(`Менеджер ${this.name} с командой из ${this.#teamSize} человек удален`);
        super.delete();
    }

    // Переопределяем метод copy
    copy() {
        const copy = super.copy();
        console.log(`Создана ссылка на менеджера: ${this.name}`);
        return copy;
    }

    // Новый метод для менеджера
    promote() {
        const levels = ["junior", "middle", "senior", "director"];
        const currentIndex = levels.indexOf(this.#managementLevel);
        if (currentIndex < levels.length - 1) {
            this.#managementLevel = levels[currentIndex + 1];
            console.log(`${this.name} повышен до уровня: ${this.#managementLevel}`);
        } else {
            console.log(`${this.name} уже имеет максимальный уровень управления`);
        }
    }

    // Переопределяем статичный метод clone
    static clone(manager) {
        if (manager instanceof Manager) {
            return new Manager(
                manager.name,
                manager.salary,
                manager.isActive,
                manager.department,
                manager.teamSize,
                manager.managementLevel
            );
        }
        return new Manager();
    }
}