// Script para o Meow Café
document.addEventListener('DOMContentLoaded', () => {
    console.log('Meow Café carregado com sucesso! 🐾');

    // Exemplo de manipulação do formulário de reserva
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Obrigado pelo seu interesse! Esta é uma demonstração, mas em breve entraremos em contato.');
        });
    }
});
