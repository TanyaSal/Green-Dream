const initSiteHeader = () => {
    const menu = document.querySelector("[data-site-menu]");
    const toggle = document.querySelector("[data-menu-toggle]");

    if (!menu || !toggle) return;

    const setMenuState = (isOpen) => {
        menu.classList.toggle("open", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
    };

    toggle.addEventListener("click", () => {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        setMenuState(!isOpen);
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuState(false));
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            setMenuState(false);
        }
    });
};

const ensureJoinModal = () => {
    const existingModal = document.getElementById("joinModal");
    if (existingModal) return existingModal;

    const modal = document.createElement("div");
    modal.id = "joinModal";
    modal.className = "join-modal";
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
        <div class="join-modal-content" role="dialog" aria-modal="true" aria-labelledby="joinModalTitle">
            <button class="join-modal-close" type="button" aria-label="Закрыть форму">&times;</button>
            <h2 id="joinModalTitle" class="join-modal-title">Стать волонтером Green Dream</h2>
            <p class="join-modal-subtitle">Расскажите, чем хотите помогать, и мы свяжемся с вами.</p>
            <form class="join-form" id="joinForm">
                <div class="join-grid">
                    <label class="join-field">
                        <span>Имя и фамилия</span>
                        <input type="text" name="fullName" placeholder="Иван Иванов" required />
                    </label>
                    <label class="join-field">
                        <span>Email</span>
                        <input type="email" name="email" placeholder="example@mail.com" required />
                    </label>
                </div>

                <label class="join-field">
                    <span>Телефон</span>
                    <input type="tel" name="phone" placeholder="+7 (900) 000-00-00" />
                </label>

                <label class="join-field">
                    <span>Тип помощи</span>
                    <select name="helpType" required>
                        <option value="" disabled selected>Выберите направление</option>
                        <option value="field">Выезды и офлайн-акции</option>
                        <option value="education">Эко-просвещение и мероприятия</option>
                        <option value="media">Контент, дизайн, SMM</option>
                        <option value="donation">Партнерская или ресурсная помощь</option>
                        <option value="other">Другое</option>
                    </select>
                </label>

                <label class="join-field">
                    <span>Формат участия</span>
                    <select name="participation" required>
                        <option value="" disabled selected>Выберите формат</option>
                        <option value="once">Разовые активности</option>
                        <option value="weekly">Регулярно (раз в неделю)</option>
                        <option value="monthly">Регулярно (раз в месяц)</option>
                        <option value="remote">Только удаленно</option>
                    </select>
                </label>

                <label class="join-field">
                    <span>Почему хотите присоединиться</span>
                    <textarea name="message" rows="4" placeholder="Коротко расскажите о мотивации и опыте"></textarea>
                </label>

                <label class="join-consent">
                    <input type="checkbox" name="consent" required />
                    <span>Согласен(а) на обработку персональных данных и получение обратной связи.</span>
                </label>

                <button class="join-submit" type="submit">Отправить заявку</button>
            </form>
        </div>
    `;

    document.body.appendChild(modal);
    return modal;
};

const initJoinModal = () => {
    const modal = ensureJoinModal();
    const closeBtn = modal.querySelector(".join-modal-close");
    const form = modal.querySelector("#joinForm");
    const openTriggers = document.querySelectorAll("[data-open-join]");

    const openModal = (event) => {
        if (event) event.preventDefault();
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("join-modal-open");
    };

    const closeModal = () => {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("join-modal-open");
    };

    openTriggers.forEach((trigger) => {
        trigger.addEventListener("click", openModal);
    });

    closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("active")) {
            closeModal();
        }
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(form);
        const payload = Object.fromEntries(formData.entries());
        payload.consent = formData.get("consent") === "on";

        console.log("Заявка волонтера:", payload);
        alert("Спасибо! Мы получили вашу заявку и скоро свяжемся с вами.");
        form.reset();
        closeModal();
    });
};

document.addEventListener("DOMContentLoaded", () => {
    initSiteHeader();
    initJoinModal();
});
