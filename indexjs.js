import { Manager } from './Manager.js';

// Создаем массив из 2 экземпляров класса Manager
const managers = [
    new Manager("Иван Петров", 50000, true, "IT", 5, "middle"),
    new Manager("Мария Сидорова", 75000, true, "Маркетинг", 12, "senior")
];

// Демонстрация работы
console.log("=== Демонстрация работы класса Manager ===");

// Вызываем метод show для обоих экземпляров
managers.forEach((manager, index) => {
    console.log(`\nМенеджер ${index + 1}:`);
    manager.show();
});

// Демонстрация геттеров и сеттеров
console.log("\n=== Демонстрация геттеров и сеттеров ===");
const firstManager = managers[0];
console.log(`Изначальное имя: ${firstManager.name}`);
firstManager.name = "Иван Иванов";
console.log(`Измененное имя: ${firstManager.name}`);

// Демонстрация нового метода promote
console.log("\n=== Демонстрация метода promote ===");
console.log(`Текущий уровень: ${firstManager.managementLevel}`);
firstManager.promote();
console.log(`Новый уровень: ${firstManager.managementLevel}`);

// Демонстрация копирования
console.log("\n=== Демонстрация копирования ===");
const copy = firstManager.copy();
console.log("Создана копия первого менеджера");

// Демонстрация статичного метода clone
console.log("\n=== Демонстрация статичного метода clone ===");
const clonedManager = Manager.clone(managers[1]);
console.log("Создан клон второго менеджера:");
clonedManager.show();

// Проверка, что это разные объекты
console.log("\n=== Проверка, что это разные объекты ===");
console.log(`clonedManager === managers[1]: ${clonedManager === managers[1]}`);
console.log(`clonedManager.name === managers[1].name: ${clonedManager.name === managers[1].name}`);

// Демонстрация удаления
console.log("\n=== Демонстрация удаления ===");
const tempManager = new Manager("Временный менеджер", 30000, true, "HR", 3, "junior");
tempManager.show();
tempManager.delete();