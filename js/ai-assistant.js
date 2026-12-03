(() => {
    'use strict';

    const API_ENDPOINT = 'https://' + 'vezaichatbot.nenadbaralic2-0.workers.dev';

    if (document.getElementById('ai-chat-toggle')) return;

    const isTouchDevice = () =>
        window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

    const pathLanguage = window.location.pathname.match(/^\/(de|en|sr)(?:\/|$)/i);
    const documentLanguage = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
    const language = pathLanguage ? pathLanguage[1].toLowerCase() : documentLanguage;
    const messages = {
        de: {
            title: 'NJB CodeMasters AI-Chat',
            welcome: 'System bereit. Fragen Sie zu Modulen, TMS-Logistik oder dem Pilotprogramm.',
            contact: 'Kontakt',
            productPageLabel: 'VezaionGen VI Produktseite öffnen',
            openPageLabel: 'Seite öffnen',
            placeholder: 'Frage eingeben...',
            send: 'Senden',
            thinking: '> Analysiere Anfrage_',
            error: 'Verbindungsfehler. Kontakt: nenad@njbcodemasters.com',
            prompts: ['Was ist VezaionGen VI?', 'Wie läuft das Pilotprogramm ab?', 'TMS & Logistik-Module'],
            open: 'VezaionGen VI AI-Assistenten öffnen',
            close: 'Schließen',
            listening: 'Hört zu… Sprechen Sie jetzt.',
            stopListening: 'Aufnahme stoppen',
            mic: 'Frage einsprechen',
            micUnsupported: 'Spracheingabe wird in diesem Browser nicht unterstützt.',
            micError: 'Mikrofon nicht verfügbar. Bitte prüfen Sie die Mikrofonfreigabe.',
            speak: 'Antwort vorlesen',
            stopSpeaking: 'Vorlesen stoppen',
            voiceUnsupported: 'Sprachausgabe wird in diesem Browser nicht unterstützt.'
        },
        en: {
            title: 'NJB CodeMasters AI-Chat',
            welcome: 'System online. Ask about modules, TMS logistics, or the Pilot Program.',
            contact: 'Contact',
            productPageLabel: 'Open VezaionGen VI product page',
            openPageLabel: 'Open page',
            placeholder: 'Ask a question...',
            send: 'Send',
            thinking: '> Processing query_',
            error: 'Connection error. Contact: nenad@njbcodemasters.com',
            prompts: ['What is VezaionGen VI?', 'How does the Pilot Program work?', 'TMS & Logistics modules'],
            open: 'Open VezaionGen VI AI Assistant',
            close: 'Close',
            listening: 'Listening… Speak now.',
            stopListening: 'Stop recording',
            mic: 'Speak your question',
            micUnsupported: 'Speech input is not supported in this browser.',
            micError: 'Microphone unavailable. Please check microphone permission.',
            speak: 'Read answer aloud',
            stopSpeaking: 'Stop reading aloud',
            voiceUnsupported: 'Speech output is not supported in this browser.'
        },
        sr: {
            title: 'NJB CodeMasters AI-Chat',
            welcome: 'Систем активан. Питајте о модулима, ТМС логистици или Пилот програму.',
            contact: 'Контакт',
            productPageLabel: 'Отвори страницу производа VezaionGen VI',
            openPageLabel: 'Отвори страницу',
            placeholder: 'Питање…',
            send: 'Пошаљи',
            thinking: '> Обрада упита_',
            error: 'Грешка у вези. Контакт: nenad@njbcodemasters.com',
            prompts: ['Шта је VezaionGen VI?', 'Како ради Пилот програм?', 'ТМС и логистички модули'],
            open: 'Отвори VezaionGen VI AI асистента',
            close: 'Затвори',
            listening: 'Слушам… Говорите сада.',
            stopListening: 'Заустави снимање',
            mic: 'Изговори питање',
            micUnsupported: 'Говорни унос није подржан у овом прегледачу.',
            micError: 'Микрофон није доступан. Проверите дозволу за микрофон.',
            speak: 'Прочитај одговор наглас',
            stopSpeaking: 'Заустави читање',
            voiceUnsupported: 'Говорни излаз није подржан у овом прегледачу.'
        }
    };
    const text = messages[language] || messages.en;
    const baseSiteUrl = `https://www.njbcodemasters.com/${messages[language] ? language : 'en'}`;
    const contactUrls = {
        de: 'https://www.njbcodemasters.com/de/contact.html',
        en: 'https://www.njbcodemasters.com/en/contact.html',
        sr: 'https://www.njbcodemasters.com/sr/contact.html'
    };

    // Hier bei Bedarf einfach Dateinamen anpassen, falls eine Unterseite anders heißt
    const siteLinkRules = [
        {
            slug: 'vezaiongen-vi.html',
            ariaLabel: text.productPageLabel,
            patterns: {
                de: ['VezaionGen VI'],
                en: ['VezaionGen VI'],
                sr: ['VezaionGen VI']
            }
        },
        {
            slug: 'about.html',
            patterns: {
                de: ['Über uns'],
                en: ['About'],
                sr: ['О нама']
            }
        },
        {
            slug: 'pilot-program.html',
            patterns: {
                de: ['Pilotprogramm', 'Pilotprogramms', 'Pilotprogramme', 'Pilotprogrammen'],
                en: ['Pilot program', 'Pilot programs'],
                sr: ['Пилот програм', 'Пилот програма', 'Пилот програму', 'Пилот програмом']
            }
        },
        {
            slug: 'modules.html',
            patterns: {
                de: ['Module', 'Modulen'],
                en: ['Modules'],
                sr: ['Модули', 'Модула', 'Модуле', 'Модулима']
            }
        },
        {
            slug: 'roadmap.html',
            patterns: {
                de: ['Roadmap'],
                en: ['Roadmap'],
                sr: ['Мапа пута', 'Мапи пута', 'Мапу пута', 'Мапе пута']
            }
        },
        {
            slug: 'services.html',
            patterns: {
                de: ['Leistungen'],
                en: ['Services'],
                sr: ['Услуге', 'Услуга', 'Услугама']
            }
        },
        {
            slug: 'pricing.html',
            patterns: {
                de: ['Preise', 'Preisen'],
                en: ['Pricing'],
                sr: ['Цене', 'Цена', 'Ценама']
            }
        },
        {
            slug: 'portfolio.html',
            patterns: {
                de: ['Portfolio', 'Portfolios'],
                en: ['Portfolio'],
                sr: ['Портфолио', 'Портфолија', 'Портфолију']
            }
        },
        {
            slug: 'blog.html',
            patterns: {
                de: ['Blog', 'Blogs'],
                en: ['Blog'],
                sr: ['Блог', 'Блога', 'Блогу']
            }
        }
    ];

    const style = document.createElement('style');
    style.textContent = `
                #ai-chat-window#ai-chat-window {
            background-color: #1f2937 !important;
            color: #f8fafc !important;
            border: 1px solid #374151 !important;
            color-scheme: dark;
        }
        #ai-chat-window#ai-chat-window .ai-assistant-header,
        #ai-chat-window#ai-chat-window .ai-assistant-content {
            background-color: #1f2937 !important;
            color: #f8fafc !important;
            border-color: #374151 !important;
        }
        #ai-chat-window#ai-chat-window #ai-assistant-title,
        #ai-chat-window#ai-chat-window #ai-close-btn,
        #ai-chat-window#ai-chat-window .ai-msg,
        #ai-chat-window#ai-chat-window .ai-chip,
        #ai-chat-window#ai-chat-window .ai-icon-btn,
        #ai-chat-window#ai-chat-window .ai-send-btn,
        #ai-chat-window#ai-chat-window .ai-speak-btn {
            color: #f8fafc !important;
        }
        #ai-chat-window#ai-chat-window .ai-msg--bot {
            background-color: rgba(0, 212, 255, 0.1) !important;
            border-left-color: #00d4ff !important;
        }
        #ai-chat-window#ai-chat-window .ai-msg--user {
            background-color: rgba(255, 255, 255, 0.1) !important;
        }
        #ai-chat-window#ai-chat-window .ai-chip {
            background-color: transparent !important;
            border-color: rgba(0, 212, 255, 0.45) !important;
        }
        #ai-chat-window#ai-chat-window .ai-chip:hover {
            background-color: rgba(0, 212, 255, 0.15) !important;
        }
        #ai-chat-window#ai-chat-window .ai-input {
            background-color: #111827 !important;
            color: #f8fafc !important;
            border-color: rgba(0, 212, 255, 0.45) !important;
        }
        #ai-chat-window#ai-chat-window .ai-input::placeholder {
            color: rgba(226, 232, 240, 0.58) !important;
        }
        #ai-chat-window#ai-chat-window #ai-close-btn {
            background-color: transparent !important;
            border-color: #374151 !important;
        }
        #ai-chat-window#ai-chat-window .ai-icon-btn {
            background-color: rgba(0, 212, 255, 0.08) !important;
            border-color: rgba(0, 212, 255, 0.48) !important;
        }
        @keyframes aiOrbitSpin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        /* Ne menjamo position, right, bottom ni margin postojeceg dugmeta da ostane tacno gde je bilo */
        #ai-chat-toggle {
            z-index: 9998;
            overflow: visible;
            isolation: isolate;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0;
            box-sizing: border-box;
        }

        /* Rotirajuci futuristicki sjaj duz obima dugmeta */
        #ai-chat-toggle::before {
            content: "";
            position: absolute;
            inset: -3px;
            border-radius: 50%;
            padding: 2px;
            background: conic-gradient(
                from 0deg,
                rgba(0, 212, 255, 0.08) 0deg,
                rgba(0, 212, 255, 0.95) 70deg,
                rgba(139, 92, 246, 0.85) 140deg,
                rgba(0, 212, 255, 0.12) 230deg,
                rgba(0, 212, 255, 0.08) 360deg
            );
            -webkit-mask:
                linear-gradient(#000 0 0) content-box,
                linear-gradient(#000 0 0);
            -webkit-mask-composite: xor;
            mask-composite: exclude;
            animation: aiOrbitSpin 6s linear infinite;
            pointer-events: none;
            z-index: 1;
        }

        /* Decentan ambijentalni sjaj */
        #ai-chat-toggle::after {
            content: "";
            position: absolute;
            inset: -2px;
            border-radius: 50%;
            box-shadow: 0 0 14px rgba(0, 212, 255, 0.35), 0 0 22px rgba(139, 92, 246, 0.16);
            pointer-events: none;
            z-index: -1;
        }

        #ai-chat-toggle:hover::before {
            animation-duration: 3s;
        }

        #ai-chat-toggle:hover::after {
            box-shadow: 0 0 18px rgba(0, 212, 255, 0.65), 0 0 28px rgba(139, 92, 246, 0.28);
        }

        #ai-chat-toggle img {
            position: relative;
            z-index: 2;
            width: 80%;
            height: 80%;
            object-fit: contain;
            border-radius: 50%;
            display: block;
            margin: 0;
        }

        .ai-chat-log {
            max-height: 260px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-bottom: 10px;
            font-size: 0.9rem;
            line-height: 1.45;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: thin;
            scrollbar-color: #00d4ff rgba(255, 255, 255, 0.035);
        }
        .ai-chat-log::-webkit-scrollbar { width: 5px; }
        .ai-chat-log::-webkit-scrollbar-track { margin: 6px 1px; border-radius: 8px; background: rgba(255, 255, 255, 0.035); }
        .ai-chat-log::-webkit-scrollbar-thumb { border: 1px solid rgba(0, 212, 255, 0.35); border-radius: 8px; background: linear-gradient(180deg, #00d4ff, #7184ff) !important; }
        .ai-chat-log::-webkit-scrollbar-thumb:hover { background: linear-gradient(180deg, #55e2ff, #8b9aff); }
        .ai-chat-log::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
        .ai-chat-log::-webkit-scrollbar-corner { background: transparent; }
        .ai-msg { padding: 8px 10px; border-radius: 6px; word-wrap: break-word; }
        .ai-msg--bot { display: flex; flex-direction: column; align-items: flex-start; background: rgba(0, 212, 255, 0.08); border-left: 2px solid #00d4ff; }
        .ai-msg--user { background: rgba(255, 255, 255, 0.08); align-self: flex-end; text-align: right; }
        .ai-quick-prompts { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 10px; }
        .ai-chip { background: transparent; border: 1px solid rgba(0, 212, 255, 0.4); color: inherit; font-size: 0.75rem; padding: 4px 8px; border-radius: 4px; cursor: pointer; }
        .ai-chip:hover { background: rgba(0, 212, 255, 0.15); }
        .ai-input-row { display: flex; align-items: flex-end; gap: 7px; }
        .ai-input { box-sizing: border-box; flex: 1; width: 100%; min-width: 0; min-height: 40px; max-height: 120px; overflow-y: hidden; resize: none; padding: 9px 11px; border-radius: 8px; border: 1px solid rgba(0, 212, 255, 0.35); background: rgba(0, 0, 0, 0.35); color: inherit; font: inherit; font-size: 0.9rem; line-height: 1.4; scrollbar-width: thin; scrollbar-color: #00d4ff rgba(255, 255, 255, 0.05); transition: border-color 160ms ease, box-shadow 160ms ease, height 100ms ease; }
        .ai-input::-webkit-scrollbar { width: 5px; }
        .ai-input::-webkit-scrollbar-track { margin: 5px 0; border-radius: 6px; background: rgba(255, 255, 255, 0.04); }
        .ai-input::-webkit-scrollbar-thumb { border: 1px solid rgba(0, 212, 255, 0.28); border-radius: 8px; background: linear-gradient(180deg, #00d4ff, #7184ff) !important; }
        .ai-input::-webkit-scrollbar-thumb:hover { background: #55e2ff; }
        .ai-input:focus { outline: none; border-color: #00d4ff; box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.12); }
        .ai-icon-btn { position: relative; display: inline-flex; flex: 0 0 42px; width: 42px; height: 42px; min-height: 42px; align-self: flex-end; align-items: center; justify-content: center; border: 1px solid rgba(0, 212, 255, 0.48); border-radius: 9px; background: rgba(0, 212, 255, 0.08); color: inherit; cursor: pointer; transition: transform 160ms ease, background 160ms ease, border-color 160ms ease, box-shadow 160ms ease; }
        .ai-icon-btn svg { width: 19px; height: 19px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
        .ai-icon-btn:hover:not(:disabled) { transform: translateY(-1px); background: rgba(0, 212, 255, 0.18); border-color: #00d4ff; box-shadow: 0 0 14px rgba(0, 212, 255, 0.15); }
        .ai-icon-btn:active:not(:disabled) { transform: scale(0.96); }
        .ai-icon-btn:focus-visible, .ai-send-btn:focus-visible { outline: 2px solid #00d4ff; outline-offset: 2px; }
        .ai-icon-btn:disabled { opacity: 0.42; cursor: not-allowed; }
        .ai-mic-btn.is-listening { color: #fff; background: rgba(0, 212, 255, 0.3); border-color: #00d4ff; box-shadow: 0 0 15px rgba(0, 212, 255, 0.32); }
        .ai-mic-btn.is-listening::after { content: ''; position: absolute; inset: -4px; border: 1px solid rgba(0, 212, 255, 0.75); border-radius: 12px; animation: aiMicPulse 1.35s ease-out infinite; pointer-events: none; }
        @keyframes aiMicPulse { 0% { transform: scale(0.92); opacity: 0.85; } 100% { transform: scale(1.16); opacity: 0; } }
        .ai-send-btn { display: inline-flex; flex-shrink: 0; align-self: flex-end; align-items: center; justify-content: center; gap: 7px; height: 42px; min-height: 42px; padding: 8px 12px; border-radius: 9px; border: 1px solid #00d4ff; background: linear-gradient(135deg, rgba(0, 212, 255, 0.22), rgba(99, 102, 241, 0.2)); color: inherit; cursor: pointer; font-weight: 600; font-size: 0.85rem; transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease; }
        .ai-send-btn svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: transform 180ms ease; }
        .ai-send-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 5px 16px rgba(0, 212, 255, 0.2); background: linear-gradient(135deg, rgba(0, 212, 255, 0.32), rgba(99, 102, 241, 0.28)); }
        .ai-send-btn:hover:not(:disabled) svg { transform: translate(1px, -2px); }
        .ai-send-btn:active:not(:disabled) { transform: translateY(0) scale(0.98); }
        .ai-send-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .ai-msg-text { display: block; }
        .ai-contact-link { display: inline-flex; align-items: center; margin-top: 8px; padding: 6px 10px; border: 1px solid rgba(0, 212, 255, 0.55); border-radius: 6px; color: #8beaff; text-decoration: underline; text-underline-offset: 2px; font-size: 0.84rem; }
        .ai-contact-link:hover { background: rgba(0, 212, 255, 0.12); }
        .ai-contact-link[hidden] { display: none; }
        .ai-product-link { color: #8beaff; text-decoration: underline; text-decoration-color: rgba(0, 212, 255, 0.65); text-underline-offset: 2px; }
        .ai-product-link:hover { color: #ffffff; }
        .ai-speak-btn { display: inline-flex; width: 30px; height: 28px; align-items: center; justify-content: center; margin: 6px 0 0 auto; border: 1px solid rgba(0, 212, 255, 0.28); border-radius: 7px; background: rgba(0, 0, 0, 0.15); color: inherit; cursor: pointer; transition: background 150ms ease, transform 150ms ease; }
        .ai-speak-btn svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
        .ai-speak-btn:hover:not(:disabled) { background: rgba(0, 212, 255, 0.18); transform: translateY(-1px); }
        .ai-speak-btn.is-speaking { color: #00d4ff; box-shadow: 0 0 10px rgba(0, 212, 255, 0.18); }
        .ai-speak-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        @media (max-width: 640px) {
            #ai-chat-toggle {
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                padding: 0 !important;
                visibility: visible !important;
                opacity: 1 !important;
            }
            #ai-chat-window {
                max-height: 75dvh;
                display: flex;
                flex-direction: column;
            }
            .ai-assistant-content {
                display: flex;
                flex-direction: column;
                flex: 1;
                min-height: 0;
                overflow: hidden;
            }
            .ai-input { max-height: 140px; }
            .ai-input::placeholder { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 0.78em; }
            .ai-chat-log {
                flex: 1;
                min-height: 140px;
                max-height: none;
                font-size: 0.88rem;
            }
            .ai-quick-prompts {
                display: grid;
                grid-template-columns: minmax(0, 1fr);
                gap: 6px;
                overflow: visible;
                padding-bottom: 0;
                margin-bottom: 8px;
            }
            .ai-quick-prompts.is-collapsed,
            .ai-quick-prompts[hidden] { display: none !important; }
            #ai-chat-window:has(.ai-input:not(:placeholder-shown)) .ai-quick-prompts { display: none !important; }
            .ai-chip {
                display: block;
                box-sizing: border-box;
                width: 100%;
                min-width: 0;
                white-space: normal;
                overflow-wrap: anywhere;
                text-align: left;
                line-height: 1.3;
                font-size: 0.8rem;
                padding: 8px 10px;
            }
        }
        @media (prefers-reduced-motion: reduce) {
            #ai-chat-toggle::before { animation: none; }
            .ai-icon-btn, .ai-send-btn, .ai-send-btn svg, .ai-speak-btn { transition: none; }
            .ai-mic-btn.is-listening::after { animation: none; opacity: 0.55; }
        }
    `;
    document.head.append(style);

    const toggle = document.createElement('button');
    toggle.id = 'ai-chat-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', text.open);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'ai-chat-window');
    const face = document.createElement('img');
    face.src = '/assets/brand/njb-codemasters-mark.png';
    face.alt = '';
    face.width = 36;
    face.height = 44;
    face.setAttribute('aria-hidden', 'true');
    toggle.append(face);

    const panel = document.createElement('section');
    panel.id = 'ai-chat-window';
    panel.className = 'ai-assistant-window';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');
    panel.setAttribute('aria-labelledby', 'ai-assistant-title');
    panel.hidden = true;

    const heading = document.createElement('h2');
    heading.id = 'ai-assistant-title';
    heading.textContent = text.title;

    const close = document.createElement('button');
    close.id = 'ai-close-btn';
    close.type = 'button';
    close.className = 'ai-assistant-close';
    close.setAttribute('aria-label', text.close);
    close.textContent = '×';

    const header = document.createElement('div');
    header.className = 'ai-assistant-header';
    header.append(heading, close);

    const content = document.createElement('div');
    content.className = 'ai-assistant-content';

    const chatLog = document.createElement('div');
    chatLog.className = 'ai-chat-log';
    chatLog.setAttribute('aria-live', 'polite');

    const welcomeMsg = document.createElement('div');
    welcomeMsg.className = 'ai-msg ai-msg--bot';
    welcomeMsg.textContent = text.welcome;
    chatLog.append(welcomeMsg);

    const quickPrompts = document.createElement('div');
    quickPrompts.className = 'ai-quick-prompts';
    text.prompts.forEach((promptText) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'ai-chip';
        chip.textContent = promptText;
        chip.addEventListener('click', () => sendMessage(promptText));
        quickPrompts.append(chip);
    });

    const form = document.createElement('form');
    form.className = 'ai-input-row';

    const input = document.createElement('textarea');
    input.rows = 1;
    input.className = 'ai-input';
    input.placeholder = text.placeholder;
    input.maxLength = 500;
    input.required = true;

    const micBtn = document.createElement('button');
    micBtn.type = 'button';
    micBtn.className = 'ai-icon-btn ai-mic-btn';
    micBtn.setAttribute('aria-label', text.mic);
    micBtn.setAttribute('aria-pressed', 'false');
    micBtn.title = text.mic;
    micBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"></rect><path d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v4M9 21h6"></path></svg>';

    const sendBtn = document.createElement('button');
    sendBtn.type = 'submit';
    sendBtn.className = 'ai-send-btn';
    sendBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"></path></svg><span></span>';
    sendBtn.querySelector('span').textContent = text.send;

    form.append(input, micBtn, sendBtn);
    content.append(chatLog, quickPrompts, form);
    panel.append(header, content);
    document.body.append(toggle, panel);

    const autoResizeInput = () => {
        input.style.height = 'auto';
        const inputStyle = window.getComputedStyle(input);
        const maxHeight = parseFloat(inputStyle.maxHeight) || 120;
        const contentHeight = input.scrollHeight;
        input.style.height = Math.min(contentHeight, maxHeight) + 'px';
        input.style.overflowY = contentHeight > maxHeight ? 'auto' : 'hidden';

        const isCompactChat = window.matchMedia('(max-width: 640px)').matches || isTouchDevice();
        const hidePrompts = isCompactChat && input.value.trim().length > 0;
        quickPrompts.hidden = hidePrompts;
        quickPrompts.classList.toggle('is-collapsed', hidePrompts);
    };
    input.addEventListener('input', autoResizeInput);
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
            event.preventDefault();
            if (typeof form.requestSubmit === 'function') form.requestSubmit(sendBtn);
            else sendBtn.click();
        }
    });
    autoResizeInput();

    const activeLangKey = messages[language] ? language : 'en';
    const termLookup = new Map();
    const allTerms = [];

    siteLinkRules.forEach((rule) => {
        const phrases = rule.patterns[activeLangKey] || rule.patterns.en || [];
        phrases.forEach((phrase) => {
            termLookup.set(phrase.toLowerCase(), {
                href: `${baseSiteUrl}/${rule.slug}`,
                ariaLabel: rule.ariaLabel || `${text.openPageLabel}: ${phrase}`
            });
            allTerms.push(phrase);
        });
    });

    const sortedTerms = [...new Set(allTerms)].sort((a, b) => b.length - a.length);
    const linkSplitRegex = sortedTerms.length
        ? new RegExp(
              `(?<![\\p{L}\\p{N}])(${sortedTerms
                  .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
                  .join('|')})(?![\\p{L}\\p{N}])`,
              'giu'
          )
        : null;

    const renderSiteLinks = (element, value) => {
        if (!linkSplitRegex) {
            element.textContent = value;
            return;
        }

        const fragment = document.createDocumentFragment();
        const parts = value.split(linkSplitRegex);

        parts.forEach((part) => {
            if (!part) return;
            const matchInfo = termLookup.get(part.toLowerCase());
            if (matchInfo) {
                const link = document.createElement('a');
                link.className = 'ai-product-link';
                link.href = matchInfo.href;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.textContent = part;
                link.setAttribute('aria-label', matchInfo.ariaLabel);
                fragment.append(link);
            } else {
                fragment.append(document.createTextNode(part));
            }
        });

        element.replaceChildren(fragment);
    };

    const typeWriter = (element, fullText, onComplete) => {
        element.textContent = '';
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            element.textContent = fullText;
            if (onComplete) onComplete();
            return;
        }
        let i = 0;
        const timer = setInterval(() => {
            element.textContent += fullText.charAt(i);
            i += 1;
            chatLog.scrollTop = chatLog.scrollHeight;
            if (i >= fullText.length) {
                clearInterval(timer);
                if (onComplete) onComplete();
            }
        }, 16);
    };

    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    const speechOutputSupported = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
    const speechLocales = { de: 'de-DE', en: 'en-US', sr: 'sr-RS' };

    const englishSpokenTerms = [
        'VezaionGen VI',
        'VezaionGen 6',
        'NJB CodeMasters',
        'TMS',
        'MES',
        'ERP',
        'WMS',
        'PLC',
        'SCADA',
        'SaaS',
        'IoT',
        'AI',
        'API',
        'GPS',
        'CO2',
        'CSRD',
        'CBAM',
        'CSV',
        'Excel',
        'WebGL',
        'UI/UX',
        'WCAG',
        'ETA',
        'ROI',
        'CMS',
        'SEO',
        'SEM',
        'CRO',
        'iOS',
        'Android'
    ];

    const englishTermRegex = new RegExp(
        `\\b(?:${englishSpokenTerms
            .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
            .sort((a, b) => b.length - a.length)
            .join('|')})\\b`,
        'gi'
    );

    const toSerbianCyrillic = (value) => {
        const protectedTokens = [];
        let result = value.replace(/VezaionGen\s+(?:VI|6)|d\.o\.o\.|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|https?:\/\/\S+/gi, (token) => {
            protectedTokens.push(token);
            return `\uE000${protectedTokens.length - 1}\uE001`;
        });
        const digraphs = { 'DŽ': 'Џ', 'Dž': 'Џ', 'dž': 'џ', 'LJ': 'Љ', 'Lj': 'Љ', 'lj': 'љ', 'NJ': 'Њ', 'Nj': 'Њ', 'nj': 'њ' };
        result = result.replace(/DŽ|Dž|dž|LJ|Lj|lj|NJ|Nj|nj/g, (pair) => digraphs[pair]);
        const letters = { a: 'а', b: 'б', c: 'ц', č: 'ч', ć: 'ћ', d: 'д', đ: 'ђ', e: 'е', f: 'ф', g: 'г', h: 'х', i: 'и', j: 'ј', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', r: 'р', s: 'с', š: 'ш', t: 'т', u: 'у', v: 'в', z: 'з', ž: 'ж' };
        const upperLetters = { A: 'А', B: 'Б', C: 'Ц', Č: 'Ч', Ć: 'Ћ', D: 'Д', Đ: 'Ђ', E: 'Е', F: 'Ф', G: 'Г', H: 'Х', I: 'И', J: 'Ј', K: 'К', L: 'Л', M: 'М', N: 'Н', O: 'О', P: 'П', R: 'Р', S: 'С', Š: 'Ш', T: 'Т', U: 'У', V: 'В', Z: 'З', Ž: 'Ж' };
        result = result.replace(/[a-zčćđšžA-ZČĆĐŠŽ]/g, (letter) => letters[letter] || upperLetters[letter] || letter);
        return result.replace(/\uE000(\d+)\uE001/g, (_, index) => protectedTokens[Number(index)]);
    };

    const stripLegalSuffix = (value) =>
        value.replace(/\bNJB\s+CodeMasters(?:\s+d\.?\s*o\.?\s*o\.?|\s+д\.?\s*о\.?\s*о\.?)?\b/giu, 'NJB CodeMasters');

    const normalizeCanonicalBrand = (value) => {
        const normalizedProduct = value.replace(
            /(?:Vezaion\s*Gen(?:eration)?|VezaionGen|Везаион\s*Ген|ВезаионГен)\s*(?:V[\s.-]*I|6|ви)/giu,
            'VezaionGen VI'
        );
        return stripLegalSuffix(normalizedProduct);
    };

    const normalizeRecognizedProductName = (value) => {
        let normalized = value.replace(/\b(?:vezaion|vezajon|wezaion|vezion|vision|visual|vesaion)\s*(?:gen|genn|jen|dschenn|džen|dzen|generation)?\s*(?:v[\s.-]*i|6|six(?:th)?|sechs(?:e|en)?|šest\w*|sest\w*|shest\w*|seis)\b/gi, 'VezaionGen VI');
        normalized = normalized.replace(/(^|[\s.,!?])везаион[\s-]*(?:ген|генерација|џен)?[\s.,-]*(?:v[\s.-]*i|6|ви|шест[аеиу]?)(?=$|[\s.,!?])/gi, (_, prefix) => prefix + 'VezaionGen VI');
        return normalized;
    };

    const prepareSpeechText = (value, isEnglishSegment = false) => {
        let out = stripLegalSuffix(value);
        if (language === 'sr' && !isEnglishSegment) {
            out = out.replace(/\bd\.o\.o\.\b/gi, '');
        }
        return out.replace(/\bVezaion\s*Gen(?:eration)?\s*(?:V[\s.-]*I|6)\b/gi, 'VezaionGen six');
    };

    const splitSpeechSegments = (value) => {
        const cleanedValue = stripLegalSuffix(value);
        if (language === 'en') {
            return [{ text: prepareSpeechText(cleanedValue, true), lang: 'en-US' }];
        }

        const segments = [];
        let lastIndex = 0;
        englishTermRegex.lastIndex = 0;

        for (const match of cleanedValue.matchAll(englishTermRegex)) {
            const index = match.index ?? 0;
            if (index > lastIndex) {
                const before = prepareSpeechText(cleanedValue.slice(lastIndex, index), false);
                if (before.trim()) {
                    segments.push({ text: before, lang: speechLocales[language] || 'en-US' });
                }
            }
            const matchedTerm = match[0];
            const spokenTerm = /^vezaion\s*gen/i.test(matchedTerm)
                ? 'VezaionGen six'
                : /^njb\s*codemasters$/i.test(matchedTerm)
                    ? 'NJB CodeMasters'
                    : matchedTerm;
            segments.push({ text: spokenTerm, lang: 'en-US' });
            lastIndex = index + matchedTerm.length;
        }

        if (lastIndex < cleanedValue.length) {
            const tail = prepareSpeechText(cleanedValue.slice(lastIndex), false);
            if (tail.trim()) {
                segments.push({ text: tail, lang: speechLocales[language] || 'en-US' });
            }
        }

        return segments.length
            ? segments
            : [{ text: prepareSpeechText(cleanedValue, false), lang: speechLocales[language] || 'en-US' }];
    };

    let recognition = null;
    let isRecording = false;
    let recognitionBaseValue = '';
    let recognitionRestartTimer = null;
    let activeSpeechButton = null;
    let voiceStatusTimer = null;
    let speechSessionToken = 0;

    if (!SpeechRecognitionAPI) {
        micBtn.disabled = true;
        micBtn.title = text.micUnsupported;
        micBtn.setAttribute('aria-label', text.micUnsupported);
    }

    const stopSpeech = () => {
        speechSessionToken += 1;
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        if (activeSpeechButton) {
            activeSpeechButton.classList.remove('is-speaking');
            activeSpeechButton.setAttribute('aria-label', text.speak);
        }
        activeSpeechButton = null;
    };

    const findVoiceForLocale = (targetLang) => {
        const voices = window.speechSynthesis.getVoices();
        if (!voices.length) return null;
        const exact = voices.find((voice) => voice.lang.toLowerCase() === targetLang.toLowerCase());
        if (exact) return exact;
        const prefix = targetLang.slice(0, 2).toLowerCase();
        return voices.find((voice) => voice.lang.toLowerCase().startsWith(prefix)) || null;
    };

    const speakReply = (reply, button) => {
        if (!speechOutputSupported || !reply || !reply.trim()) return;
        if (activeSpeechButton === button && window.speechSynthesis.speaking) {
            stopSpeech();
            return;
        }
        stopSpeech();
        const sessionId = speechSessionToken;
        const segments = splitSpeechSegments(reply);
        activeSpeechButton = button;
        button.classList.add('is-speaking');
        button.setAttribute('aria-label', text.stopSpeaking);

        const speakNext = (idx) => {
            if (sessionId !== speechSessionToken) return;
            if (idx >= segments.length) {
                stopSpeech();
                return;
            }
            const seg = segments[idx];
            const utterance = new SpeechSynthesisUtterance(seg.text);
            utterance.lang = seg.lang;
            const voice = findVoiceForLocale(seg.lang);
            if (voice) utterance.voice = voice;

            utterance.onend = () => speakNext(idx + 1);
            utterance.onerror = () => speakNext(idx + 1);
            window.speechSynthesis.speak(utterance);
        };

        speakNext(0);
    };

    const setMicListening = (listening) => {
        micBtn.classList.toggle('is-listening', listening);
        micBtn.setAttribute('aria-pressed', String(listening));
        micBtn.setAttribute('aria-label', listening ? text.stopListening : text.mic);
        micBtn.title = listening ? text.stopListening : text.mic;
    };

    const showMicStatus = (message) => {
        input.placeholder = message;
        window.clearTimeout(voiceStatusTimer);
        voiceStatusTimer = window.setTimeout(() => {
            input.placeholder = text.placeholder;
            voiceStatusTimer = null;
        }, 3500);
    };

    const stopRecognition = () => {
        isRecording = false;
        window.clearTimeout(recognitionRestartTimer);
        recognitionRestartTimer = null;
        const activeRecognition = recognition;
        recognition = null;
        setMicListening(false);
        if (activeRecognition) {
            try { activeRecognition.stop(); } catch (error) { /* Recognition may already have stopped. */ }
        }
        if (!voiceStatusTimer) input.placeholder = text.placeholder;
    };

    const startRecognitionSession = () => {
        if (!isRecording || panel.hidden || sendBtn.disabled) return;
        let activeRecognition;
        try {
            activeRecognition = new SpeechRecognitionAPI();
            activeRecognition.lang = speechLocales[language] || 'en-US';
            activeRecognition.interimResults = true;
            activeRecognition.continuous = true;
            activeRecognition.maxAlternatives = 5;

            recognition = activeRecognition;
            activeRecognition.onresult = (event) => {
                let liveTranscript = '';
                for (let i = 0; i < event.results.length; i += 1) {
                    const result = event.results[i];
                    const alternatives = Array.from(result).map((alternative) => alternative.transcript.trim());
                    const normalizedAlternatives = alternatives.map(normalizeRecognizedProductName);
                    const productMatch = normalizedAlternatives.find((candidate) => candidate.includes('VezaionGen VI'));
                    const recognizedText = productMatch || normalizedAlternatives[0] || '';
                    liveTranscript += (language === 'sr' ? toSerbianCyrillic(recognizedText) : recognizedText) + ' ';
                }
                input.value = [recognitionBaseValue, liveTranscript.trim()].filter(Boolean).join(' ');
                input.dispatchEvent(new Event('input', { bubbles: true }));
            };
            activeRecognition.onerror = (event) => {
                if (event.error === 'no-speech' || event.error === 'aborted') return;
                if (event.error === 'language-not-supported') {
                    isRecording = false;
                    showMicStatus(text.micUnsupported);
                    return;
                }
                if (event.error === 'not-allowed' || event.error === 'service-not-allowed' || event.error === 'audio-capture' || event.error === 'network') {
                    isRecording = false;
                    showMicStatus(text.micError);
                }
            };
            activeRecognition.onend = () => {
                if (recognition === activeRecognition) recognition = null;
                if (isRecording && !panel.hidden && !sendBtn.disabled) {
                    recognitionBaseValue = input.value.trim();
                    window.clearTimeout(recognitionRestartTimer);
                    recognitionRestartTimer = window.setTimeout(startRecognitionSession, 700);
                } else {
                    setMicListening(false);
                    if (!voiceStatusTimer) input.placeholder = text.placeholder;
                }
            };
            activeRecognition.start();
        } catch (error) {
            if (recognition === activeRecognition) recognition = null;
            isRecording = false;
            setMicListening(false);
            showMicStatus(text.micError);
        }
    };

    micBtn.addEventListener('click', () => {
        if (!SpeechRecognitionAPI || sendBtn.disabled) return;
        if (isRecording) {
            stopRecognition();
            return;
        }
        isRecording = true;
        recognitionBaseValue = input.value.trim();
        window.clearTimeout(voiceStatusTimer);
        voiceStatusTimer = null;
        setMicListening(true);
        input.placeholder = text.listening;
        startRecognitionSession();
    });

    const sendMessage = async (rawMessage) => {
        const localizedMessage = language === 'sr' ? toSerbianCyrillic(rawMessage) : rawMessage;
        const question = localizedMessage.trim();
        if (!question || sendBtn.disabled) return;

        if (isTouchDevice() && document.activeElement === input) {
            input.blur();
        }

        const userBubble = document.createElement('div');
        userBubble.className = 'ai-msg ai-msg--user';
        userBubble.textContent = question;
        chatLog.append(userBubble);

        stopSpeech();
        if (recognition) stopRecognition();

        const botBubble = document.createElement('div');
        botBubble.className = 'ai-msg ai-msg--bot';
        const botText = document.createElement('span');
        botText.className = 'ai-msg-text';
        botText.textContent = text.thinking;
        const contactLink = document.createElement('a');
        contactLink.className = 'ai-contact-link';
        contactLink.href = contactUrls[language] || contactUrls.en;
        contactLink.target = '_blank';
        contactLink.rel = 'noopener noreferrer';
        contactLink.textContent = text.contact;
        contactLink.hidden = true;

        const speakBtn = document.createElement('button');
        speakBtn.type = 'button';
        speakBtn.className = 'ai-speak-btn';
        speakBtn.disabled = !speechOutputSupported;
        speakBtn.setAttribute('aria-label', speechOutputSupported ? text.speak : text.voiceUnsupported);
        speakBtn.title = speechOutputSupported ? text.speak : text.voiceUnsupported;
        speakBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4z"></path><path d="M17 9a5 5 0 0 1 0 6M19.5 6.5a9 9 0 0 1 0 11"></path></svg>';
        speakBtn.addEventListener('click', () => speakReply(botText.textContent, speakBtn));
        botBubble.append(botText, contactLink, speakBtn);
        chatLog.append(botBubble);
        chatLog.scrollTop = chatLog.scrollHeight;

        input.value = '';
        autoResizeInput();
        input.disabled = true;
        sendBtn.disabled = true;

        try {
            const res = await fetch(API_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: question, lang: language })
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const data = await res.json();
            const reply = normalizeCanonicalBrand(typeof data.reply === 'string' && data.reply.trim() ? data.reply : text.error);
            const showContactLink = data.showContactLink === true;
            typeWriter(botText, reply, () => {
                renderSiteLinks(botText, reply);
                contactLink.hidden = !showContactLink;
                speakBtn.disabled = !speechOutputSupported;
            });
        } catch (err) {
            botText.textContent = text.error + ' [' + err.message + ']';
            speakBtn.disabled = !speechOutputSupported;
        } finally {
            input.disabled = false;
            sendBtn.disabled = false;
            if (!isTouchDevice()) {
                input.focus();
            }
        }
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        sendMessage(input.value);
    });

    const setOpen = (open) => {
        panel.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
        if (open) {
            if (!isTouchDevice()) input.focus();
        } else {
            if (recognition) stopRecognition();
            stopSpeech();
            if (isTouchDevice() && document.activeElement === input) input.blur();
            toggle.focus();
        }
    };

    toggle.addEventListener('click', () => setOpen(panel.hidden));
    close.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !panel.hidden) setOpen(false);
    });
})();
