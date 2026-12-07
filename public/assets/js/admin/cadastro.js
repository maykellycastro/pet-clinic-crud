// Mostrar e ocultar senha
document.querySelectorAll('.toggle-password').forEach(button => {

    button.addEventListener('click', () => {

        const input = document.getElementById(button.dataset.target);

        const isPassword = input.type === 'password';

        input.type = isPassword ? 'text' : 'password';

        button.innerHTML = isPassword
            ? '<i class="fa-regular fa-eye-slash"></i>'
            : '<i class="fa-regular fa-eye"></i>';

    });

});


// Máscara de telefone
const telefone = document.getElementById('telefone');

telefone.addEventListener('input', () => {

    let valor = telefone.value.replace(/\D/g, '').slice(0, 11);

    if (valor.length > 10) {
        valor = valor.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    } else if (valor.length > 6) {
        valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    } else if (valor.length > 2) {
        valor = valor.replace(/^(\d{2})(\d+)/, '($1) $2');
    }

    telefone.value = valor;

});


// Máscara de CPF
const cpf = document.getElementById('cpf');

cpf.addEventListener('input', () => {

    let valor = cpf.value.replace(/\D/g, '').slice(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

    cpf.value = valor;

});


// Validação demonstrativa do formulário
const registerForm = document.getElementById('registerForm');
const formMessage = document.getElementById('formMessage');

registerForm.addEventListener('submit', (event) => {

    event.preventDefault();

    const senha = document.getElementById('senha').value;
    const confirmarSenha = document.getElementById('confirmar_senha').value;

    formMessage.className = 'form-message';

    if (senha.length < 8) {

        formMessage.textContent = 'A senha deve possuir pelo menos 8 caracteres.';
        formMessage.classList.add('error');

        return;

    }

    if (senha !== confirmarSenha) {

        formMessage.textContent = 'As senhas não coincidem.';
        formMessage.classList.add('error');

        return;

    }

    formMessage.textContent = 'Validação concluída! O cadastro será conectado ao banco de dados na próxima etapa.';
    formMessage.classList.add('success');

});
