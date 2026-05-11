// Objetos parlantes - Script
const MODELS_URL = "https://gen.pollinations.ai/image/models";
const GENERATE_URL = "https://gen.pollinations.ai/image/";

// Plantillas por defecto (desde JSON.txt) para garantizar disponibilidad
const DEFAULT_TEMPLATES = {
    "page_1": {
        "paleta_colores": ["#FFFFFF", "#000000", "#D9D9D9"],
        "tipografia": {
            "principal": "Sans-serif moderna",
            "secundaria": "Serif clásica",
            "estilo": "Minimalista y profesional"
        },
        "estilo_ilustracion": "No aplica (Diseño basado en texto)",
        "estructura": "Composición minimalista con enfoque central en el texto sobre fondo blanco",
        "elementos_decorativos": ["Espacio en blanco", "Línea de corte"],
        "tono_visual": "Limpio, sobrio, profesional"
    },
    "page_2": {
        "paleta_colores": ["#FFFFFF", "#000000"],
        "tipografia": {
            "principal": "Sans-serif negrita (Bold)",
            "secundaria": "Serif elegante",
            "estilo": "Corporativo y editorial"
        },
        "estilo_ilustracion": "No aplica (Diseño tipográfico)",
        "estructura": "Jerarquía vertical con el título principal en la parte superior y subtítulo debajo",
        "elementos_decorativos": ["Divisores invisibles"],
        "tono_visual": "Informativo, serio, tecnológico"
    },
    "page_3": {
        "paleta_colores": ["#1A1A40", "#00E5FF", "#5B21B6", "#FFFFFF"],
        "tipografia": {
            "principal": "Sans-serif geométrica/futurista",
            "secundaria": "Sans-serif condensada",
            "estilo": "High-tech y dinámico"
        },
        "estilo_ilustracion": "Renderizado 3D de extremidades robóticas hiperrealistas interactuando con una interfaz digital",
        "estructura": "Composición simétrica con manos robóticas a los costados señalando un panel central flotante",
        "elementos_decorativos": ["Rejilla de perspectiva (grid)", "Brillos de luz (lens flare)", "Marcos de interfaz de usuario (UI)", "Degradados de neón"],
        "tono_visual": "Futurista, tecnológico, innovador"
    },
    "page_4": {
        "paleta_colores": ["#0B132B", "#5BC0BE", "#FFFFFF", "#3A506B"],
        "tipografia": {
            "principal": "Sans-serif minimalista",
            "secundaria": "Sans-serif ligera",
            "estilo": "Científico y sofisticado"
        },
        "estilo_ilustracion": "Ilustración digital detallada de un perfil humanoide robótico con el cerebro expuesto mostrando circuitos brillantes",
        "estructura": "Primer plano lateral (perfil) del sujeto ocupando la mayor parte del encuadre, con texto alineado a un costado",
        "elementos_decorativos": ["Nodos de red (red neuronal)", "Circuitos integrados", "Partículas de luz", "Desenfoque de fondo"],
        "tono_visual": "Analítico, vanguardista, inteligente"
    },
    "page_5": {
        "paleta_colores": ["#FFFFFF", "#000000"],
        "tipografia": {
            "principal": "Sans-serif de alto impacto",
            "secundaria": "Sans-serif regular",
            "estilo": "Directo y audaz"
        },
        "estilo_ilustracion": "No aplica (Portada de sección)",
        "estructura": "Centrado tipográfico sobre fondo neutro",
        "elementos_decorativos": ["Bloques de color"],
        "tono_visual": "Seguro, técnico, urgente"
    },
    "page_6": {
        "paleta_colores": ["#FFB7C5", "#FF7F50", "#FFFFFF", "#F0EAD6"],
        "tipografia": {
            "principal": "Sans-serif redondeada y gruesa",
            "secundaria": "Sans-serif ligera",
            "estilo": "Abstracto y suave"
        },
        "estilo_ilustracion": "Arte digital abstracto con cintas translúcidas de colores cálidos que rodean una tarjeta central flotante",
        "estructura": "Composición dinámica con movimiento radial hacia el centro",
        "elementos_decorativos": ["Cintas 3D", "Transparencias", "Sombras suaves", "Marcas de encuadre fotográfico"],
        "tono_visual": "Inspirador, creativo, etéreo"
    },
    "page_7": {
        "paleta_colores": ["#FFFFFF", "#E0E0E0", "#000000"],
        "tipografia": {
            "principal": "Sans-serif funcional",
            "secundaria": "Monospace (para datos)",
            "estilo": "Estructurado y educativo"
        },
        "estilo_ilustracion": "Diseño de interfaz de documento o plantilla",
        "estructura": "Disposición tipo cuadrícula para toma de notas o revisión de libros",
        "elementos_decorativos": ["Líneas horizontales", "Cajas de texto", "Numeración"],
        "tono_visual": "Organizado, académico, útil"
    },
    "page_8": {
        "paleta_colores": ["#FFD700", "#000000", "#FFFFFF"],
        "tipografia": {
            "principal": "Display tipo bloque (Comic style)",
            "secundaria": "Sans-serif negrita",
            "estilo": "Lúdico y llamativo"
        },
        "estilo_ilustracion": "Estilo de arte pop o cómic con alto contraste",
        "estructura": "Título dominante en la parte superior con énfasis en palabras clave de gran tamaño",
        "elementos_decorativos": ["Bordes gruesos", "Signos de exclamación", "Efectos de sombreado"],
        "tono_visual": "Divertido, enérgico, juvenil"
    },
    "page_9": {
        "paleta_colores": ["#00BFFF", "#FFFFFF", "#F5F5DC", "#808080"],
        "tipografia": {
            "principal": "Sans-serif condensada",
            "secundaria": "Sans-serif ligera (cuerpo de texto)",
            "estilo": "Editorial de concienciación"
        },
        "estilo_ilustracion": "Fotografía o renderizado de temática ambiental (hielo/ártico)",
        "estructura": "Titulares grandes con bloques de datos estadísticos superpuestos",
        "elementos_decorativos": ["Textura de hielo", "Icono de advertencia", "Espaciado amplio"],
        "tono_visual": "Informativo, urgente, ambiental"
    },
    "page_10": {
        "paleta_colores": ["#4B2C20", "#D2691E", "#FFFFFF", "#000000"],
        "tipografia": {
            "principal": "Sans-serif moderna",
            "secundaria": "Serif cursiva (para énfasis)",
            "estilo": "Gastronómico y editorial"
        },
        "estilo_ilustracion": "Fotografía de producto (comida) en alta resolución con enfoque en texturas",
        "estructura": "Imagen de pastel de chocolate en el centro con texto lateral y un círculo distintivo para el volumen",
        "elementos_decorativos": ["Círculo flotante (badge)", "Goteo de chocolate", "Fondo de color sólido"],
        "tono_visual": "Apetitoso, casero, elegante"
    },
    "page_11": {
        "paleta_colores": ["#AEEEEE", "#FFB6C1", "#F0FFF0", "#000000"],
        "tipografia": {
            "principal": "Serif estilizada (tipo revista de moda)",
            "secundaria": "Sans-serif geométrica",
            "estilo": "Vanguardista y chic"
        },
        "estilo_ilustracion": "Fotografía de moda con tratamiento de color tipo pastel y collage",
        "estructura": "Superposición de retratos con el título de la revista integrado en la parte superior",
        "elementos_decorativos": ["Código de barras", "Marcos de color", "Efecto de capas"],
        "tono_visual": "Juvenil, artístico, moderno"
    },
    "page_12": {
        "paleta_colores": ["#800020", "#FFA500", "#FFFFFF", "#000000"],
        "tipografia": {
            "principal": "Serif elegante y delgada",
            "secundaria": "Script (manuscrita)",
            "estilo": "Rebelde y sofisticado"
        },
        "estilo_ilustracion": "Fotografía de retrato con iluminación dramática y actitud cinematográfica",
        "estructura": "Imagen a sangre (full bleed) con texto manuscrito superpuesto en la parte inferior",
        "elementos_decorativos": ["Filtro de color cálido", "Tipografía manuscrita fluida"],
        "tono_visual": "Audaz, expresivo, editorial"
    },
    "page_13": {
        "paleta_colores": ["#E1AD01", "#000000", "#F0E68C", "#FFFFFF"],
        "tipografia": {
            "principal": "Sans-serif extra negrita (Extra Bold)",
            "secundaria": "Sans-serif regular",
            "estilo": "Narrativo e ilustrativo"
        },
        "estilo_ilustracion": "Ilustración surrealista y detallada que brota de un libro abierto, mostrando un rostro y el mundo",
        "estructura": "Ilustración central compleja con burbuja de diálogo para el título secundario",
        "elementos_decorativos": ["Burbuja de texto (speech bubble)", "Elementos flotantes (planetas, estrellas)", "Degradados suaves"],
        "tono_visual": "Imaginativo, literario, soñador"
    },
    "page_14": {
        "paleta_colores": ["#000000", "#FFD700", "#FFFFFF", "#2F4F4F"],
        "tipografia": {
            "principal": "Script/Cursiva elegante",
            "secundaria": "Sans-serif con mucho espaciado (tracking)",
            "estilo": "Festivo y formal"
        },
        "estilo_ilustracion": "Fondo fotográfico desenfocado con luces tipo bokeh",
        "estructura": "Composición centrada con jerarquía clara de fecha y lugar",
        "elementos_decorativos": ["Destellos de estrellas", "Líneas divisorias finas", "Efecto bokeh"],
        "tono_visual": "Celebratorio, nocturno, elegante"
    },
    "page_15": {
        "paleta_colores": ["#FFFF00", "#FF0000", "#000000", "#FFFFFF"],
        "tipografia": {
            "principal": "Sans-serif de impacto (Impact style)",
            "secundaria": "Sans-serif estándar",
            "estilo": "Promocional y comercial"
        },
        "estilo_ilustracion": "Collage de fotografías circulares de comida sobre fondo vibrante",
        "estructura": "Disposición diagonal dividida en dos: imágenes arriba, información de contacto abajo",
        "elementos_decorativos": ["Iconos de oferta ($30)", "Líneas de explosión (sunburst)", "Botón de acción (Order Now)"],
        "tono_visual": "Llamativo, comercial, activo"
    },
    "page_16": {
        "paleta_colores": ["#000000", "#00BFFF", "#FFFFFF"],
        "tipografia": {
            "principal": "Sans-serif geométrica moderna",
            "secundaria": "Sans-serif ligera",
            "estilo": "Identidad corporativa"
        },
        "estilo_ilustracion": "Logo vectorial de una doble hélice de ADN estilizada dentro de un círculo",
        "estructura": "Logo centrado sobre fondo negro sólido",
        "elementos_decorativos": ["Círculo incompleto", "Nodos circulares en el ADN"],
        "tono_visual": "Tecnológico, médico, minimalista"
    },
    "page_17": {
        "paleta_colores": ["#0077BE", "#FFFFFF", "#F5F5DC", "#FF69B4"],
        "tipografia": {
            "principal": "Serif clásica de gran tamaño (Trajan style)",
            "secundaria": "Sans-serif limpia para bloques laterales",
            "estilo": "Revista de viajes premium"
        },
        "estilo_ilustracion": "Fotografía de paisaje de alta calidad (Santorini, Grecia)",
        "estructura": "Imagen de fondo completa con bloques de texto alineados a la izquierda y un sello de guía abajo",
        "elementos_decorativos": ["Sello circular (badge)", "Flores de buganvilla enmarcando la esquina", "Líneas sutiles"],
        "tono_visual": "Aspiracional, soleado, cultural"
    },
    "page_18": {
        "paleta_colores": ["#E67E22", "#FFFFFF", "#000000"],
        "tipografia": {
            "principal": "Serif decorativa",
            "secundaria": "Sans-serif",
            "estilo": "Étnico y editorial"
        },
        "estilo_ilustracion": "Retrato fotográfico con textura artística o granulada",
        "estructura": "Retrato de primer plano ocupando la mayor parte de la página",
        "elementos_decorativos": ["Bordes estilizados", "Filtro de tono tierra"],
        "tono_visual": "Cálido, humano, artístico"
    },
    "page_19": {
        "paleta_colores": ["#2D5A27", "#F39C12", "#FFFFFF", "#E74C3C"],
        "tipografia": {
            "principal": "Serif moderna y ancha",
            "secundaria": "Sans-serif minimalista",
            "estilo": "Bienestar y estilo de vida"
        },
        "estilo_ilustracion": "Ilustración digital de una mujer con flores y hojas integradas en su cabello y entorno, estilo artístico",
        "estructura": "Imagen central artística con titulares laterales que siguen la verticalidad del diseño",
        "elementos_decorativos": ["Ilustraciones botánicas", "Círculo solar de fondo", "Código de barras"],
        "tono_visual": "Sereno, consciente, natural"
    },
    "page_20": {
        "paleta_colores": ["#2980B9", "#FFFFFF", "#D35400", "#F1C40F"],
        "tipografia": {
            "principal": "Serif clásica y autoritaria",
            "secundaria": "Sans-serif para guías",
            "estilo": "Editorial de viajes clásica"
        },
        "estilo_ilustracion": "Fotografía pintoresca de una ciudad europea junto a un río (Florencia)",
        "estructura": "Paisaje urbano completo con múltiples llamadas de texto (callouts) para consejos y secciones",
        "elementos_decorativos": ["Icono de maleta", "Sello circular de 'Guía Completa'", "Letrero de menú de café"],
        "tono_visual": "Explorador, histórico, acogedor"
    }
};

let TEMPLATES = DEFAULT_TEMPLATES;

// Construye un resumen textual de la plantilla para usar como system prompt
function templateToPrompt(templateObj) {
    if (!templateObj) return '';
    const colores = templateObj.paleta_colores ? `Paleta de colores: ${templateObj.paleta_colores.join(', ')}.` : '';
    const tipografia = templateObj.tipografia ? `Tipografía principal: ${templateObj.tipografia.principal}. Estilo: ${templateObj.tipografia.estilo}.` : '';
    const ilustracion = templateObj.estilo_ilustracion ? `Estilo de ilustración: ${templateObj.estilo_ilustracion}.` : '';
    const estructura = templateObj.estructura ? `Estructura: ${templateObj.estructura}.` : '';
    const decorativos = templateObj.elementos_decorativos ? `Elementos decorativos: ${templateObj.elementos_decorativos.join(', ')}.` : '';
    const tono = templateObj.tono_visual ? `Tono visual: ${templateObj.tono_visual}.` : '';
    return `${colores} ${tipografia} ${ilustracion} ${estructura} ${decorativos} ${tono}`.trim();
}

// Construye instrucciones específicas para la generación de infografías
function buildInfographicsInstructions() {
    return `ESTRUCTURA DE INFOGRAFÍA:
- Crear entre 5 a 8 bloques temáticos claros y diferenciados
- Cada bloque debe tener un encabezado descriptivo y conciso
- Contenido resumido: frases cortas (máximo 15-20 palabras por frase)
- Usar viñetas (bullets) en lugar de párrafos extensos
- Lenguaje directo, claro y fácil de entender
- Incluir un título impactante y memorable en la parte superior
- Utilizar íconos, símbolos o elementos visuales para separar bloques
- Datos y cifras destacadas con tipografía más grande
- Máximo 2-3 niveles de jerarquía tipográfica`;
}

// Fallback de objetos (si el PDF no se puede parsear) - ampliado a 50
const FALLBACK_OBJECTS = [
"Apple","Ball","Book","Chair","Clock","Cup","Candle","Car","Cat","Dog",
"Phone","Lamp","Spoon","Fork","Pencil","Backpack","Guitar","Hat","Shoe","Watch",
"Balloon","Bottle","Camera","Glasses","Key","Paintbrush","Plant","Radio","Robot","Teddy Bear",
"Toothbrush","Umbrella","Violin","Wallet","Bottlecap","Kettle","Teapot","Microwave","Toaster","Basket",
"Mirror","Clockwork","Lantern","Stool","Map","Globe","BottleOpener","Compass","Binoculars","Calculator"
];

// Traducciones español (mapa para los objetos por defecto)
const TRANSLATIONS_ES = {
    "Apple":"Manzana","Ball":"Pelota","Book":"Libro","Chair":"Silla","Clock":"Reloj","Cup":"Taza","Candle":"Vela","Car":"Coche","Cat":"Gato","Dog":"Perro",
    "Phone":"Teléfono","Lamp":"Lámpara","Spoon":"Cuchara","Fork":"Tenedor","Pencil":"Lápiz","Backpack":"Mochila","Guitar":"Guitarra","Hat":"Sombrero","Shoe":"Zapato","Watch":"Reloj",
    "Balloon":"Globo","Bottle":"Botella","Camera":"Cámara","Glasses":"Gafas","Key":"Llave","Paintbrush":"Pincel","Plant":"Planta","Radio":"Radio","Robot":"Robot","Teddy Bear":"Osito",
    "Toothbrush":"Cepillo de dientes","Umbrella":"Paraguas","Violin":"Violín","Wallet":"Cartera","Bottlecap":"Tapón","Kettle":"Hervidor","Teapot":"Tetera","Microwave":"Microondas","Toaster":"Tostadora","Basket":"Cesta",
    "Mirror":"Espejo","Clockwork":"Mecanismo de reloj","Lantern":"Linterna","Stool":"Taburete","Map":"Mapa","Globe":"Globo terráqueo","BottleOpener":"Abrelatas","Compass":"Brújula","Binoculars":"Binoculares","Calculator":"Calculadora"
};

// Estado actual (no objetos ahora sino plantillas)
let currentLang = 'en';

document.addEventListener('DOMContentLoaded', () => {
    // restore API key
    const saved = localStorage.getItem('pollinations_api_key');
    if (saved) document.getElementById('apiKeyInput').value = saved;

    document.getElementById('loadPdfBtn') && (document.getElementById('loadPdfBtn').onclick = () => loadPdfObjects());
    document.getElementById('genImageBtn') && (document.getElementById('genImageBtn').onclick = () => generateImageFromPrompt());

    // Cargar plantillas desde JSON.txt y luego modelos remotos
    loadTemplatesFromJSON();
    fetchAndPopulateModels();
    // attempt automatic load (silently) if PDF exists
    fetch('./OBJETOS PARLANTES.pdf', { method: 'HEAD' }).then(r => { if (r.ok) loadPdfObjects(); }).catch(()=>{});
});
    (function(){
        // Small UI glue: personalizado accept button, studio inclusion, and prompt auto-update
        const waitFor = (id)=>{let i=0; return new Promise((res)=>{const t=setInterval(()=>{i++; if(document.getElementById(id)|| i>50){clearInterval(t); res(document.getElementById(id));}},50);});};

        Promise.all([waitFor('object_select')]).then(nodes=>{
            const objectSelect = document.getElementById('object_select');
            // when plantilla changes, update system prompt preview
            objectSelect.addEventListener('change', ()=> updatePromptsForSelection());
            // inputs that affect prompt
            const rev = document.getElementById('revista_nombre');
            const edi = document.getElementById('editorial_input');
            if (rev) rev.addEventListener('input', updatePromptsForSelection);
            if (edi) edi.addEventListener('input', updatePromptsForSelection);
        });
    })();

async function loadPdfObjects() {
    const pdfPath = './OBJETOS PARLANTES.pdf';
    try {
        const loadingTask = pdfjsLib.getDocument(pdfPath);
        const pdf = await loadingTask.promise;
        let fullText = '';
        for (let i=1;i<=Math.min(10,pdf.numPages);i++){
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            const strs = content.items.map(s=>s.str).join(' ');
            fullText += '\n' + strs;
        }

        // sencillo: separar por saltos, comas o puntos y filtrar tokens útiles
        const tokens = fullText.split(/\n|,|\.|;|\t/).map(t=>t.trim()).filter(t=>t.length>1);
        const uniques = [];
        for (const t of tokens) {
            const clean = t.replace(/[^ -\u007F\w\s\-]/g,'').trim();
            if (!clean) continue;
            if (clean.length > 60) continue;
            if (!uniques.includes(clean)) uniques.push(clean);
            if (uniques.length>=50) break;
        }
        if (uniques.length >= 8) {
            // store english originals
            currentObjectsEnglish = uniques.slice(0,50);
            // generate spanish translations using map when possible
            currentObjectsSpanish = currentObjectsEnglish.map(e => TRANSLATIONS_ES[e] || e);
            populateObjectSelect(currentLang === 'es' ? currentObjectsSpanish : currentObjectsEnglish);
            return;
        }
    } catch (e) { console.warn('PDF parse failed', e); }
    // fallback
    // populate fallback and set current arrays
    currentObjectsEnglish = FALLBACK_OBJECTS.slice(0,50);
    currentObjectsSpanish = currentObjectsEnglish.map(e => TRANSLATIONS_ES[e] || e);
    populateObjectSelect(currentLang === 'es' ? currentObjectsSpanish : currentObjectsEnglish);
}

// Cargar plantillas desde JSON.txt
async function loadTemplatesFromJSON() {
    try {
        const resp = await fetch('./JSON.txt');
        const data = await resp.json();
        TEMPLATES = data;
        // populate selector with Modelo 1..20
        const sel = document.getElementById('object_select');
        if (!sel) return;
        // hidden input holds selected template key
        sel.value = 'page_1';
        renderTemplateThumbnails();
        updatePromptsForSelection();
    } catch (e) {
        console.warn('No se pudo cargar JSON.txt', e);
        // fallback: populate Modelo 1..20 without details
        const sel = document.getElementById('object_select');
        if (!sel) return;
        sel.value = 'page_1';
        renderTemplateThumbnails();
    }
}

// Render thumbnails for each plantilla into #template_list
function renderTemplateThumbnails(){
    const container = document.getElementById('template_list');
    const sel = document.getElementById('object_select');
    if (!container || !sel) return;
    container.innerHTML = '';
    const key = getApiKey();
    const templateKeys = Object.keys(TEMPLATES).slice(0,20);
    templateKeys.forEach((tk, idx) => {
        const card = document.createElement('div');
        card.style.display = 'flex';
        card.style.gap = '8px';
        card.style.alignItems = 'center';
        card.style.cursor = 'pointer';
        card.style.padding = '6px';
        card.style.border = '1px solid transparent';
        card.style.borderRadius = '6px';

        const img = document.createElement('img');
        img.alt = `Modelo ${idx+1}`;
        img.style.width = '100%';
        img.style.maxWidth = '100%';
        img.style.height = '110px';
        img.style.objectFit = 'cover';
        img.style.borderRadius = '4px';

        const right = document.createElement('div');
        right.style.minWidth = '80px';
        right.style.display = 'flex';
        right.style.flexDirection = 'column';
        right.style.gap = '6px';

        const label = document.createElement('div');
        label.textContent = `Modelo ${idx+1}`;
        label.style.fontSize = '13px';
        label.style.color = '#222';

        right.appendChild(label);
        card.appendChild(img);
        card.appendChild(right);

        // click selects this template
        card.addEventListener('click', ()=>{
            // mark hidden input
            sel.value = tk;
            // highlight
            Array.from(container.children).forEach(c=> c.style.border='1px solid transparent');
            card.style.border = '2px solid #007ef6';
            updatePromptsForSelection();
        });

        // highlight if current
        if (sel.value === tk) {
            card.style.border = '2px solid #007ef6';
        }

        // Use local images from the images/ folder for thumbnails (modelo1.png, modelo2.png, ...)
        const localSrc = `images/modelo${idx+1}.png`;
        img.src = localSrc;
        img.onload = ()=>{};
        img.onerror = ()=>{ img.style.background='#ddd'; img.alt='No preview'; };

        container.appendChild(card);
    });
}

function populateObjectSelect(list) {
    const sel = document.getElementById('object_select');
    if (!sel) return;
    // If object_select is a hidden input (we replaced selector by thumbnails), set its value
    const items = list.slice(0,50);
    if (sel.tagName === 'INPUT') {
        sel.value = items[0] || '';
        // refresh prompts and thumbnails
        try { renderTemplateThumbnails(); } catch(e){}
        return;
    }
    sel.innerHTML = '';
    items.forEach((it, idx) => {
        const opt = document.createElement('option');
        opt.value = it;
        opt.textContent = `${(idx+1).toString().padStart(2,'0')}. ${it}`;
        sel.appendChild(opt);
    });
    // add personalizado option at end (kept for compatibility)
    const customOpt = document.createElement('option');
    customOpt.value = 'personalizado';
    customOpt.textContent = `${(items.length+1).toString().padStart(2,'0')}. personalizado`;
    sel.appendChild(customOpt);
}

// When template changes, update prompts automatically
function updatePromptsForSelection() {
    const sel = document.getElementById('object_select');
    if (!sel) return;
    const selected = sel.value || 'page_1'; // e.g., 'page_1'
    const template = TEMPLATES[selected] || null;
    // build system prompt using template and infographic theme/purpose
    const tema = (document.getElementById('revista_nombre') && document.getElementById('revista_nombre').value.trim()) || '';
    const proposito = (document.getElementById('editorial_input') && document.getElementById('editorial_input').value.trim()) || '';
    const tplText = templateToPrompt(template);
    const infographicsInstructions = buildInfographicsInstructions();
    let systemPrompt = `Eres un experto en diseño de infografías. Usa esta plantilla como referencia de estilo visual: ${tplText}`;
    systemPrompt += `\n\n${infographicsInstructions}`;
    if (tema) systemPrompt += `\n\nTema de la infografía: "${tema}".`;
    if (proposito) systemPrompt += `\nPropósito: "${proposito}".`;
    // also include the raw JSON of the template to ensure styles are applied
    if (template) {
        try {
            const raw = JSON.stringify(template, null, 2);
            systemPrompt += `\n\nDetalles de la plantilla visual a aplicar:\n${raw}`;
        } catch (e) {
            // fallback to textual tplText already present
        }
    }
        // put into editable textarea (if exists) and expose globally
        const spArea = document.getElementById('system_prompt');
        if (spArea) {
            spArea.value = systemPrompt;
            window._systemPrompt = spArea.value;
        } else {
            window._systemPrompt = systemPrompt;
        }
        // show notice briefly
        const notice = document.getElementById('system_notice');
        if (notice) { notice.style.display = 'block'; notice.textContent = 'System prompt actualizado: ' + (systemPrompt.length>120? systemPrompt.slice(0,120)+'...': systemPrompt); setTimeout(()=>{ notice.style.display='none'; }, 4000); }
}

async function fetchAndPopulateModels() {
    // minimal implementation: try fetch remote models, else leave empty
    try {
        const resp = await fetch(MODELS_URL);
        const models = await resp.json();
        const sel = document.getElementById('img_model');
        sel.innerHTML = '';
        models.forEach(m=>{
            if (m.output_modalities && m.output_modalities.includes('image')) {
                const o = new Option(m.description || m.name, m.name);
                sel.add(o);
            }
        });
    } catch (e) {
        // fallback models
        const sel = document.getElementById('img_model');
        sel.innerHTML = '';
        ['flux','kontext','veo'].forEach(n=> sel.add(new Option(n,n)));
    }
}

function buildSystemPrompt() {
    // Build system prompt from currently selected plantilla and inputs
    updatePromptsForSelection();
}
            // Override populateObjectSelect to ensure 'personalizado' option is present
            function populateObjectSelect(list) {
                const sel = document.getElementById('object_select');
                if (!sel) return;
                sel.innerHTML = '';
                const items = (list || []).slice(0,50);
                items.forEach((it, idx) => {
                    const opt = document.createElement('option');
                    opt.value = it;
                    opt.textContent = `${(idx+1).toString().padStart(2,'0')}. ${it}`;
                    sel.appendChild(opt);
                });
                // add personalizado option at end
                const customOpt = document.createElement('option');
                customOpt.value = 'personalizado';
                customOpt.textContent = `${(items.length+1).toString().padStart(2,'0')}. personalizado`;
                sel.appendChild(customOpt);

                // ensure custom input reacts
                const cust = document.getElementById('custom_object_input');
                if (cust) {
                    cust.style.display = 'none';
                    cust.removeEventListener('input', updatePromptsForSelection);
                    cust.addEventListener('input', updatePromptsForSelection);
                }
            }

function saveKeyLocally(){ const k = document.getElementById('apiKeyInput').value.trim(); if(k) localStorage.setItem('pollinations_api_key', k); }
function saveKeyLocally(){ const k = document.getElementById('apiKeyInput').value.trim(); if(k) { localStorage.setItem('pollinations_api_key', k); renderTemplateThumbnails(); } }
function startAuthFlow(){ const redirectUrl = window.location.href.split('#')[0]; window.location.href = `https://enter.pollinations.ai/authorize?redirect_url=${encodeURIComponent(redirectUrl)}`; }

function getApiKey(){ return document.getElementById('apiKeyInput').value.trim(); }

function getImageDims() {
    const sel = document.getElementById('img_ratio');
    const val = sel ? sel.value : 'vertical';
    if (val === 'square') return 'width=1024&height=1024';
    if (val === '4:3') return 'width=1024&height=768';
    if (val === '3:4') return 'width=768&height=1024';
    // vertical (9:16) fallback
    return 'width=1152&height=2048';
}

function generateImageFromPrompt() {
    const key = getApiKey();
    if (!key) return alert('Por favor ingresa tu API key.');
    const prompt = window._systemPrompt || '';
    if (!prompt) return alert('System prompt vacío. Selecciona una plantilla y completa los campos.');
    const model = document.getElementById('img_model') ? document.getElementById('img_model').value : 'flux';
    const seed = Math.floor(Math.random() * (10000 - 1000 + 1)) + 1000;
    const url = `${GENERATE_URL}${encodeURIComponent(prompt)}?key=${key}&model=${model}&${getImageDims()}&seed=${seed}`;
    const img = document.getElementById('img-preview');
    // show transient loading message
    const loading = document.getElementById('img_loading');
    if (loading) loading.style.display = 'block';
    img.style.display = 'block';
    img.onload = () => { if (loading) loading.style.display = 'none'; };
    img.src = url;
}

// Update preview container size according to ratio selection
function updateBoxSize() {
    const sel = document.getElementById('img_ratio');
    const val = sel ? sel.value : 'vertical';
    const box = document.getElementById('img-container');
    let w = 420, h = 745;
    if (val === 'square') { w = 420; h = 420; }
    else if (val === '4:3') { w = 640; h = 480; }
    else if (val === '3:4') { w = 480; h = 640; }
    else { w = 420; h = 745; }
    if (box) { box.style.width = w + 'px'; box.style.height = h + 'px'; }
}

// Download current image displayed in preview
async function downloadCurrentImage() {
    const url = document.getElementById('img-preview').src;
    if (!url) return alert('No hay imagen para descargar.');
    try {
        const resp = await fetch(url);
        const blob = await resp.blob();
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = `objeto_parlante_${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(blobUrl);
    } catch (e) {
        window.open(url, '_blank');
    }
}

// Ensure API key helpers exist
function saveKeyLocally(){
    const el = document.getElementById('apiKeyInput');
    if (!el) return;
    const k = el.value.trim();
    if (k) localStorage.setItem('pollinations_api_key', k);
    // regenerate thumbnails when key available
    try { renderTemplateThumbnails(); } catch(e){}
}

function getApiKey(){
    const el = document.getElementById('apiKeyInput');
    return el ? el.value.trim() : '';
}

// Copy the current system prompt to clipboard (with fallback)
function copySystemPrompt() {
    const spEl = document.getElementById('system_prompt');
    const btn = document.getElementById('copyPromptBtn');
    const text = (spEl && spEl.value) ? spEl.value : (window._systemPrompt || '');
    if (!text) return alert('System prompt vacío.');
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            if (btn) {
                const prev = btn.textContent;
                btn.textContent = 'Copiado';
                setTimeout(() => { btn.textContent = prev; }, 1200);
            }
        }).catch(() => fallbackCopy(text));
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
        document.execCommand('copy');
        alert('System prompt copiado');
    } catch (e) {
        alert('No fue posible copiar automáticamente. Selecciona y copia manualmente.');
    }
    document.body.removeChild(ta);
}

// Language toggle for the prompt area
function setPromptToSpanish() {
    currentLang = 'es';
    // update prompt according to current selection and inputs
    updatePromptsForSelection();
}

function setPromptToEnglish() {
    currentLang = 'en';
    updatePromptsForSelection();
}

// Attach new controls
document.addEventListener('DOMContentLoaded', () => {
    const btnEs = document.getElementById('btnEs');
    const btnEn = document.getElementById('btnEn');
    const downloadBtn = document.getElementById('downloadBtn');
    const copyBtn = document.getElementById('copyPromptBtn');
    if (btnEs) btnEs.onclick = setPromptToSpanish;
    if (btnEn) btnEn.onclick = setPromptToEnglish;
    if (downloadBtn) downloadBtn.onclick = downloadCurrentImage;
    if (copyBtn) copyBtn.onclick = copySystemPrompt;
    const ratio = document.getElementById('img_ratio');
    if (ratio) { ratio.addEventListener('change', updateBoxSize); }
    // initialize size
    updateBoxSize();
});

// Bind plantilla and inputs and system prompt edits
document.addEventListener('DOMContentLoaded', () => {
    const sel = document.getElementById('object_select');
    if (sel) sel.addEventListener('change', updatePromptsForSelection);
    const rev = document.getElementById('revista_nombre');
    const edi = document.getElementById('editorial_input');
    const sp = document.getElementById('system_prompt');
    if (rev) rev.addEventListener('input', updatePromptsForSelection);
    if (edi) edi.addEventListener('input', updatePromptsForSelection);
    if (sp) sp.addEventListener('input', ()=>{ window._systemPrompt = sp.value; });
    // initial fill
    setTimeout(()=>{ try{ updatePromptsForSelection(); }catch(e){} }, 100);
});

// Additional initialization to ensure selector is populated and system prompt generated by default
document.addEventListener('DOMContentLoaded', () => {
    if (!currentObjectsEnglish || currentObjectsEnglish.length === 0) {
        currentObjectsEnglish = FALLBACK_OBJECTS.slice(0,50);
        currentObjectsSpanish = currentObjectsEnglish.map(e => TRANSLATIONS_ES[e] || e);
    }
    populateObjectSelect(currentLang === 'es' ? currentObjectsSpanish : currentObjectsEnglish);
    // hide PDF and gen prompt buttons (redundant safety)
    const loadBtn = document.getElementById('loadPdfBtn'); if (loadBtn) loadBtn.style.display = 'none';
    const genBtn = document.getElementById('genPromptBtn'); if (genBtn) genBtn.style.display = 'none';
    // bind actions
    const pdfBtn = document.getElementById('loadPdfBtn'); if (pdfBtn) pdfBtn.onclick = loadPdfObjects;
    const gBtn = document.getElementById('genImageBtn'); if (gBtn) gBtn.onclick = () => { const loading = document.getElementById('img_loading'); if (loading) loading.style.display = 'block'; generateImageFromPrompt(); };
    const esBtn = document.getElementById('btnEs'); if (esBtn) esBtn.onclick = () => { setPromptToSpanish(); updatePromptsForSelection(); };
    const enBtn = document.getElementById('btnEn'); if (enBtn) enBtn.onclick = () => { setPromptToEnglish(); updatePromptsForSelection(); };
    const downBtn = document.getElementById('downloadBtn'); if (downBtn) downBtn.onclick = downloadCurrentImage;
    // bind selection changes
    const objSel = document.getElementById('object_select'); if (objSel) objSel.addEventListener('change', updatePromptsForSelection);
    const emotionSel = document.getElementById('emotion_select'); if (emotionSel) emotionSel.addEventListener('change', updatePromptsForSelection);

    updateBoxSize();
    // generate system prompt by default and ensure prompts reflect first selection
    buildSystemPrompt();
    updatePromptsForSelection();
    // try fetch models
    if (typeof fetchAndPopulateModels === 'function') fetchAndPopulateModels();
});
