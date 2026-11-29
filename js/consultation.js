(() => {
    'use strict';

    const DEFAULT_ENDPOINT = 'https://njb-contact-worker.nenadbaralic2-0.workers.dev';

    const form = document.getElementById('consultationForm');
    if (!form) return;

    const requestType = form.elements.namedItem('requestType');
    const message = form.elements.namedItem('message');
    const consentCheckbox = form.elements.namedItem('privacyConsent');
    const submitBtn = form.querySelector('button[type="submit"]');
    const status = document.getElementById('draftStatus');
    const sentBanner = document.getElementById('sentBanner');
    const topTarget = document.getElementById('contactTop') || document.querySelector('.main .section');
    const language = (document.documentElement.lang || document.body?.dataset?.language || 'de')
        .toLowerCase()
        .slice(0, 2);
    const contentElement = document.getElementById('requestContent');

    const i18n = {
        de: {
            missingConfig: 'Die Formularkonfiguration fehlt. Bitte schreiben Sie direkt an nenad@njbcodemasters.com.',
            missingConsent: 'Bitte bestätigen Sie die Einwilligung zur Datenverarbeitung gemäß Datenschutzerklärung.',
            noEndpoint: 'Der Versand-Endpunkt ist noch nicht eingetragen (data-endpoint). Bitte wenden Sie sich direkt an nenad@njbcodemasters.com.',
            sending: 'Anfrage wird direkt an NJB CodeMasters gesendet…',
            success: 'Vielen Dank! Ihre Anfrage wurde erfolgreich übermittelt. Eine automatische Eingangsbestätigung wurde an Ihre E-Mail-Adresse gesendet; wir prüfen Ihr Anliegen und melden uns baldigst mit Ihrem Angebot.',
            error: 'Beim direkten Versand ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder schreiben Sie an nenad@njbcodemasters.com.',
            notProvided: 'Nicht angegeben'
        },
        en: {
            missingConfig: 'Contact request configuration is missing. Please email nenad@njbcodemasters.com directly.',
            missingConsent: 'Please confirm your consent to data processing under the Privacy Policy.',
            noEndpoint: 'The submission endpoint is not set yet (data-endpoint). Please contact nenad@njbcodemasters.com directly.',
            sending: 'Sending enquiry directly to NJB CodeMasters…',
            success: 'Thank you! Your enquiry has been sent. An automated confirmation has been sent to your email address; we are reviewing your request and will get back to you shortly with your proposal.',
            error: 'An error occurred while sending your enquiry. Please try again or email nenad@njbcodemasters.com directly.',
            notProvided: 'Not provided'
        },
        sr: {
            missingConfig: 'Подешавања обрасца нису доступна. Пишите директно на nenad@njbcodemasters.com.',
            missingConsent: 'Молимо потврдите сагласност за обраду података у складу са Политиком приватности.',
            noEndpoint: 'Крајња тачка за слање још није подешена (data-endpoint). Контактирајте нас директно на nenad@njbcodemasters.com.',
            sending: 'Упит се шаље директно компанији NJB CodeMasters…',
            success: 'Хвала! Ваш упит је успешно послат. Аутоматска потврда пријема послата је на вашу е-пошту; прегледаћемо упит и у најкраћем року вам се јавити са понудом.',
            error: 'Дошло је до грешке приликом слања упита. Покушајте поново или пишите директно на nenad@njbcodemasters.com.',
            notProvided: 'Није наведено'
        }
    };

    const msgText = i18n[language] || i18n.de;

    if (!contentElement) {
        console.error('Contact request content is missing.');
        if (status) status.textContent = msgText.missingConfig;
        return;
    }

    const content = JSON.parse(contentElement.textContent);

    const vezaionTemplate = language === 'sr'
        ? `Поштовани,

Заинтересовани смо за VezaionGen VI.

Модел примене:
Пилот програм:
Модули који нас занимају:
Компанија:
Држава:
Додатне информације:

Срдачан поздрав`
        : language === 'de'
            ? `Guten Tag,

wir interessieren uns für VezaionGen VI.

Einsatzmodell: [ ]
Pilotprogramm: [ ]
Relevante Module: [ ]
Unternehmen: [ ]
Land: [ ]
Zusätzliche Informationen: [ ]

Mit freundlichen Grüßen`
            : `Hello,

I am interested in VezaionGen VI.

Deployment Model: [ ]
Pilot Program: [ ]
Modules of Interest: [ ]
Company: [ ]
Country: [ ]
Additional Information: [ ]

Best regards`;

    function setStatus(text) {
        if (status) status.textContent = text;
    }

    function scrollToTopSmooth() {
        if (topTarget) {
            const y = topTarget.getBoundingClientRect().top + window.scrollY - 96;
            window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    const query = new URLSearchParams(window.location.search);
    let generatedMessage = '';

    function prepareConsultation(fromLink = false) {
        if (fromLink) {
            const fragment = window.location.hash.slice(1);
            const area = fragment === 'vezaiongen-consultation'
                ? 'vezaiongen'
                : fragment.startsWith('request-') ? fragment.slice(8) : '';
            if (area && Object.hasOwn(content.labels, area)) {
                requestType.value = area;
            } else if (area) {
                console.warn('Unsupported contact request area:', area);
                setStatus(`${content.prepared}: ${requestType.options[0].textContent}`);
            }
        }
        if (!message.value.trim() || message.value === generatedMessage) {
            const draft = requestType.value === 'vezaiongen'
                ? vezaionTemplate
                : content.templates[requestType.value];
            generatedMessage = draft || '';
            message.value = generatedMessage;
            const packageName = query.get('package');
            if (
                requestType.value === 'website' &&
                ['Starter', 'Professional', 'Premium', 'Почетни', 'Професионални', 'Премијум'].includes(packageName)
            ) {
                generatedMessage += (language === 'sr' ? '\n\nПакет: ' : language === 'de' ? '\n\nPaket: ' : '\n\nPackage: ') + packageName;
                message.value = generatedMessage;
            }
        }
    }

    const requestedMessage = query.get('message');
    if (requestedMessage && !message.value.trim() && window.location.hash !== '#vezaiongen-consultation') {
        message.value = requestedMessage;
        requestType.value = 'website';
    }

    prepareConsultation(true);
    requestType.addEventListener('change', () => prepareConsultation());
    window.addEventListener('hashchange', () => prepareConsultation(true));

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;

        if (consentCheckbox && !consentCheckbox.checked) {
            setStatus(msgText.missingConsent);
            consentCheckbox.focus();
            return;
        }

        const endpoint = ((form.getAttribute('data-endpoint') || '').trim()) || DEFAULT_ENDPOINT;
        if (!endpoint) {
            setStatus(msgText.noEndpoint);
            return;
        }

        const values = new FormData(form);
        const name = String(values.get('name') || '').trim();
        const company = String(values.get('company') || '').trim();
        const email = String(values.get('email') || '').trim();
        const country = String(values.get('country') || '').trim();
        const dialCode = String(values.get('dialCode') || '').trim();
        const rawTelephone = String(values.get('telephone') || '').trim();
        const telephone = rawTelephone
            ? (dialCode && !rawTelephone.startsWith('+') && !rawTelephone.startsWith('00')
                ? `${dialCode} ${rawTelephone}`
                : rawTelephone)
            : '';
        const consultation = requestType.value === 'vezaiongen';

        const displayCompany = company || msgText.notProvided;
        const displayCountry = country || msgText.notProvided;
        const displayPhone = telephone || msgText.notProvided;

        const subject = consultation
            ? (language === 'sr'
                ? 'Упит за консултације о VezaionGen VI'
                : language === 'de'
                    ? 'VezaionGen VI Beratungsanfrage'
                    : 'VezaionGen VI Consultation Request')
            : ((requestType.value === 'website' && query.get('subject')) ||
                `${language === 'sr'
                    ? 'NJB CodeMasters — упит'
                    : language === 'de'
                        ? 'NJB CodeMasters Anfrage'
                        : 'NJB CodeMasters Enquiry'}: ${content.labels[requestType.value] || requestType.options[0].textContent}`);

        const formattedBody = language === 'sr'
            ? message.value
                .replace(/^Компанија:$/m, `Компанија: ${displayCompany}`)
                .replace(/^Држава:$/m, `Држава: ${displayCountry}`)
                + `\n\nКонтакт подаци:\nИме: ${name}\nКомпанија: ${displayCompany}\nДржава: ${displayCountry}\nЕ-пошта: ${email}\nТелефон: ${displayPhone}`
            : language === 'de'
                ? message.value
                    .replace('Unternehmen: [ ]', `Unternehmen: ${displayCompany}`)
                    .replace('Land: [ ]', `Land: ${displayCountry}`)
                    + `\n\nKontaktdaten:\nName: ${name}\nUnternehmen: ${displayCompany}\nLand: ${displayCountry}\nE-Mail: ${email}\nTelefon: ${displayPhone}`
                : message.value
                    .replace('Company: [ ]', `Company: ${displayCompany}`)
                    .replace('Country: [ ]', `Country: ${displayCountry}`)
                    + `\n\nContact details:\nName: ${name}\nCompany: ${displayCompany}\nCountry: ${displayCountry}\nEmail: ${email}\nTelephone: ${displayPhone}`;

        const payload = {
            lang: ['de', 'en', 'sr'].includes(language) ? language : 'de',
            requestType: requestType.value,
            requestTypeLabel: content.labels[requestType.value] || requestType.options[0].textContent,
            subject,
            name,
            company,
            country,
            email,
            telephone,
            message: formattedBody,
            privacyConsent: true,
            pageUrl: window.location.href
        };

        if (sentBanner) sentBanner.hidden = true;
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.dataset.originalText = submitBtn.textContent;
            submitBtn.textContent = msgText.sending;
        }
        setStatus(msgText.sending);

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok || data.ok === false) {
                throw new Error(data.error || 'Submission failed');
            }
            setStatus(msgText.success);
            if (sentBanner) sentBanner.hidden = false;
            form.reset();
            generatedMessage = '';
            prepareConsultation(true);
            scrollToTopSmooth();
        } catch (_) {
            setStatus(msgText.error);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                if (submitBtn.dataset.originalText) {
                    submitBtn.textContent = submitBtn.dataset.originalText;
                }
            }
        }
    });
})();
