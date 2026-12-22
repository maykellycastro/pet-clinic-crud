# PetVida

Sistema de uma clínica veterinária com loja: site, área do cliente e painel administrativo com cadastro de clientes, animais, consultas, veterinários, produtos, categorias e pedidos.

**Situação:** front-end pronto. O back-end em PHP e MySQL é a próxima etapa. Até lá, um modo demonstração simula os cadastros no navegador, sem gravar nada.

## Tecnologias

HTML, CSS e JavaScript puro, sem frameworks. Fonte Poppins e ícones do Font Awesome.

## Como abrir

Abra o `index.html` no navegador, ou rode um servidor local na pasta do projeto:

```bash
php -S localhost:8000
```

Na tela de login, `admin@petvida.com.br` abre o painel da clínica. Qualquer outro e-mail abre a área do cliente. A senha pode ser qualquer uma.

## Organização

```
index.html                  Site e carrinho
public/
  termos.html
  admin/                    Login, cadastro, senha e painel da clínica
  cliente/                  Área do cliente
  assets/css/
    componentes.css         Botões, formulários, tabelas e modais dos painéis
  assets/js/
    script.js               Site e carrinho
    menu.js                 Menu lateral no celular
    mascaras.js             Telefone e CPF
    crud.js                 Modais, edição, exclusão, busca e filtro
    demo.js                 Modo demonstração (sai quando o PHP entrar)
```

## Próxima etapa: PHP e MySQL

### Como ligar uma página ao PHP

1. Renomeie a página de `.html` para `.php` e atualize os links que apontam para ela.
2. Procure os comentários `<!-- PHP: ... -->`. Eles marcam onde repetir uma linha da tabela, preencher um `<select>` ou mostrar uma mensagem.
3. Crie o arquivo que está no `action` do formulário. Ele recebe os campos por `$_POST`, grava no banco e volta para a página.
4. Apague da página a linha que carrega o `demo.js`. Enquanto ela existir, o formulário não é enviado.

Nos formulários de cadastro, `id` vazio significa registro novo e `id` preenchido significa edição.

### O que cada formulário envia

Painel da clínica, em `public/admin/`:

| Arquivo a criar | Campos |
| --- | --- |
| `categorias_salvar.php` | `id`, `nome`, `descricao` |
| `clientes_salvar.php` | `id`, `nome`, `email`, `telefone`, `cpf`, `endereco` |
| `animais_salvar.php` | `id`, `nome`, `cliente_id`, `especie`, `raca`, `sexo`, `nascimento`, `peso` |
| `veterinarios_salvar.php` | `id`, `nome`, `crmv`, `especialidade`, `email`, `telefone`, `status` |
| `consultas_salvar.php` | `id`, `animal_id`, `servico`, `veterinario_id`, `data`, `hora`, `status`, `observacoes` |
| `produtos_salvar.php` | `id`, `nome`, `categoria_id`, `preco`, `estoque`, `descricao`, `imagem` |
| `pedidos_salvar.php` | `id`, `status` |
| `*_excluir.php` (um por cadastro, menos pedidos) | `id` |

Conta, em `public/admin/`:

| Arquivo a criar | Campos |
| --- | --- |
| `cadastro_salvar.php` | `nome`, `email`, `telefone`, `cpf`, `senha`, `confirmar_senha`, `termos` |
| `autenticar.php` | `email`, `senha`, `lembrar` |
| `esqueci_senha_enviar.php` | `email` |
| `redefinir_senha_salvar.php` | `token`, `senha`, `confirmar_senha` |

Área do cliente, em `public/cliente/`:

| Arquivo a criar | Campos |
| --- | --- |
| `animal_salvar.php` | `id`, `nome`, `especie`, `sexo`, `raca`, `nascimento`, `peso` |
| `animal_excluir.php` | `id` |
| `agendamento_salvar.php` | `id` (sempre vazio), `animal_id`, `servico`, `data`, `hora`, `observacoes` |
| `agendamento_cancelar.php` | `id` |
| `perfil_salvar.php` | `nome`, `email`, `telefone`, `endereco` |
| `pedido_salvar.php` | `itens`, um JSON com o `id` e a `quantidade` de cada produto |

### Ordem sugerida

1. **Categorias**: só dois campos e nenhuma ligação com outra tabela. É o melhor lugar para fazer o primeiro CRUD completo.
2. **Clientes** e **veterinários**: o mesmo caminho, com mais campos.
3. **Produtos** e **animais**: entram as chaves estrangeiras (`categoria_id`, `cliente_id`) e o `JOIN`.
4. **Consultas**: liga animal e veterinário.
5. **Login e cadastro**: sessão e senha com hash.
6. **Área do cliente**: cada pessoa só pode ver e alterar o que é dela.
7. **Carrinho e pedidos**: um pedido com vários itens.
8. **Dashboard**: contagens do que já está no banco.

### Cuidados

- O JavaScript ajuda quem usa, mas não protege: valide tudo de novo no PHP.
- Use consultas preparadas (`prepare`) no lugar de juntar variáveis no SQL.
- Passe por `htmlspecialchars` tudo o que for do banco para o HTML, inclusive nos atributos `data-*`.
- Guarde a senha com `password_hash`, nunca em texto puro.
- No pedido, busque o preço no banco. O que vem do navegador pode ser alterado.
