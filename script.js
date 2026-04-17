












<!-- ========================= -->
<!-- ARQUIVO: script.js       -->
<!-- Controle de navegação    -->
<!-- ========================= -->

// Função para carregar páginas dentro do iframe principal
function carregarPagina(pagina) {
    // Seleciona o iframe pelo ID
    const frame = document.getElementById('framePrincipal');

    // Define o arquivo HTML a ser carregado
    frame.src = pagina;
}
