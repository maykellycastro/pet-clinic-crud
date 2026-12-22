/* =================================
   MÁSCARAS
   Use data-mascara="telefone" ou data-mascara="cpf" no input.
================================= */

const mascaras = {

    telefone(valor) {

        valor = valor.replace(/\D/g, "").slice(0, 11);

        if (valor.length > 10) {
            return valor.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
        }

        if (valor.length > 6) {
            return valor.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
        }

        if (valor.length > 2) {
            return valor.replace(/^(\d{2})(\d+)/, "($1) $2");
        }

        return valor;

    },

    cpf(valor) {

        return valor
            .replace(/\D/g, "")
            .slice(0, 11)
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    }

};

document.querySelectorAll("[data-mascara]").forEach(campo => {

    campo.addEventListener("input", () => {
        campo.value = mascaras[campo.dataset.mascara](campo.value);
    });

});
