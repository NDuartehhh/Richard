# Interface ElevenLabs - Texto para Fala

## Descrição

Esta é uma reprodução fiel da interface do ElevenLabs para conversão de texto em fala, desenvolvida com HTML, CSS e JavaScript puro. A interface inclui todas as funcionalidades visuais e interativas da versão original.

## Arquivos Incluídos

- `index.html` - Estrutura principal da página
- `style.css` - Estilos e layout da interface
- `script.js` - Funcionalidades interativas e lógica da aplicação
- `README.md` - Este arquivo de documentação

## Funcionalidades Implementadas

### Layout Principal
- **Header**: Logo ElevenLabs, toggle, título da página e botões de ação
- **Menu Lateral**: Navegação organizada por seções (Plataforma Criativa, Produtos, etc.)
- **Área Central**: Campo de texto, sugestões e indicador de voz
- **Painel de Configurações**: Controles de voz, modelo e estabilidade

### Interatividade
- **Dropdown de Voz**: Seleção entre diferentes vozes disponíveis (Liam, Sophia, Marcus, Ana)
- **Dropdown de Modelo**: Seleção entre modelos de IA (v1, v2, v3)
- **Slider de Estabilidade**: Controle deslizante para ajustar a estabilidade da voz
- **Sugestões de Texto**: Botões com prompts pré-definidos
- **Navegação do Menu**: Seleção de diferentes seções do menu lateral
- **Botões de Ação**: Funcionalidades como adicionar locutor e redefinir valores

### Recursos Visuais
- **Design Responsivo**: Adaptação para diferentes tamanhos de tela
- **Indicadores de Status**: Status online/offline das vozes
- **Card Experimental**: Destaque para recursos em versão beta
- **Badges e Labels**: Identificação visual de recursos especiais
- **Gradientes e Cores**: Fidelidade às cores originais da interface

## Como Usar

### 1. Abrir a Página
Abra o arquivo `index.html` em qualquer navegador web moderno (Chrome, Firefox, Safari, Edge).

### 2. Navegação
- Use o menu lateral para navegar entre diferentes seções
- Clique nos itens do menu para destacá-los (funcionalidade visual)

### 3. Configuração de Voz
- Clique no dropdown "Voz" para selecionar uma voz disponível
- O status (online/offline) é indicado por um ponto colorido
- A voz selecionada aparecerá no indicador da área central

### 4. Configuração de Modelo
- Use o dropdown "Modelo" para escolher entre diferentes versões da IA
- Modelos com badge "alfa" indicam versões experimentais

### 5. Ajuste de Estabilidade
- Use o slider para ajustar a estabilidade entre "Criativo" e "Robusto"
- Clique em "Redefinir valores" para voltar às configurações padrão

### 6. Sugestões de Texto
- Clique em qualquer sugestão para simular a inserção de texto
- O feedback visual aparecerá na área de instruções

## Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Estilos modernos com flexbox, grid e gradientes
- **JavaScript ES6+**: Interatividade e gerenciamento de estado
- **Design Responsivo**: Media queries para adaptação mobile

## Estrutura do Código

### HTML (`index.html`)
- Estrutura semântica com elementos apropriados
- Classes CSS organizadas para facilitar estilização
- IDs únicos para elementos interativos

### CSS (`style.css`)
- Reset CSS para consistência entre navegadores
- Variáveis CSS para cores e espaçamentos
- Layout flexível e responsivo
- Animações e transições suaves

### JavaScript (`script.js`)
- Estado da aplicação centralizado
- Event listeners organizados por funcionalidade
- Simulação de API do ElevenLabs
- Feedback visual para interações do usuário

## Compatibilidade

- **Navegadores**: Chrome 70+, Firefox 65+, Safari 12+, Edge 79+
- **Dispositivos**: Desktop, tablet e mobile
- **Resolução**: Otimizado para 1920x1080, adaptável para outras resoluções

## Notas Técnicas

### Simulação de API
O código inclui uma simulação da API do ElevenLabs para demonstrar como seria a integração real:

```javascript
function simulateTextToSpeech(text, voiceId, modelId, stability) {
    // Simulação da chamada para API
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                success: true,
                audio_url: 'https://example.com/generated-audio.mp3',
                duration: 5.2
            });
        }, 1000);
    });
}
```

### Estado da Aplicação
O estado é gerenciado através de um objeto JavaScript:

```javascript
let appState = {
    selectedVoice: null,
    selectedModel: 'eleven_v3',
    stability: 100,
    currentText: '',
    isPlaying: false
};
```

### Responsividade
A interface se adapta automaticamente para dispositivos móveis:
- Menu lateral se torna vertical
- Painel de configurações se move para baixo
- Grid de sugestões se torna coluna única

## Melhorias Futuras

Para uma implementação completa em produção, considere:

1. **Integração Real com API**: Substituir simulações por chamadas reais
2. **Campo de Texto**: Adicionar textarea para entrada de texto
3. **Player de Áudio**: Implementar reprodução de áudio gerado
4. **Autenticação**: Sistema de login e gerenciamento de usuários
5. **Histórico**: Persistência de conversões anteriores
6. **Temas**: Modo escuro e personalização visual

## Suporte

Esta implementação foi desenvolvida com base nas especificações visuais fornecidas e representa uma reprodução fiel da interface original do ElevenLabs.

Para questões técnicas ou melhorias, consulte o código-fonte nos arquivos incluídos.

