/*
 * Evanescent Echo — web accessibility layer (WCAG 2.2 AA).
 *
 * Load it synchronously in <head>, after a11y.css, so saved preferences are on
 * <html> before the first paint:
 *   <link rel="stylesheet" href="/evanescent-web-a11y/a11y.css">
 *   <script src="/evanescent-web-a11y/a11y.js"></script>
 * Mark where the panel button goes with an element carrying data-a11y-slot;
 * without one the button floats in the bottom-right corner.
 *
 * Preferences live in localStorage under one key. Every suite website is
 * served from the same origin, so a choice made on one applies to all of them.
 * Nothing is sent anywhere.
 */
(function () {
    'use strict';

    var STORAGE_KEY = 'ee-a11y-v1';
    var SIZES = ['100', '112', '125', '150', '175', '200'];
    var FONT_HREF = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&display=swap';
    var root = document.documentElement;

    var STRINGS = {
        en: {
            skip: 'Skip to content',
            trigger: 'Accessibility',
            title: 'Accessibility',
            intro: 'Adjust how this site looks. Your choices stay in this browser and apply to every Evanescent Echo website.',
            size: 'Text size',
            font: 'Readable typeface',
            fontHint: 'Atkinson Hyperlegible, designed for low vision. Downloaded from Google Fonts when you turn it on.',
            spacing: 'More space between lines and letters',
            spacingHint: 'Helps with dyslexia and with following long paragraphs.',
            links: 'Always underline links',
            linksHint: 'Links no longer depend on colour alone.',
            contrast: 'High contrast',
            contrastHint: 'Black and white with strong colours. Follows your system setting until you change it.',
            motion: 'Reduce motion',
            motionHint: 'Stops animations and transitions. Follows your system setting until you change it.',
            focus: 'Stronger focus outline',
            focusHint: 'A thicker ring around whatever has keyboard focus.',
            reset: 'Reset',
            done: 'Done',
            close: 'Close'
        },
        es: {
            skip: 'Saltar al contenido',
            trigger: 'Accesibilidad',
            title: 'Accesibilidad',
            intro: 'Ajusta cómo se ve este sitio. Tus elecciones se guardan en este navegador y se aplican a todas las webs de Evanescent Echo.',
            size: 'Tamaño del texto',
            font: 'Tipografía legible',
            fontHint: 'Atkinson Hyperlegible, diseñada para baja visión. Se descarga de Google Fonts al activarla.',
            spacing: 'Más espacio entre líneas y letras',
            spacingHint: 'Ayuda con la dislexia y a seguir párrafos largos.',
            links: 'Subrayar siempre los enlaces',
            linksHint: 'Los enlaces dejan de depender solo del color.',
            contrast: 'Alto contraste',
            contrastHint: 'Blanco y negro con colores intensos. Sigue el ajuste de tu sistema hasta que lo cambies.',
            motion: 'Reducir el movimiento',
            motionHint: 'Detiene animaciones y transiciones. Sigue el ajuste de tu sistema hasta que lo cambies.',
            focus: 'Contorno de foco más visible',
            focusHint: 'Un anillo más grueso alrededor de lo que tiene el foco del teclado.',
            reset: 'Restablecer',
            done: 'Hecho',
            close: 'Cerrar'
        },
        de: {
            skip: 'Zum Inhalt springen',
            trigger: 'Barrierefreiheit',
            title: 'Barrierefreiheit',
            intro: 'Passe an, wie diese Seite aussieht. Deine Auswahl bleibt in diesem Browser und gilt für alle Evanescent-Echo-Websites.',
            size: 'Textgröße',
            font: 'Gut lesbare Schrift',
            fontHint: 'Atkinson Hyperlegible, entwickelt für Menschen mit Sehbehinderung. Wird beim Einschalten von Google Fonts geladen.',
            spacing: 'Mehr Abstand zwischen Zeilen und Buchstaben',
            spacingHint: 'Hilft bei Legasthenie und beim Folgen langer Absätze.',
            links: 'Links immer unterstreichen',
            linksHint: 'Links hängen nicht mehr nur von der Farbe ab.',
            contrast: 'Hoher Kontrast',
            contrastHint: 'Schwarz und Weiß mit kräftigen Farben. Folgt deiner Systemeinstellung, bis du sie änderst.',
            motion: 'Bewegung reduzieren',
            motionHint: 'Stoppt Animationen und Übergänge. Folgt deiner Systemeinstellung, bis du sie änderst.',
            focus: 'Deutlicherer Fokusrahmen',
            focusHint: 'Ein dickerer Ring um das Element mit dem Tastaturfokus.',
            reset: 'Zurücksetzen',
            done: 'Fertig',
            close: 'Schließen'
        },
        fr: {
            skip: 'Aller au contenu',
            trigger: 'Accessibilité',
            title: 'Accessibilité',
            intro: 'Réglez l’apparence de ce site. Vos choix restent dans ce navigateur et s’appliquent à tous les sites Evanescent Echo.',
            size: 'Taille du texte',
            font: 'Police lisible',
            fontHint: 'Atkinson Hyperlegible, conçue pour la basse vision. Téléchargée depuis Google Fonts quand vous l’activez.',
            spacing: 'Plus d’espace entre les lignes et les lettres',
            spacingHint: 'Aide en cas de dyslexie et pour suivre les longs paragraphes.',
            links: 'Toujours souligner les liens',
            linksHint: 'Les liens ne dépendent plus seulement de la couleur.',
            contrast: 'Contraste élevé',
            contrastHint: 'Noir et blanc avec des couleurs franches. Suit le réglage de votre système jusqu’à ce que vous le changiez.',
            motion: 'Réduire les animations',
            motionHint: 'Arrête les animations et les transitions. Suit le réglage de votre système jusqu’à ce que vous le changiez.',
            focus: 'Contour de focus plus visible',
            focusHint: 'Un anneau plus épais autour de l’élément qui a le focus du clavier.',
            reset: 'Réinitialiser',
            done: 'Terminé',
            close: 'Fermer'
        },
        it: {
            skip: 'Vai al contenuto',
            trigger: 'Accessibilità',
            title: 'Accessibilità',
            intro: 'Regola l’aspetto di questo sito. Le tue scelte restano in questo browser e valgono per tutti i siti Evanescent Echo.',
            size: 'Dimensione del testo',
            font: 'Carattere leggibile',
            fontHint: 'Atkinson Hyperlegible, progettato per l’ipovisione. Scaricato da Google Fonts quando lo attivi.',
            spacing: 'Più spazio tra righe e lettere',
            spacingHint: 'Aiuta con la dislessia e a seguire i paragrafi lunghi.',
            links: 'Sottolinea sempre i link',
            linksHint: 'I link non dipendono più solo dal colore.',
            contrast: 'Contrasto elevato',
            contrastHint: 'Bianco e nero con colori decisi. Segue l’impostazione del sistema finché non la cambi.',
            motion: 'Riduci il movimento',
            motionHint: 'Ferma animazioni e transizioni. Segue l’impostazione del sistema finché non la cambi.',
            focus: 'Contorno del focus più visibile',
            focusHint: 'Un anello più spesso attorno all’elemento che ha il focus della tastiera.',
            reset: 'Ripristina',
            done: 'Fatto',
            close: 'Chiudi'
        },
        pt: {
            skip: 'Ir para o conteúdo',
            trigger: 'Acessibilidade',
            title: 'Acessibilidade',
            intro: 'Ajuste a aparência deste site. Suas escolhas ficam neste navegador e valem para todos os sites da Evanescent Echo.',
            size: 'Tamanho do texto',
            font: 'Fonte legível',
            fontHint: 'Atkinson Hyperlegible, criada para baixa visão. Baixada do Google Fonts quando você a ativa.',
            spacing: 'Mais espaço entre linhas e letras',
            spacingHint: 'Ajuda com a dislexia e a acompanhar parágrafos longos.',
            links: 'Sempre sublinhar os links',
            linksHint: 'Os links deixam de depender só da cor.',
            contrast: 'Alto contraste',
            contrastHint: 'Preto e branco com cores fortes. Segue a configuração do sistema até você mudá-la.',
            motion: 'Reduzir o movimento',
            motionHint: 'Interrompe animações e transições. Segue a configuração do sistema até você mudá-la.',
            focus: 'Contorno de foco mais visível',
            focusHint: 'Um anel mais grosso em volta do que tem o foco do teclado.',
            reset: 'Restaurar',
            done: 'Concluído',
            close: 'Fechar'
        },
        ru: {
            skip: 'Перейти к содержимому',
            trigger: 'Доступность',
            title: 'Доступность',
            intro: 'Настройте вид этого сайта. Ваш выбор хранится в этом браузере и действует на всех сайтах Evanescent Echo.',
            size: 'Размер текста',
            font: 'Удобочитаемый шрифт',
            fontHint: 'Atkinson Hyperlegible, создан для людей со слабым зрением. Загружается из Google Fonts при включении.',
            spacing: 'Больше интервала между строками и буквами',
            spacingHint: 'Помогает при дислексии и при чтении длинных абзацев.',
            links: 'Всегда подчёркивать ссылки',
            linksHint: 'Ссылки больше не различаются только цветом.',
            contrast: 'Высокая контрастность',
            contrastHint: 'Чёрное и белое с яркими цветами. Следует настройке системы, пока вы её не измените.',
            motion: 'Уменьшить движение',
            motionHint: 'Останавливает анимации и переходы. Следует настройке системы, пока вы её не измените.',
            focus: 'Более заметная рамка фокуса',
            focusHint: 'Более толстое кольцо вокруг элемента с фокусом клавиатуры.',
            reset: 'Сбросить',
            done: 'Готово',
            close: 'Закрыть'
        },
        ja: {
            skip: '本文へ移動',
            trigger: 'アクセシビリティ',
            title: 'アクセシビリティ',
            intro: 'このサイトの見た目を調整できます。設定はこのブラウザに保存され、Evanescent Echo のすべてのサイトに適用されます。',
            size: '文字の大きさ',
            font: '読みやすい書体',
            fontHint: 'ロービジョン向けに設計された Atkinson Hyperlegible。オンにすると Google Fonts から読み込みます。',
            spacing: '行間と文字間を広げる',
            spacingHint: 'ディスレクシアや長い段落を読むときに役立ちます。',
            links: 'リンクに常に下線を引く',
            linksHint: 'リンクを色だけで区別しなくなります。',
            contrast: 'ハイコントラスト',
            contrastHint: '白と黒にはっきりした色。変更するまではシステムの設定に従います。',
            motion: '動きを減らす',
            motionHint: 'アニメーションと切り替え効果を止めます。変更するまではシステムの設定に従います。',
            focus: 'フォーカス枠を強調',
            focusHint: 'キーボードのフォーカスがある要素の周りに太い枠を表示します。',
            reset: 'リセット',
            done: '完了',
            close: '閉じる'
        },
        ko: {
            skip: '본문으로 건너뛰기',
            trigger: '접근성',
            title: '접근성',
            intro: '이 사이트가 보이는 방식을 조정하세요. 선택한 설정은 이 브라우저에 저장되며 모든 Evanescent Echo 웹사이트에 적용됩니다.',
            size: '글자 크기',
            font: '읽기 쉬운 글꼴',
            fontHint: '저시력을 위해 설계된 Atkinson Hyperlegible. 켜면 Google Fonts에서 내려받습니다.',
            spacing: '줄 간격과 글자 간격 넓히기',
            spacingHint: '난독증이 있거나 긴 문단을 읽을 때 도움이 됩니다.',
            links: '링크에 항상 밑줄 표시',
            linksHint: '링크를 색으로만 구분하지 않습니다.',
            contrast: '고대비',
            contrastHint: '검정과 흰색에 선명한 색. 바꾸기 전까지는 시스템 설정을 따릅니다.',
            motion: '움직임 줄이기',
            motionHint: '애니메이션과 전환 효과를 멈춥니다. 바꾸기 전까지는 시스템 설정을 따릅니다.',
            focus: '더 잘 보이는 포커스 테두리',
            focusHint: '키보드 포커스가 있는 요소 주위에 더 두꺼운 테두리를 표시합니다.',
            reset: '초기화',
            done: '완료',
            close: '닫기'
        },
        zh: {
            skip: '跳到正文',
            trigger: '无障碍',
            title: '无障碍',
            intro: '调整本网站的显示方式。你的选择保存在此浏览器中，并适用于所有 Evanescent Echo 网站。',
            size: '文字大小',
            font: '易读字体',
            fontHint: 'Atkinson Hyperlegible，专为低视力设计。开启时从 Google Fonts 下载。',
            spacing: '加大行距和字距',
            spacingHint: '有助于阅读障碍者和阅读长段落。',
            links: '始终为链接加下划线',
            linksHint: '链接不再只靠颜色区分。',
            contrast: '高对比度',
            contrastHint: '黑白配色加鲜明颜色。在你更改之前跟随系统设置。',
            motion: '减少动态效果',
            motionHint: '停止动画和过渡效果。在你更改之前跟随系统设置。',
            focus: '更明显的焦点轮廓',
            focusHint: '在获得键盘焦点的元素周围显示更粗的边框。',
            reset: '重置',
            done: '完成',
            close: '关闭'
        }
    };

    var DEFAULTS = {
        text: '100',
        font: false,
        spacing: false,
        links: false,
        contrast: null, // null = follow prefers-contrast
        motion: null,   // null = follow prefers-reduced-motion
        focus: false
    };

    function media(query) {
        try { return window.matchMedia(query).matches; } catch (e) { return false; }
    }

    function load() {
        var prefs = Object.assign({}, DEFAULTS);
        try {
            var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
            Object.keys(DEFAULTS).forEach(function (key) {
                if (Object.prototype.hasOwnProperty.call(saved, key)) prefs[key] = saved[key];
            });
        } catch (e) { /* storage blocked or corrupt: defaults */ }
        if (SIZES.indexOf(String(prefs.text)) < 0) prefs.text = DEFAULTS.text;
        return prefs;
    }

    function save(prefs) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch (e) { /* not persisted */ }
    }

    function setAttr(name, value) {
        if (value === null) root.removeAttribute(name); else root.setAttribute(name, value);
    }

    function contrastOn(prefs) {
        return prefs.contrast === null ? media('(prefers-contrast: more)') : prefs.contrast === true;
    }

    function motionReduced(prefs) {
        return prefs.motion === null ? media('(prefers-reduced-motion: reduce)') : prefs.motion === true;
    }

    function ensureFont() {
        if (document.getElementById('ee-a11y-font')) return;
        var link = document.createElement('link');
        link.id = 'ee-a11y-font';
        link.rel = 'stylesheet';
        link.href = FONT_HREF;
        (document.head || root).appendChild(link);
    }

    function apply(prefs) {
        setAttr('data-a11y-text', prefs.text === '100' ? null : prefs.text);
        setAttr('data-a11y-font', prefs.font ? 'readable' : null);
        setAttr('data-a11y-spacing', prefs.spacing ? 'wide' : null);
        setAttr('data-a11y-links', prefs.links ? 'underline' : null);
        setAttr('data-a11y-contrast', contrastOn(prefs) ? 'high' : null);
        setAttr('data-a11y-motion', prefs.motion === null ? null : (prefs.motion ? 'reduce' : 'allow'));
        setAttr('data-a11y-focus', prefs.focus ? 'strong' : null);
        if (prefs.font) ensureFont();
    }

    var prefs = load();
    apply(prefs);

    // Light/dark theme before the first paint. Each site's own script sets it again
    // after the page has loaded; until then the page would show its light colours,
    // and every navigation flashed white in dark mode. All sites save the theme
    // under 'theme' ('portal-theme' is the portal's older name).
    (function () {
        var saved = null;
        try { saved = localStorage.getItem('theme') || localStorage.getItem('portal-theme'); } catch (e) { /* not saved */ }
        if (saved !== 'light' && saved !== 'dark') saved = media('(prefers-color-scheme: dark)') ? 'dark' : 'light';
        root.setAttribute('data-theme', saved);
    })();

    // Mouse/touch or keyboard: a11y.css uses it to keep the focus ring for keyboard use only on <select>
    document.addEventListener('pointerdown', function () {
        root.setAttribute('data-a11y-input', 'pointer');
    }, true);
    document.addEventListener('keydown', function (e) {
        if (!e.ctrlKey && !e.metaKey && !e.altKey) root.setAttribute('data-a11y-input', 'keyboard');
    }, true);

    function lang() {
        var code = (root.getAttribute('lang') || 'en').toLowerCase().slice(0, 2);
        return STRINGS[code] ? code : 'en';
    }

    function t(key) { return STRINGS[lang()][key]; }

    var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="4" r="2" fill="currentColor"/>' +
        '<path d="M4 7.5c2.6.8 5.3 1.2 8 1.2s5.4-.4 8-1.2M12 8.7V14m0 0-3 7m3-7 3 7" fill="none" stroke="currentColor" ' +
        'stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    var CHECKS = ['font', 'spacing', 'links', 'contrast', 'motion', 'focus'];

    function el(tag, attrs, children) {
        var node = document.createElement(tag);
        Object.keys(attrs || {}).forEach(function (k) {
            if (k === 'text') node.textContent = attrs[k];
            else node.setAttribute(k, attrs[k]);
        });
        (children || []).forEach(function (c) { node.appendChild(c); });
        return node;
    }

    function build() {
        // Skip link: first focusable thing on the page, pointing at <main>.
        var main = document.querySelector('main');
        if (main && !document.querySelector('.ee-a11y-skip')) {
            if (!main.id) main.id = 'main-content';
            if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
            var skip = el('a', { class: 'ee-a11y-skip', href: '#' + main.id, 'data-a11y-i18n': 'skip' });
            skip.addEventListener('click', function (e) {
                e.preventDefault();
                main.focus();
                main.scrollIntoView();
            });
            document.body.insertBefore(skip, document.body.firstChild);
        }

        var trigger = el('button', {
            type: 'button',
            class: 'ee-a11y-trigger',
            'aria-haspopup': 'dialog'
        });
        trigger.innerHTML = ICON;
        trigger.appendChild(el('span', { 'data-a11y-i18n': 'trigger' }));
        var slot = document.querySelector('[data-a11y-slot]');
        if (slot) slot.appendChild(trigger);
        else {
            trigger.classList.add('ee-a11y-trigger--floating');
            document.body.appendChild(trigger);
        }

        var dialog = el('dialog', { class: 'ee-a11y-dialog', 'aria-labelledby': 'ee-a11y-title' });
        var form = el('form', { method: 'dialog' });

        var close = el('button', { type: 'submit', class: 'ee-a11y-close', 'data-a11y-i18n-label': 'close' });
        close.innerHTML = '<span aria-hidden="true">×</span>';
        form.appendChild(el('div', { class: 'ee-a11y-head' }, [
            el('h2', { id: 'ee-a11y-title', 'data-a11y-i18n': 'title' }),
            close
        ]));
        form.appendChild(el('p', { class: 'ee-a11y-intro', 'data-a11y-i18n': 'intro' }));

        var sizes = el('div', { class: 'ee-a11y-sizes' });
        SIZES.forEach(function (size) {
            var input = el('input', { type: 'radio', name: 'ee-a11y-text', value: size });
            sizes.appendChild(el('label', {}, [input, document.createTextNode(size + ' %')]));
        });
        form.appendChild(el('fieldset', {}, [el('legend', { 'data-a11y-i18n': 'size' }), sizes]));

        CHECKS.forEach(function (key) {
            var id = 'ee-a11y-' + key;
            form.appendChild(el('label', { class: 'ee-a11y-option', for: id }, [
                el('input', { type: 'checkbox', id: id, name: key, 'aria-describedby': id + '-hint' }),
                el('span', { 'data-a11y-i18n': key }),
                el('small', { id: id + '-hint', 'data-a11y-i18n': key + 'Hint' })
            ]));
        });

        var reset = el('button', { type: 'button', class: 'ee-a11y-btn', 'data-a11y-i18n': 'reset' });
        var done = el('button', { type: 'submit', class: 'ee-a11y-btn ee-a11y-btn--primary', 'data-a11y-i18n': 'done' });
        form.appendChild(el('div', { class: 'ee-a11y-actions' }, [reset, done]));
        dialog.appendChild(form);
        document.body.appendChild(dialog);

        function sync() {
            form.querySelectorAll('input[name="ee-a11y-text"]').forEach(function (r) {
                r.checked = r.value === prefs.text;
            });
            form.elements.font.checked = prefs.font;
            form.elements.spacing.checked = prefs.spacing;
            form.elements.links.checked = prefs.links;
            form.elements.contrast.checked = contrastOn(prefs);
            form.elements.motion.checked = motionReduced(prefs);
            form.elements.focus.checked = prefs.focus;
        }

        form.addEventListener('change', function (e) {
            var target = e.target;
            if (target.name === 'ee-a11y-text') prefs.text = target.value;
            else if (CHECKS.indexOf(target.name) >= 0) prefs[target.name] = target.checked;
            save(prefs);
            apply(prefs);
        });

        reset.addEventListener('click', function () {
            prefs = Object.assign({}, DEFAULTS);
            try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* nothing saved */ }
            apply(prefs);
            sync();
        });

        trigger.addEventListener('click', function () {
            sync();
            if (typeof dialog.showModal === 'function') dialog.showModal();
            else dialog.setAttribute('open', '');
        });
        dialog.addEventListener('close', function () { trigger.focus(); });

        function translate() {
            document.querySelectorAll('[data-a11y-i18n]').forEach(function (node) {
                node.textContent = t(node.getAttribute('data-a11y-i18n'));
            });
            document.querySelectorAll('[data-a11y-i18n-label]').forEach(function (node) {
                node.setAttribute('aria-label', t(node.getAttribute('data-a11y-i18n-label')));
            });
            dialog.setAttribute('lang', lang());
        }
        translate();
        new MutationObserver(translate).observe(root, { attributes: true, attributeFilter: ['lang'] });
    }

    // Follow system changes while the visitor has not chosen.
    ['(prefers-contrast: more)', '(prefers-reduced-motion: reduce)'].forEach(function (q) {
        try {
            window.matchMedia(q).addEventListener('change', function () { apply(prefs); });
        } catch (e) { /* old browser: applied on next load */ }
    });

    // Another tab of a suite website changed the preferences.
    window.addEventListener('storage', function (e) {
        if (e.key === STORAGE_KEY || e.key === null) { prefs = load(); apply(prefs); }
    });

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
    else build();
})();
