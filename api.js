/**
 * API de Frases Motivacionais
 * 
 * Uso:
 * 1. Importe este arquivo: <script src="api.js"></script>
 * 2. Chame: obterFraseAleatoria().then(frase => console.log(frase))
 * 
 * Ou use diretamente via fetch:
 * fetch('frases.json')
 *   .then(r => r.json())
 *   .then(frases => {
 *     const frase = frases[Math.floor(Math.random() * frases.length)];
 *     console.log(frase);
 *   })
 */

/**
 * Obtém uma frase motivacional aleatória
 * @returns {Promise<Object>} Objeto com a frase, autor e metadados
 */
async function obterFraseAleatoria() {
    try {
        // Tentar carregar do arquivo JSON
        const response = await fetch('frases.json');
        
        if (!response.ok) {
            throw new Error('Não foi possível carregar frases.json');
        }
        
        const frases = await response.json();
        
        if (!Array.isArray(frases) || frases.length === 0) {
            throw new Error('Nenhuma frase encontrada no arquivo');
        }
        
        // Selecionar frase aleatória
        const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
        
        return fraseAleatoria;
    } catch (error) {
        // Tentar usar localStorage como fallback
        try {
            const frasesSalvas = localStorage.getItem('frases');
            if (frasesSalvas) {
                const frases = JSON.parse(frasesSalvas);
                if (Array.isArray(frases) && frases.length > 0) {
                    return frases[Math.floor(Math.random() * frases.length)];
                }
            }
        } catch (e) {
            // Ignorar erro de localStorage
        }
        
        throw error;
    }
}

/**
 * Obtém todas as frases
 * @returns {Promise<Array>} Array com todas as frases
 */
async function obterTodasFrases() {
    try {
        const response = await fetch('frases.json');
        
        if (!response.ok) {
            throw new Error('Não foi possível carregar frases.json');
        }
        
        return await response.json();
    } catch (error) {
        // Tentar usar localStorage como fallback
        try {
            const frasesSalvas = localStorage.getItem('frases');
            if (frasesSalvas) {
                return JSON.parse(frasesSalvas);
            }
        } catch (e) {
            // Ignorar erro de localStorage
        }
        
        throw error;
    }
}

// Se estiver em um ambiente Node.js (para testes)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        obterFraseAleatoria,
        obterTodasFrases
    };
}

