// Espera o DOM ser completamente carregado
document.addEventListener('DOMContentLoaded', function() {
    // Funcionalidade da Galeria de Imagens
    configurarGaleria();
    
    // Funcionalidade do Formulário de Contato
    configurarFormularioContato();
    
    // Animação de rolagem suave para links de navegação
    configurarRolagemSuave();
});

/**
 * Configura a funcionalidade da galeria de imagens
 */
function configurarGaleria() {
    // Elementos do DOM
    const itensGaleria = document.querySelectorAll('.item-galeria');
    const modal = document.getElementById('modal');
    const imgAmpliada = document.getElementById('img-ampliada');
    const descricaoModal = document.getElementById('descricao-modal');
    const fecharModal = document.querySelector('.fechar-modal');
    
    // Adiciona evento de clique para cada item da galeria
    itensGaleria.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src;
            const descricao = this.getAttribute('data-descricao');
            
            // Configura o modal com a imagem e descrição
            imgAmpliada.src = imgSrc;
            descricaoModal.textContent = descricao;
            
            // Exibe o modal com animação
            modal.style.display = 'block';
            setTimeout(() => {
                modal.style.opacity = '1';
            }, 10);
        });
    });
    
    // Fecha o modal ao clicar no botão de fechar
    fecharModal.addEventListener('click', fecharModalGaleria);
    
    // Fecha o modal ao clicar fora da imagem
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            fecharModalGaleria();
        }
    });
    
    // Fecha o modal ao pressionar a tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            fecharModalGaleria();
        }
    });
    
    /**
     * Fecha o modal da galeria com animação
     */
    function fecharModalGaleria() {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

/**
 * Configura o formulário de contato
 */
function configurarFormularioContato() {
    const formulario = document.getElementById('formulario-contato');
    const mensagemSucesso = document.getElementById('mensagem-sucesso');
    
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simula o envio do formulário
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            const mensagem = document.getElementById('mensagem').value;
            
            // Validação simples
            if (nome && email && mensagem) {
                // Em um caso real, aqui seria feita uma requisição AJAX para enviar os dados
                console.log('Formulário enviado:', { nome, email, mensagem });
                
                // Limpa o formulário
                formulario.reset();
                
                // Exibe mensagem de sucesso
                mensagemSucesso.classList.remove('escondido');
                
                // Esconde a mensagem após 5 segundos
                setTimeout(() => {
                    mensagemSucesso.classList.add('escondido');
                }, 5000);
            }
        });
    }
}

/**
 * Configura a rolagem suave para links de navegação
 */
function configurarRolagemSuave() {
    const linksNavegacao = document.querySelectorAll('nav a[href^="#"]');
    
    linksNavegacao.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const idAlvo = this.getAttribute('href');
            const elementoAlvo = document.querySelector(idAlvo);
            
            if (elementoAlvo) {
                // Calcula a posição do elemento alvo
                const posicaoAlvo = elementoAlvo.getBoundingClientRect().top + window.pageYOffset;
                
                // Rola suavemente até o elemento
                window.scrollTo({
                    top: posicaoAlvo,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Adiciona efeito de animação ao rolar a página
 */
window.addEventListener('scroll', function() {
    const secoes = document.querySelectorAll('.secao');
    
    secoes.forEach(secao => {
        const posicaoSecao = secao.getBoundingClientRect().top;
        const alturaJanela = window.innerHeight;
        
        // Verifica se a seção está visível na janela
        if (posicaoSecao < alturaJanela * 0.8) {
            secao.style.opacity = '1';
            secao.style.transform = 'translateY(0)';
        }
    });
});

// Inicializa as seções com opacidade 0 para animação
document.addEventListener('DOMContentLoaded', function() {
    const secoes = document.querySelectorAll('.secao');
    
    secoes.forEach(secao => {
        secao.style.opacity = '0';
        secao.style.transform = 'translateY(20px)';
        secao.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Dispara o evento de scroll para animar as seções visíveis inicialmente
    window.dispatchEvent(new Event('scroll'));
});