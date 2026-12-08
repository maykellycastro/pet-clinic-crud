
document.addEventListener("DOMContentLoaded", () => {

    // DADOS DEMONSTRATIVOS
    let pets = [
        {
            id: 1,
            name: "Thor",
            species: "Cachorro",
            breed: "Golden Retriever",
            sex: "Macho",
            birth: "2022-05-10",
            weight: "12"
        },
        {
            id: 2,
            name: "Luna",
            species: "Gato",
            breed: "Siamês",
            sex: "Fêmea",
            birth: "2023-02-15",
            weight: "4"
        }
    ];

    let appointments = [
        {
            id: 1,
            petId: 1,
            service: "Consulta veterinária",
            date: "2026-12-15",
            time: "09:00",
            status: "Pendente",
            notes: ""
        },
        {
            id: 2,
            petId: 2,
            service: "Vacinação",
            date: "2026-11-20",
            time: "14:00",
            status: "Realizada",
            notes: ""
        }
    ];

    let nextPetId = 3;
    let nextAppointmentId = 3;

    const $ = (selector) => document.querySelector(selector);

    // NAVEGAÇÃO
    const menuLinks = document.querySelectorAll(".menu-link");
    const sections = document.querySelectorAll(".content-section");

    function showSection(sectionId) {
        if (!document.getElementById(sectionId)) return;

        sections.forEach(section => {
            section.classList.toggle("active", section.id === sectionId);
        });

        menuLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.dataset.section === sectionId
            );
        });

        const titles = {
            inicio: "Início",
            animais: "Meus animais",
            agendamentos: "Agendamentos",
            perfil: "Meu perfil"
        };

        $("#page-title").textContent = titles[sectionId];
        history.replaceState(null, "", `#${sectionId}`);

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    menuLinks.forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();
            showSection(link.dataset.section);
        });
    });

    document.querySelectorAll("[data-go]").forEach(button => {
        button.addEventListener("click", () => {
            showSection(button.dataset.go);
        });
    });

    const initialSection = location.hash.replace("#", "");
    showSection(
        document.getElementById(initialSection)
            ? initialSection
            : "inicio"
    );

    // MODAIS
    function openModal(id) {
        document.getElementById(id).classList.add("show");
    }

    function closeModal(id) {
        document.getElementById(id).classList.remove("show");
    }

    document.querySelectorAll("[data-close]").forEach(button => {
        button.addEventListener("click", () => {
            closeModal(button.dataset.close);
        });
    });

    document.querySelectorAll(".modal-overlay").forEach(modal => {
        modal.addEventListener("click", event => {
            if (event.target === modal) {
                modal.classList.remove("show");
            }
        });
    });

    // FUNÇÕES AUXILIARES
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    function getPet(id) {
        return pets.find(pet => pet.id === Number(id));
    }

    function getPetEmoji(pet) {
        if (!pet) return "🐾";
        return pet.species === "Gato" ? "🐱" :
            pet.species === "Cachorro" ? "🐶" : "🐾";
    }

    function formatDate(date) {
        if (!date) return "Não informada";

        const [year, month, day] = date.split("-");
        return `${day}/${month}/${year}`;
    }

    function getStatusClass(status) {
        return {
            "Pendente": "pendente",
            "Confirmada": "confirmada",
            "Realizada": "realizada",
            "Cancelada": "cancelada"
        }[status] || "pendente";
    }

    function showEmpty(message) {
        return `<div class="empty-state">${message}</div>`;
    }

    // RENDERIZAR ANIMAIS
    function renderPets() {
        const grid = $("#pets-grid");
        const homePets = $("#home-pets");

        $("#total-pets").textContent = pets.length;

        if (pets.length === 0) {
            grid.innerHTML = showEmpty("Você ainda não cadastrou nenhum animal.");
            homePets.innerHTML = showEmpty("Nenhum animal cadastrado.");
        } else {
            grid.innerHTML = pets.map(pet => `
                <article class="pet-card">
                    <div class="pet-avatar">${getPetEmoji(pet)}</div>

                    <h3>${escapeHTML(pet.name)}</h3>
                    <p>${escapeHTML(pet.species)} • ${escapeHTML(pet.breed || "Raça não informada")}</p>

                    <div class="pet-details">
                        <div><strong>Sexo:</strong> ${escapeHTML(pet.sex)}</div>
                        <div><strong>Nascimento:</strong> ${formatDate(pet.birth)}</div>
                        <div><strong>Peso:</strong> ${escapeHTML(pet.weight || "Não informado")} kg</div>
                    </div>

                    <button class="btn-outline edit-pet" data-id="${pet.id}">
                        Editar informações
                    </button>
                </article>
            `).join("");

            homePets.innerHTML = pets.slice(0, 4).map(pet => `
                <div class="pet-row">
                    <div class="pet-avatar">${getPetEmoji(pet)}</div>
                    <div class="pet-info">
                        <strong>${escapeHTML(pet.name)}</strong>
                        <small>${escapeHTML(pet.species)} • ${escapeHTML(pet.breed || "Sem raça definida")}</small>
                    </div>
                </div>
            `).join("");
        }

        updatePetSelect();
    }

    // CADASTRAR E EDITAR ANIMAIS
    function resetPetForm() {
        $("#pet-form").reset();
        $("#pet-id").value = "";
        $("#pet-modal-title").textContent = "Cadastrar animal";
    }

    $("#add-pet-btn").addEventListener("click", () => {
        resetPetForm();
        openModal("pet-modal");
    });

    $("#pets-grid").addEventListener("click", event => {
        const button = event.target.closest(".edit-pet");
        if (!button) return;

        const pet = getPet(button.dataset.id);
        if (!pet) return;

        $("#pet-id").value = pet.id;
        $("#pet-name").value = pet.name;
        $("#pet-species").value = pet.species;
        $("#pet-breed").value = pet.breed;
        $("#pet-sex").value = pet.sex;
        $("#pet-birth").value = pet.birth;
        $("#pet-weight").value = pet.weight;

        $("#pet-modal-title").textContent = "Editar animal";
        openModal("pet-modal");
    });

    $("#pet-form").addEventListener("submit", event => {
        event.preventDefault();

        const id = $("#pet-id").value;

        const petData = {
            name: $("#pet-name").value.trim(),
            species: $("#pet-species").value,
            breed: $("#pet-breed").value.trim(),
            sex: $("#pet-sex").value,
            birth: $("#pet-birth").value,
            weight: $("#pet-weight").value
        };

        if (!petData.name) return;

        if (id) {
            const index = pets.findIndex(pet => pet.id === Number(id));

            if (index !== -1) {
                pets[index] = { ...pets[index], ...petData };
            }
        } else {
            pets.push({
                id: nextPetId++,
                ...petData
            });
        }

        closeModal("pet-modal");
        resetPetForm();
        renderAll();

        alert("Animal salvo com sucesso!");
    });

    // ATUALIZAR SELECT DE ANIMAIS NO AGENDAMENTO
    function updatePetSelect() {
        const select = $("#appointment-pet");

        select.innerHTML = `
            <option value="">Escolha um animal</option>
            ${pets.map(pet => `
                <option value="${pet.id}">
                    ${escapeHTML(pet.name)} - ${escapeHTML(pet.species)}
                </option>
            `).join("")}
        `;

        $("#add-appointment-btn").disabled = pets.length === 0;
    }

    // AGENDAMENTOS
    function renderAppointments() {
        const table = $("#appointments-table");
        const home = $("#home-appointments");

        const sorted = [...appointments].sort((a, b) => {
            return new Date(a.date + "T" + a.time) -
                new Date(b.date + "T" + b.time);
        });

        const completed = appointments.filter(a => a.status === "Realizada").length;
        const pending = appointments.filter(a => a.status === "Pendente").length;
        const confirmed = appointments.filter(a => a.status === "Confirmada").length;

        $("#total-appointments").textContent = appointments.length;
        $("#completed-appointments").textContent = completed;

        $("#appointment-all").textContent = appointments.length;
        $("#appointment-pending").textContent = pending;
        $("#appointment-confirmed").textContent = confirmed;
        $("#appointment-done").textContent = completed;

        if (sorted.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="5">${showEmpty("Você ainda não possui agendamentos.")}</td>
                </tr>
            `;

            home.innerHTML = showEmpty("Nenhum agendamento encontrado.");
            return;
        }

        table.innerHTML = sorted.map(item => {
            const pet = getPet(item.petId);

            return `
                <tr>
                    <td>${escapeHTML(pet?.name || "Animal não encontrado")}</td>
                    <td>${escapeHTML(item.service)}</td>
                    <td>${formatDate(item.date)}</td>
                    <td>${escapeHTML(item.time)}</td>
                    <td>
                        <span class="status ${getStatusClass(item.status)}">
                            ${escapeHTML(item.status)}
                        </span>
                    </td>
                </tr>
            `;
        }).join("");

        const upcoming = sorted.filter(item =>
            item.status === "Pendente" || item.status === "Confirmada"
        ).slice(0, 3);

        home.innerHTML = upcoming.length
            ? upcoming.map(item => {
                const pet = getPet(item.petId);

                return `
                    <div class="appointment-box">
                        <strong>${escapeHTML(item.service)} - ${escapeHTML(pet?.name || "Animal")}</strong>
                        <small>${formatDate(item.date)} às ${escapeHTML(item.time)}</small>
                        <span class="status ${getStatusClass(item.status)}">
                            ${escapeHTML(item.status)}
                        </span>
                    </div>
                `;
            }).join("")
            : showEmpty("Você não possui consultas futuras pendentes ou confirmadas.");
    }

    // NOVO AGENDAMENTO
    $("#add-appointment-btn").addEventListener("click", () => {
        if (pets.length === 0) {
            alert("Cadastre um animal antes de solicitar um agendamento.");
            showSection("animais");
            return;
        }

        $("#appointment-form").reset();

        const today = new Date();
        const localToday = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        $("#appointment-date").min = localToday;

        openModal("appointment-modal");
    });

    $("#appointment-form").addEventListener("submit", event => {
        event.preventDefault();

        const petId = Number($("#appointment-pet").value);
        const date = $("#appointment-date").value;
        const time = $("#appointment-time").value;

        if (!getPet(petId)) {
            alert("Selecione um animal válido.");
            return;
        }

        const requestedDate = new Date(`${date}T${time}`);
        if (requestedDate <= new Date()) {
            alert("Escolha uma data e horário futuros.");
            return;
        }

        appointments.push({
            id: nextAppointmentId++,
            petId,
            service: $("#appointment-service").value,
            date,
            time,
            status: "Pendente",
            notes: $("#appointment-notes").value.trim()
        });

        closeModal("appointment-modal");
        renderAll();
        showSection("agendamentos");

        alert("Solicitação de agendamento realizada com sucesso!");
    });

    // PERFIL
    $("#profile-form").addEventListener("submit", event => {
        event.preventDefault();

        const name = $("#profile-fullname").value.trim();

        if (!name) {
            alert("Informe seu nome.");
            return;
        }

        $("#profile-name").textContent = name;

        const initials = name.split(/\s+/)
            .slice(0, 2)
            .map(part => part[0])
            .join("")
            .toUpperCase();

        document.querySelectorAll(".top-avatar, .user-avatar, .profile-avatar")
            .forEach(element => {
                element.textContent = initials;
            });

        $(".sidebar-user strong").textContent = name;

        alert("Seus dados foram atualizados!");
    });

    // ATUALIZAÇÃO GERAL
    function renderAll() {
        renderPets();
        renderAppointments();
    }

    renderAll();

});
