// Находим форму регистрации
const form = document.getElementById("registrationForm");

// Добавляем обработчик события отправки формы
form.addEventListener("submit", function(event) {

    // Отменяем стандартную отправку формы
    event.preventDefault();

    // Получаем значения из полей HTML
    let surname = document.getElementById("surname").value.trim();
    let name = document.getElementById("name").value.trim();
    let grade = document.getElementById("grade").value;
    let email = document.getElementById("email").value.trim();

    // Проверяем заполнение полей
    if (surname === "" || name === "" || grade === "" || email === "") {
        alert("Пожалуйста, заполните все поля!");
        return;
    }

    // Получаем ранее зарегистрированных учеников
    let students = JSON.parse(localStorage.getItem("students")) || [];

    // Проверяем, существует ли такой адрес электронной почты
    let existingStudent = students.find(function(student) {
        return student.email.toLowerCase() === email.toLowerCase();
    });

    if (existingStudent) {
        alert("Ученик с такой электронной почтой уже зарегистрирован!");
        return;
    }

    // Создаём объект с данными ученика
    let student = {
        surname: surname,
        name: name,
        grade: grade,
        email: email
    };

    // Добавляем нового ученика в массив
    students.push(student);

    // Сохраняем обновлённый массив в localStorage
    localStorage.setItem("students", JSON.stringify(students));

    // Выводим сообщение об успешной регистрации
    alert("Регистрация успешно завершена, " + name + "!");

    // Очищаем поля формы
    form.reset();

});
