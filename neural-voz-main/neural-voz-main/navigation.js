// Sistema de navegação básico
document.addEventListener('DOMContentLoaded', function() {
    const sidebarItems = document.querySelectorAll('.sidebar-item[data-page]');
    const mainContent = document.getElementById('mainContent');
    const settingsPanel = document.querySelector('.settings-panel');
    const originalContent = mainContent.innerHTML;
    const originalSettings = settingsPanel.innerHTML;
    
    const v3Card = `
        <div class="experimental-card">
            <button class="close-btn">×</button>
            <div class="card-content">
                <div class="card-icon">V3</div>
                <div class="card-text">
                    <h4>Experimente o Voice Design para v3</h4>
                    <p>Crie vozes expressivas para o modelo Eleven v3 de Text to Speech</p>
                </div>
            </div>
        </div>
    `;
    
    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            sidebarItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            const pageKey = this.getAttribute('data-page');
            
            if (pageKey === 'modificador-de-voz') {
                showVoiceModifier();
            } else if (pageKey === 'efeitos-sonoros') {
                showSoundEffects();
            } else if (pageKey === 'isolador-de-voz') {
                showVoiceIsolator();
            } else if (pageKey === 'estudio') {
                showStudio();
            } else if (pageKey === 'desenvolvedores') {
                showDevelopers();
            } else if (pageKey === 'inicio') {
                showInicio();
            } else if (pageKey === 'vozes') {
                showVozes();
            } else if (pageKey === 'musica') {
                showMusica();
            } else if (pageKey === 'texto-para-fala') {
                mainContent.innerHTML = originalContent;
                settingsPanel.innerHTML = originalSettings;
            } else {
                const title = pageKey.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                mainContent.innerHTML = `
                    <div style="padding: 40px; text-align: center;">
                        <h2>${title}</h2>
                        <p>Página em desenvolvimento</p>
                    </div>
                `;
                showDefaultSettings();
            }
        });
    });
    
    function showVoiceModifier() {
        mainContent.innerHTML = `
            <div style="padding: 40px; text-align: center;">
                <h2>Modificador de Voz</h2>
                <p>Ajuste e personalize características da voz usando os controles na sidebar direita</p>
                <div style="margin-top: 20px;">
                    <button class="back-btn" style="background: #3182ce; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">Voltar ao Texto para Fala</button>
                </div>
            </div>
        `;
        
        settingsPanel.innerHTML = `
            <div class="settings-header">
                <button class="settings-tab active">Configurações</button>
                <button class="settings-tab">Histórico</button>
            </div>

            ${v3Card}

            <div class="settings-section">
                <label class="settings-label">Voz</label>
                <div class="dropdown">
                    <button class="dropdown-btn">
                        <span class="voice-indicator-small"></span>
                        <span>Selecione uma voz</span>
                        <span class="dropdown-arrow">▼</span>
                    </button>
                </div>
            </div>

            <div class="settings-section">
                <label class="settings-label">Modelo</label>
                <div class="dropdown">
                    <button class="dropdown-btn">
                        <span>Selecione um modelo</span>
                        <span class="dropdown-arrow">▼</span>
                    </button>
                </div>
            </div>

            <div class="settings-section">
                <label class="settings-label">Estabilidade</label>
                <div style="margin-bottom: 8px;">
                    <input type="range" id="stability" min="0" max="100" value="50" style="width: 100%;">
                </div>
                <div style="font-size: 12px; color: #666; text-align: center;">
                    <span id="stabilityValue">50%</span>
                </div>
            </div>

            <div class="settings-section">
                <label class="settings-label">Similaridade</label>
                <div style="margin-bottom: 8px;">
                    <input type="range" id="similarity" min="0" max="100" value="75" style="width: 100%;">
                </div>
                <div style="font-size: 12px; color: #666; text-align: center;">
                    <span id="similarityValue">75%</span>
                </div>
            </div>

            <div class="settings-section">
                <label class="settings-label">Exagero de Estilo</label>
                <div style="margin-bottom: 8px;">
                    <input type="range" id="styleExaggeration" min="0" max="100" value="25" style="width: 100%;">
                </div>
                <div style="font-size: 12px; color: #666; text-align: center;">
                    <span id="styleValue">25%</span>
                </div>
            </div>

            <div class="settings-section">
                <label class="settings-label">Remover Ruído de Fundo</label>
                <div style="margin-bottom: 8px;">
                    <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                        <input type="checkbox" id="noiseRemoval" style="margin: 0;">
                        <span style="font-size: 14px;">Ativar remoção de ruído</span>
                    </label>
                </div>
            </div>

            <div class="settings-section">
                <button id="resetSettings" class="reset-btn" style="width: 100%; background: #f7fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; cursor: pointer; font-size: 14px;">
                    <i class="fas fa-redo" style="margin-right: 8px;"></i>
                    Redefinir Padrões
                </button>
            </div>
        `;
        
        setupVoiceModifierControls();
        setupBackButton();
    }

    function showSoundEffects() {
        mainContent.innerHTML = `
            <div style="padding: 40px; text-align: center;">
                <h2>Efeitos Sonoros</h2>
                <p>Adicione efeitos aos seus áudios</p>
            </div>
        `;
        
        settingsPanel.innerHTML = `
            <div class="settings-header">
                <button class="settings-tab active">Configurações</button>
                <button class="settings-tab">Histórico</button>
            </div>

            ${v3Card}
        `;
    }

    function showVoiceIsolator() {
        mainContent.innerHTML = `
            <div style="padding: 20px;">
                <h1 style="font-size: 28px; margin-bottom: 16px;">Isolador de Voz</h1>
                <p style="color: #666; margin-bottom: 32px;">Experimente as soluções da nossa tecnologia inovadora para oferecer fala isolada e cristalina em qualquer ambiente.</p>
                
                <div class="upload-zone" style="border: 2px dashed #ccc; border-radius: 12px; padding: 40px; text-align: center; margin-bottom: 24px; background: #f9f9f9;">
                    <i class="fas fa-cloud-upload-alt" style="font-size: 48px; color: #999; margin-bottom: 16px;"></i>
                    <p style="font-size: 18px; margin-bottom: 8px;">Arraste e solte um arquivo de áudio</p>
                    <p style="color: #666; font-size: 14px;">Arquivo de áudio de até 500mb</p>
                </div>
                
                <div class="action-buttons" style="display: flex; gap: 16px; justify-content: center; margin-bottom: 32px;">
                    <button class="upload-btn" style="background: #3182ce; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 8px;">
                        <i class="fas fa-upload"></i>
                        Enviar áudio
                    </button>
                    <button class="record-btn" style="background: #f7fafc; border: 1px solid #e2e8f0; padding: 12px 24px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 8px;">
                        <i class="fas fa-microphone"></i>
                        Gravar áudio
                    </button>
                </div>
                
                <div style="text-align: center;">
                    <button class="demo-btn" style="background: #667eea; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px;">
                        <i class="fas fa-play"></i>
                        Assistir demonstração
                    </button>
                </div>
            </div>
        `;
        
        settingsPanel.innerHTML = `
            <div class="settings-header">
                <button class="settings-tab active">Configurações</button>
                <button class="settings-tab">Histórico</button>
            </div>

            ${v3Card}
        `;
    }

    function showStudio() {
        mainContent.innerHTML = `
            <div style="padding: 20px;">
                <div class="studio-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px;">
                    <h1 style="font-size: 28px; margin: 0;">Estúdio</h1>
                    <div style="display: flex; gap: 8px;">
                        <button class="nav-btn" style="background: #f7fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 12px; cursor: pointer;">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <button class="nav-btn" style="background: #f7fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 8px 12px; cursor: pointer;">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                    </div>
                </div>
                
                <div class="creation-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; margin-bottom: 32px;">
                    <button class="action-card" style="background: #f7fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; cursor: pointer; text-align: center; transition: all 0.2s;">
                        <i class="fas fa-plus" style="font-size: 24px; color: #666; margin-bottom: 8px;"></i>
                        <div style="font-size: 14px; color: #333;">Começar do zero</div>
                    </button>
                    <button class="action-card" style="background: #f7fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; cursor: pointer; text-align: center; transition: all 0.2s;">
                        <i class="fas fa-book" style="font-size: 24px; color: #666; margin-bottom: 8px;"></i>
                        <div style="font-size: 14px; color: #333;">Criar um audiolivro</div>
                    </button>
                    <button class="action-card" style="background: #f7fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; cursor: pointer; text-align: center; transition: all 0.2s;">
                        <i class="fas fa-microphone" style="font-size: 24px; color: #666; margin-bottom: 8px;"></i>
                        <div style="font-size: 14px; color: #333;">Criar uma locução</div>
                    </button>
                    <button class="action-card" style="background: #f7fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; cursor: pointer; text-align: center; transition: all 0.2s;">
                        <i class="fas fa-music" style="font-size: 24px; color: #666; margin-bottom: 8px;"></i>
                        <div style="font-size: 14px; color: #333;">Vídeo para música</div>
                    </button>
                    <button class="action-card" style="background: #f7fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; cursor: pointer; text-align: center; transition: all 0.2s;">
                        <i class="fas fa-podcast" style="font-size: 24px; color: #666; margin-bottom: 8px;"></i>
                        <div style="font-size: 14px; color: #333;">Criar um podcast</div>
                    </button>
                    <button class="action-card" style="background: #f7fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; cursor: pointer; text-align: center; transition: all 0.2s;">
                        <i class="fas fa-upload" style="font-size: 24px; color: #666; margin-bottom: 8px;"></i>
                        <div style="font-size: 14px; color: #333;">Import</div>
                    </button>
                </div>
                
                <div class="search-section" style="margin-bottom: 24px;">
                    <div style="position: relative; max-width: 400px;">
                        <i class="fas fa-search" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #999;"></i>
                        <input type="search" placeholder="Buscar projetos..." style="width: 100%; padding: 12px 12px 12px 40px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 14px;">
                    </div>
                </div>
                
                <div class="empty-state" style="text-align: center; padding: 40px; color: #666;">
                    <i class="fas fa-folder-open" style="font-size: 48px; margin-bottom: 16px; opacity: 0.5;"></i>
                    <h3 style="margin-bottom: 8px;">Nenhum projeto encontrado</h3>
                    <p>Comece criando seu primeiro projeto no estúdio</p>
                </div>
            </div>
        `;
        
        settingsPanel.innerHTML = `
            <div class="settings-header">
                <button class="settings-tab active">Configurações</button>
                <button class="settings-tab">Histórico</button>
            </div>

            ${v3Card}
        `;
    }

    function showMusica() {
        mainContent.innerHTML = `
            <div style="padding: 40px; text-align: center; min-height: 80vh; display: flex; flex-direction: column; justify-content: center;">
                <div style="margin-bottom: 40px;">
                    <h1 style="font-size: 36px; font-weight: 600; margin-bottom: 8px; color: #1a202c;">ElevenMusic</h1>
                    <p style="font-size: 20px; color: #64748b;">Comece sua jornada musical.</p>
                </div>
                
                <div style="max-width: 600px; margin: 0 auto; width: 100%;">
                    <div style="margin-bottom: 24px;">
                        <input type="text" id="musicInput" placeholder="Escreva sua música..." style="width: 100%; padding: 16px; font-size: 18px; border-radius: 12px; border: 1px solid #e2e8f0; outline: none; transition: border-color 0.2s;">
                    </div>
                    
                    <div style="display: flex; gap: 16px; justify-content: center; margin-bottom: 24px;">
                        <span class="music-option" style="padding: 12px 16px; background: #f8fafc; border-radius: 8px; cursor: pointer; transition: all 0.2s; border: 1px solid #e2e8f0;">2</span>
                        <span class="music-option" style="padding: 12px 16px; background: #f8fafc; border-radius: 8px; cursor: pointer; transition: all 0.2s; border: 1px solid #e2e8f0;">Auto</span>
                    </div>
                    
                    <button id="generateMusicBtn" style="background: #3b82f6; color: white; padding: 16px 32px; font-size: 18px; border: none; border-radius: 12px; cursor: pointer; transition: all 0.2s; margin-bottom: 32px;">Gerar</button>
                </div>
                
                <div style="margin-bottom: 32px; color: #64748b;">
                    <p style="margin-bottom: 8px;">9197 créditos restantes</p>
                    <p>Para download e uso comercial amplo, <a href="#" style="color: #3b82f6; text-decoration: none;">faça um upgrade para um plano pago</a>.</p>
                </div>
                
                <div style="background: #ffffff; padding: 24px; border-radius: 12px; border: 1px solid #e2e8f0; max-width: 600px; margin: 0 auto;">
                    <h3 style="font-size: 18px; font-weight: 600; margin-bottom: 12px; color: #1a202c;">Projetos recentes</h3>
                    <p style="color: #64748b; margin-bottom: 16px;">Envie um prompt para começar seu primeiro projeto.</p>
                    <a href="#" style="color: #3b82f6; text-decoration: none; font-size: 16px;">Mostrar mais</a>
                </div>
                
                <div style="text-align: center; margin-top: 40px; color: #94a3b8; font-size: 14px;">
                    <p>&copy; 2025 ElevenMusic - Ricardo Temístocles</p>
                </div>
            </div>
        `;
        
        settingsPanel.innerHTML = `
            <div class="settings-header">
                <button class="settings-tab active">Configurações</button>
                <button class="settings-tab">Histórico</button>
            </div>

            ${v3Card}
        `;
        
        setupMusicaControls();
    }

    function showVozes() {
        mainContent.innerHTML = `
            <div style="padding: 20px;">
                <div style="background: #ffffff; padding: 16px; border-bottom: 1px solid #e2e8f0; margin-bottom: 24px; border-radius: 12px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <ul style="list-style: none; display: flex; gap: 24px; margin: 0; padding: 0;">
                            <li><a href="#" style="text-decoration: none; color: #3b82f6; font-weight: 500;">Explorar</a></li>
                            <li><a href="#" style="text-decoration: none; color: #64748b;">Minhas Vozes</a></li>
                            <li><a href="#" style="text-decoration: none; color: #64748b;">Vozes Padrão</a></li>
                            <li><a href="#" style="text-decoration: none; color: #64748b;">Coleções</a></li>
                        </ul>
                        <div style="display: flex; align-items: center; gap: 16px;">
                            <input type="search" placeholder="Buscar vozes na biblioteca" style="padding: 10px 16px; border: 1px solid #e2e8f0; border-radius: 8px; width: 250px; font-size: 14px;">
                            <button style="background: #3b82f6; color: white; padding: 10px 20px; border: none; border-radius: 8px; cursor: pointer; font-weight: 500;">Criar ou Clonar uma Voz</button>
                        </div>
                    </div>
                </div>
                
                <section style="margin-bottom: 32px;">
                    <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 16px; color: #1a202c;">Vozes em Alta</h2>
                    <div style="display: flex; gap: 16px; overflow-x: auto; padding-bottom: 8px;">
                        <div class="voice-card" style="background: #ffffff; padding: 20px; border-radius: 12px; min-width: 200px; text-align: center; border: 1px solid #e2e8f0; cursor: pointer; transition: all 0.2s;">Dallin - Contador de histórias</div>
                        <div class="voice-card" style="background: #ffffff; padding: 20px; border-radius: 12px; min-width: 200px; text-align: center; border: 1px solid #e2e8f0; cursor: pointer; transition: all 0.2s;">Adão</div>
                        <div class="voice-card" style="background: #ffffff; padding: 20px; border-radius: 12px; min-width: 200px; text-align: center; border: 1px solid #e2e8f0; cursor: pointer; transition: all 0.2s;">Knox Dark 2</div>
                        <div class="voice-card" style="background: #ffffff; padding: 20px; border-radius: 12px; min-width: 200px; text-align: center; border: 1px solid #e2e8f0; cursor: pointer; transition: all 0.2s;">Benjamin - Profundo, Quente, Calmo</div>
                    </div>
                </section>
                
                <section style="margin-bottom: 32px;">
                    <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 16px; color: #1a202c;">Selecionado para o seu caso de uso</h2>
                    <div style="display: flex; gap: 16px; overflow-x: auto; padding-bottom: 8px;">
                        <div class="selection-card" style="background: #ffffff; padding: 20px; border-radius: 12px; min-width: 200px; text-align: center; border: 1px solid #e2e8f0; cursor: pointer; transition: all 0.2s;">Melhores vozes para Eleven v3</div>
                        <div class="selection-card" style="background: #ffffff; padding: 20px; border-radius: 12px; min-width: 200px; text-align: center; border: 1px solid #e2e8f0; cursor: pointer; transition: all 0.2s;">Burt Reynolds ícone de Hollywood</div>
                        <div class="selection-card" style="background: #ffffff; padding: 20px; border-radius: 12px; min-width: 200px; text-align: center; border: 1px solid #e2e8f0; cursor: pointer; transition: all 0.2s;">Vozes conversacionais com qualidade de estúdio</div>
                    </div>
                </section>
                
                <section style="margin-bottom: 32px;">
                    <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 16px; color: #1a202c;">Destaque Semanal - Vozes dos Personagens</h2>
                    <div style="display: flex; gap: 16px; overflow-x: auto; padding-bottom: 8px;">
                        <div class="highlight-card" style="background: #ffffff; padding: 20px; border-radius: 12px; min-width: 200px; text-align: center; border: 1px solid #e2e8f0; cursor: pointer; transition: all 0.2s;">Jogos - Unreal Tonemanagement 2003</div>
                        <div class="highlight-card" style="background: #ffffff; padding: 20px; border-radius: 12px; min-width: 200px; text-align: center; border: 1px solid #e2e8f0; cursor: pointer; transition: all 0.2s;">kuon</div>
                        <div class="highlight-card" style="background: #ffffff; padding: 20px; border-radius: 12px; min-width: 200px; text-align: center; border: 1px solid #e2e8f0; cursor: pointer; transition: all 0.2s;">Voz de vilão masculino</div>
                    </div>
                </section>
                
                <div style="text-align: center; padding: 16px; background: #ffffff; border-top: 1px solid #e2e8f0; margin-top: 32px; border-radius: 12px;">
                    <p style="margin: 0; color: #64748b;">© 2025 Criado por Ricardo Temístocles - ElevenLabs Team</p>
                </div>
            </div>
        `;
        
        settingsPanel.innerHTML = `
            <div class="settings-header">
                <button class="settings-tab active">Configurações</button>
                <button class="settings-tab">Histórico</button>
            </div>

            ${v3Card}
        `;
        
        setupVozesControls();
    }

    function showInicio() {
        mainContent.innerHTML = `
            <div style="padding: 20px; background: #f4f4f9; min-height: 100vh;">
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; display: flex; justify-content: space-between; align-items: center; color: white; border-radius: 12px; margin-bottom: 24px;">
                    <div>
                        <h1 style="font-size: 24px; margin: 0;">Painel do Programador</h1>
                    </div>
                    <div>
                        <p style="margin: 0;">Boa tarde, <span>Ricardo Temístocles</span></p>
                    </div>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 20px; margin-bottom: 20px;">
                    <div style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); text-align: center;">
                        <h3 style="font-size: 18px; margin-bottom: 10px;">Fala instantânea</h3>
                        <button class="inicio-btn" style="background: #4CAF50; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 5px;">Iniciar</button>
                    </div>
                    <div style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); text-align: center;">
                        <h3 style="font-size: 18px; margin-bottom: 10px;">Editor de Código</h3>
                        <button class="inicio-btn" style="background: #4CAF50; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 5px;">Abrir</button>
                    </div>
                    <div style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); text-align: center;">
                        <h3 style="font-size: 18px; margin-bottom: 10px;">Repositórios</h3>
                        <button class="inicio-btn" style="background: #4CAF50; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 5px;">Visualizar</button>
                    </div>
                    <div style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); text-align: center;">
                        <h3 style="font-size: 18px; margin-bottom: 10px;">Compilador</h3>
                        <button class="inicio-btn" style="background: #4CAF50; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 5px;">Executar</button>
                    </div>
                </div>
                
                <div style="background: #ffffff; padding: 24px; border-radius: 12px; border: 1px solid #e2e8f0; margin-bottom: 24px;">
                    <h2 style="margin-bottom: 15px;">Últimos Projetos</h2>
                    <ul style="list-style-type: none; padding: 0;">
                        <li style="margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: bold;">Projeto 1</span>
                            <button class="view-btn" style="background: #008CBA; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 5px;">Ver</button>
                        </li>
                        <li style="margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: bold;">Projeto 2</span>
                            <button class="view-btn" style="background: #008CBA; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 5px;">Ver</button>
                        </li>
                        <li style="margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: bold;">Projeto 3</span>
                            <button class="view-btn" style="background: #008CBA; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 5px;">Ver</button>
                        </li>
                    </ul>
                </div>
                
                <div style="text-align: center; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 12px;">
                    <p style="margin: 0;">Desenvolvido por Ricardo Temístocles - ElevenLabs Team</p>
                </div>
            </div>
        `;
        
        settingsPanel.innerHTML = `
            <div class="settings-header">
                <button class="settings-tab active">Configurações</button>
                <button class="settings-tab">Histórico</button>
            </div>

            ${v3Card}
        `;
        
        setupInicioControls();
    }

    function showDevelopers() {
        mainContent.innerHTML = `
            <div style="padding: 20px;">
                <div class="dev-header" style="background: #4CAF50; padding: 20px; border-radius: 10px; color: white; margin-bottom: 20px;">
                    <h1 style="font-size: 24px; margin: 0;">Painel do Programador</h1>
                    <p style="margin: 10px 0 0 0;">Boa tarde, <span>Ricardo Temístocles</span></p>
                </div>
                
                <div class="workspace" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 20px; margin-bottom: 20px;">
                    <div class="dev-card" style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); text-align: center;">
                        <h3 style="font-size: 18px; margin-bottom: 10px;">Fala instantânea</h3>
                        <button class="dev-btn" style="background: #4CAF50; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 5px;">Iniciar</button>
                    </div>
                    <div class="dev-card" style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); text-align: center;">
                        <h3 style="font-size: 18px; margin-bottom: 10px;">Editor de Código</h3>
                        <button class="dev-btn" style="background: #4CAF50; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 5px;">Abrir</button>
                    </div>
                    <div class="dev-card" style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); text-align: center;">
                        <h3 style="font-size: 18px; margin-bottom: 10px;">Repositórios</h3>
                        <button class="dev-btn" style="background: #4CAF50; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 5px;">Visualizar</button>
                    </div>
                    <div class="dev-card" style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); text-align: center;">
                        <h3 style="font-size: 18px; margin-bottom: 10px;">Compilador</h3>
                        <button class="dev-btn" style="background: #4CAF50; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 5px;">Executar</button>
                    </div>
                </div>
                
                <div class="library" style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                    <h2 style="margin-bottom: 15px;">Últimos Projetos</h2>
                    <ul style="list-style-type: none; padding: 0;">
                        <li style="margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: bold;">Projeto ElevenLabs Integration</span>
                            <button class="view-btn" style="background: #008CBA; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 5px;">Ver</button>
                        </li>
                        <li style="margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: bold;">Voice Modifier API</span>
                            <button class="view-btn" style="background: #008CBA; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 5px;">Ver</button>
                        </li>
                        <li style="margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: bold;">TTS Neural Network</span>
                            <button class="view-btn" style="background: #008CBA; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 5px;">Ver</button>
                        </li>
                    </ul>
                </div>
                
                <div style="text-align: center; padding: 20px; background: #4CAF50; color: white; margin-top: 20px; border-radius: 10px;">
                    <p>Desenvolvido por Ricardo Temístocles - ElevenLabs Team</p>
                </div>
            </div>
        `;
        
        settingsPanel.innerHTML = `
            <div class="settings-header">
                <button class="settings-tab active">Configurações</button>
                <button class="settings-tab">Histórico</button>
            </div>

            ${v3Card}
        `;
        
        setupDeveloperControls();
    }
    
    function showDefaultSettings() {
        settingsPanel.innerHTML = `
            <div class="settings-header">
                <button class="settings-tab active">Configurações</button>
                <button class="settings-tab">Histórico</button>
            </div>

            ${v3Card}

            <div class="settings-section">
                <label class="settings-label">Voz</label>
                <div class="dropdown">
                    <button class="dropdown-btn">
                        <span class="voice-indicator-small"></span>
                        <span>Selecione uma voz</span>
                        <span class="dropdown-arrow">▼</span>
                    </button>
                </div>
            </div>

            <div class="settings-section">
                <label class="settings-label">Modelo</label>
                <div class="dropdown">
                    <button class="dropdown-btn">
                        <span>Selecione um modelo</span>
                        <span class="dropdown-arrow">▼</span>
                    </button>
                </div>
            </div>
        `;
    }
    
    function setupVoiceModifierControls() {
        const stability = document.getElementById('stability');
        const similarity = document.getElementById('similarity');
        const styleExaggeration = document.getElementById('styleExaggeration');
        const noiseRemoval = document.getElementById('noiseRemoval');
        const resetBtn = document.getElementById('resetSettings');
        
        const stabilityValue = document.getElementById('stabilityValue');
        const similarityValue = document.getElementById('similarityValue');
        const styleValue = document.getElementById('styleValue');
        
        if (stability && stabilityValue) {
            stability.addEventListener('input', function() {
                stabilityValue.textContent = this.value + '%';
            });
        }
        
        if (similarity && similarityValue) {
            similarity.addEventListener('input', function() {
                similarityValue.textContent = this.value + '%';
            });
        }
        
        if (styleExaggeration && styleValue) {
            styleExaggeration.addEventListener('input', function() {
                styleValue.textContent = this.value + '%';
            });
        }
        
        if (resetBtn) {
            resetBtn.addEventListener('click', function() {
                if (stability && stabilityValue) { 
                    stability.value = 50; 
                    stabilityValue.textContent = '50%'; 
                }
                if (similarity && similarityValue) { 
                    similarity.value = 75; 
                    similarityValue.textContent = '75%'; 
                }
                if (styleExaggeration && styleValue) { 
                    styleExaggeration.value = 25; 
                    styleValue.textContent = '25%'; 
                }
                if (noiseRemoval) { 
                    noiseRemoval.checked = false; 
                }
            });
        }
    }
    
    function setupBackButton() {
        const backBtn = document.querySelector('.back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', function() {
                mainContent.innerHTML = originalContent;
                settingsPanel.innerHTML = originalSettings;
                document.querySelector('[data-page="texto-para-fala"]').click();
            });
        }
    }
    
    function setupMusicaControls() {
        const generateBtn = document.getElementById('generateMusicBtn');
        const musicInput = document.getElementById('musicInput');
        const musicOptions = document.querySelectorAll('.music-option');
        
        if (generateBtn && musicInput) {
            generateBtn.addEventListener('click', function() {
                const inputValue = musicInput.value.trim();
                if (inputValue === '') {
                    alert('Por favor, insira um prompt para gerar a música.');
                } else {
                    alert(`Gerando música com o prompt: "${inputValue}"`);
                }
            });
        }
        
        if (musicInput) {
            musicInput.addEventListener('focus', function() {
                this.style.borderColor = '#3b82f6';
            });
            
            musicInput.addEventListener('blur', function() {
                this.style.borderColor = '#e2e8f0';
            });
        }
        
        musicOptions.forEach(option => {
            option.addEventListener('click', function() {
                musicOptions.forEach(opt => {
                    opt.style.background = '#f8fafc';
                    opt.style.borderColor = '#e2e8f0';
                });
                this.style.background = '#eff6ff';
                this.style.borderColor = '#3b82f6';
            });
        });
    }

    function setupVozesControls() {
        const voiceCards = document.querySelectorAll('.voice-card, .selection-card, .highlight-card');
        const searchInput = document.querySelector('input[type="search"]');
        
        voiceCards.forEach(card => {
            card.addEventListener('click', function() {
                alert(`Abrindo detalhes para: ${this.textContent}`);
            });
        });
        
        if (searchInput) {
            searchInput.addEventListener('input', function(event) {
                console.log('Buscando por:', event.target.value);
            });
        }
    }

    function setupInicioControls() {
        const inicioBtns = document.querySelectorAll('.inicio-btn');
        const viewBtns = document.querySelectorAll('.view-btn');
        
        inicioBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const action = this.textContent.trim();
                alert(`Executando: ${action}`);
            });
        });
        
        viewBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const projectName = this.parentElement.querySelector('span').textContent;
                alert(`Abrindo o projeto: ${projectName}`);
            });
        });
    }

    function setupDeveloperControls() {
        const devBtns = document.querySelectorAll('.dev-btn');
        const viewBtns = document.querySelectorAll('.view-btn');
        
        devBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const action = this.textContent.trim();
                alert(`Executando: ${action}`);
            });
        });
        
        viewBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const projectName = this.parentElement.querySelector('span').textContent;
                alert(`Abrindo projeto: ${projectName}`);
            });
        });
    }
});