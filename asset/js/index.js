/**
 * Paramètres de l'horloge
 */
const SIZE = 86;
const CLASS_LIST = ['visible', 'close', 'far', 'far', 'distant', 'distant'];
const USE_24H_CLOCK = true;

/**
 * Mise en cache des éléments du DOM
 */
const COLUMNS = Array.from(document.querySelectorAll('.column'));
const COLUMN_CHILDREN = COLUMNS.map(col => Array.from(col.children));

// État précédent pour éviter les mises à jour inutiles
let lastClockString = '';

/**
 * Formate un nombre sur 2 chiffres
 */
const pad = (n) => (n < 10 ? '0' + n : String(n));

/**
 * Récupère l'heure actuelle sous forme de chaîne HHMMSS
 */
function getClockString() {
    const d = new Date();
    const h = USE_24H_CLOCK ? d.getHours() : d.getHours() % 12 || 12;
    const m = d.getMinutes();
    const s = d.getSeconds();
    return pad(h) + pad(m) + pad(s);
}

/**
 * Met à jour l'affichage
 */
function update() {
    const currentClockString = getClockString();

    // Si l'heure n'a pas changé, on ne fait rien
    if (currentClockString === lastClockString) {
        requestAnimationFrame(update);
        return;
    }

    // Parcourt chaque chiffre de l'horloge
    for (let i = 0; i < COLUMNS.length; i++) {
        const char = currentClockString[i];
        
        if (char !== lastClockString[i]) {
            const n = +char; // Conversion rapide
            const column = COLUMNS[i];
            const children = COLUMN_CHILDREN[i];

            // Positionnement
            const offset = -n * SIZE;
            column.style.transform = `translateY(calc(50vh + ${offset}px - ${SIZE / 2}px))`;

            // Classes
            for (let j = 0; j < children.length; j++) {
                const diff = Math.abs(n - j);
                const className = `num ${CLASS_LIST[diff] || ''}`;
                
                if (children[j].className !== className) {
                    children[j].className = className;
                }
            }
        }
    }


    lastClockString = currentClockString;
    requestAnimationFrame(update);
}

// Lancement de la boucle d'animation
requestAnimationFrame(update);

