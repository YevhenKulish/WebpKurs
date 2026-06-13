$(document).ready(function() {

// ==========================================================================
// МОДУЛЬ ІНТЕРАКТИВНОГО ЖИВОГО ПОШУКУ НАУКОВИХ ПРОЄКТІВ
// ==========================================================================
$('#project-search').on('keyup', function() {
    const value = $(this).val().toLowerCase().trim();
    let visibleCount = 0;

    // Фільтруємо картки проєктів
    $('.project-card-holder').each(function() {
        // Шукаємо збіг у заголовку, описі або всередині кольорового тегу
        const textContent = $(this).text().toLowerCase();
        
        if (textContent.indexOf(value) > -1) {
            // Якщо текст знайдено — плавно виводимо картку
            $(this).removeClass('d-none');
            visibleCount++;
        } else {
            // Якщо не знайдено — ховаємо
            $(this).addClass('d-none');
        }
    });

    // Вивід динамічної статистики пошуку
    if (value.length > 0) {
        $('#search-count').text('Знайдено проєктів: ' + visibleCount);
    } else {
        $('#search-count').text(''); // Очищаємо статус, якщо поле порожнє
    }

    // Обробка ситуації, коли жоден проєкт не підійшов під запит
    if (visibleCount === 0) {
        $('#no-projects-message').removeClass('d-none');
        $('#projects-container').addClass('d-none');
    } else {
        $('#no-projects-message').addClass('d-none');
        $('#projects-container').removeClass('d-none');
    }
});

// ==========================================================================
// ІНІЦІАЛІЗАЦІЯ МЕНЮ-АКОРДЕОНУ JQUERY UI ДЛЯ МЕТОДИЧОК
// ==========================================================================
if ($("#materials-accordion").length) { // Перевірка, чи існує цей блок на сторінці
    $("#materials-accordion").accordion({
        collapsible: true, // Дозволяє закривати всі вкладки одночасно
        active: 0,        // Перша вкладка відкрита за замовчуванням
        heightStyle: "content", // Кожна секція підлаштовується під висоту свого тексту
        animate: 250      // Швидкість анімації відкриття (у мілісекундах)
    });
}

// ==========================================================================
// ІНТЕРАКТИВНИЙ МОДУЛЬ РОЗКЛАДУ ТА ОНЛАЙН-ЗАПИСУ
// ==========================================================================

// 1. Налаштування віджета календаря jQuery UI Datepicker
if ($("#bookingDate").length) { // Перевірка, чи ми на сторінці розкладу
    $("#bookingDate").datepicker({
        dateFormat: "dd.mm.yy",
        minDate: 0, // Забороняємо вибір дат у минулому
        firstDay: 1, // Понеділок — перший день тижня
        dayNamesMin: ["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
        monthNames: ["Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень", 
                     "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"],
        beforeShowDay: function(date) {
            // Забороняємо запис на неділю (день = 0)
            const day = date.getDay();
            return [day !== 0, ""];
        }
    });
}

// 2. Обробка події надсилання форми бронювання через jQuery
$('#lab-booking-form').on('submit', function(event) {
    event.preventDefault(); // Скасовуємо дефолтне перезавантаження сторінки

    // Зчитуємо введені користувачем дані
    const name = $('#studentName').val();
    const group = $('#studentGroup').val();
    const date = $('#bookingDate').val();

    // Підставляємо дані динамічно в текст модального вікна підтвердження
    $('#modalStudentName').text(name);
    $('#modalBookingDate').text(date);

    // Ініціалізуємо та плавно відкриваємо Bootstrap Модальне вікно за допомогою його API
    const successModal = new bootstrap.Modal(document.getElementById('successModal'));
    successModal.show();

    // Очищаємо поля форми для наступного запису
    $('#lab-booking-form')[0].reset();
});

// ІНТЕРАКТИВНИЙ ФІЛЬТР ОБЛАДНАННЯ ТА ПЗ
$('.filter-btn').on('click', function() {
    // Зміна активного класу на кнопках
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    const filterValue = $(this).attr('data-filter');

    if (filterValue === 'all') {
        // Показуємо всі елементи з плавною появою (fadeIn)
        $('.catalog-item').fadeIn(300);
    } else {
        // Сховуємо все, крім обраної категорії
        $('.catalog-item').hide();
        $('.' + filterValue).fadeIn(300);
    }
});
    
// Мобільне меню (бургер)
$('.menu-toggle').on('click', function() {
    $('.nav-menu').toggleClass('active');
    $(this).toggleClass('open'); // Для можливої майбутньої анімації хрестика
});

// Закривати меню після кліку на посилання (на мобільних пристроях)
$('.nav-link').on('click', function() {
    $('.nav-menu').removeClass('active');
});

    // 1. ДИНАМІЧНЕ СТВОРЕННЯ ТА ВИВІД 10 ГОЛОВНИХ НОВИН
    const newsData = [
        { title: "Відкриття оновленого ІТ-кластеру лабораторії", date: "12.06.2026", desc: "Сьогодні відбулося відкриття нової робочої зони з сучасними робочими станціями для студентів кафедри." },
        { title: "Старт реєстрації на хакатон з робототехніки", date: "10.06.2026", desc: "Запрошуємо команди студентів спробувати свої сили у створенні автономних систем." },
        { title: "Отримано нові ліцензії на спеціалізоване ПЗ", date: "05.06.2026", desc: "Лабораторія розширила пул програмного забезпечення для моделювання складних фізичних процесів." },
        { title: "Проведення наукового семінару молодих вчених", date: "01.06.2026", desc: "Студенти магістратури презентували свої перші напрацювання в рамках дипломних досліджень." },
        { title: "Графік роботи лабораторії під час літньої сесії", date: "28.05.2026", desc: "Ознайомтеся зі зміненим графіком роботи та годинами консультацій з черговими викладачами." },
        { title: "Закупівля 3D-принтерів нового покоління", date: "22.05.2026", desc: "Для прототипування деталей тепер доступні нові високоточні камери друку." },
        { title: "Воркшоп з хмарних технологій для першокурсників", date: "18.05.2026", desc: "Основи розгортання та адміністрування базових систем автоматизації в хмарі." },
        { title: "Студенти лабораторії зайняли призове місце", date: "12.05.2026", desc: "Вітаємо команду нашої кафедри з перемогою на Всеукраїнській олімпіаді!" },
        { title: "Оновлення методичних матеріалів", date: "05.05.2026", desc: "Всі інструкції до виконання лабораторних робіт оновлені та завантажені на внутрішній сервер." },
        { title: "Гостьова лекція від провідного архітектора рішень", date: "01.05.2026", desc: "Обговорення трендів розвитку апаратних та програмних комплексів у великих дата-центрах." }
    ];

    const $newsContainer = $('#news-container');

    // Циклом проходимо по масиву новин та рендеримо блоки
    $.each(newsData, function(index, news) {
        const newsHtml = `
            <div class="news-card">
                <div class="news-body">
                    <span class="news-date">${news.date}</span>
                    <h4 class="mt-2 h5 fw-bold text-dark">${news.title}</h4>
                    <p class="text-muted card-text-sm mb-0">${news.desc}</p>
                </div>
            </div>
        `;
        $newsContainer.append(newsHtml);
    });

    // 2. ЕФЕКТИ JQUERY UI ДЛЯ ГАЛЕРЕЇ
    // Додаємо ефект пульсації при наведенні курсору на елементи галереї
    $('.gallery-item').hover(
        function() {
            // Ефект збільшення масштабу зображення засобами CSS, 
            // а через jQuery UI робимо плавний підсвічувальний ефект тіні
            $(this).animate({
                boxShadow: "0 10px 20px rgba(13, 110, 253, 0.3)"
            }, 200);
            $(this).find('img').css('transform', 'scale(1.05)');
        }, 
        function() {
            $(this).animate({
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
            }, 200);
            $(this).find('img').css('transform', 'scale(1)');
        }
    );

    // 3. ПЛАВНИЙ Скрол до розділів меню (Smooth Scroll за допомогою jQuery)
    $('.navbar-nav a, .footer-link').on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            const hash = this.hash;

            $('html, body').animate({
                scrollTop: $(hash).offset().top - 70 // Віднімаємо висоту фіксованої шапки
            }, 800);
        }
    });
});