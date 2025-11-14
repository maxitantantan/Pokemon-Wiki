// Datos VERIFICADOS de la tabla de tipos Pokémon (Generación VI en adelante)
const pokemonTypes = [
    {
        tipo: 'Normal',
        eficazContra: ['—'],
        debilA: ['Lucha'],
        resistenteA: ['—'],
        inmuneA: ['Fantasma']
    },
    {
        tipo: 'Fuego',
        eficazContra: ['Planta', 'Hielo', 'Bicho', 'Acero'],
        debilA: ['Agua', 'Tierra', 'Roca'],
        resistenteA: ['Fuego', 'Planta', 'Hielo', 'Bicho', 'Acero', 'Hada'],
        inmuneA: ['—']
    },
    {
        tipo: 'Agua',
        eficazContra: ['Fuego', 'Tierra', 'Roca'],
        debilA: ['Planta', 'Eléctrico'],
        resistenteA: ['Fuego', 'Agua', 'Hielo', 'Acero'],
        inmuneA: ['—']
    },
    {
        tipo: 'Planta',
        eficazContra: ['Agua', 'Tierra', 'Roca'],
        debilA: ['Fuego', 'Hielo', 'Veneno', 'Volador', 'Bicho'],
        resistenteA: ['Agua', 'Planta', 'Eléctrico', 'Tierra'],
        inmuneA: ['—']
    },
    {
        tipo: 'Eléctrico',
        eficazContra: ['Agua', 'Volador'],
        debilA: ['Tierra'],
        resistenteA: ['Eléctrico', 'Volador', 'Acero'],
        inmuneA: ['—']
    },
    {
        tipo: 'Hielo',
        eficazContra: ['Planta', 'Tierra', 'Volador', 'Dragón'],
        debilA: ['Fuego', 'Lucha', 'Roca', 'Acero'],
        resistenteA: ['Hielo'],
        inmuneA: ['—']
    },
    {
        tipo: 'Lucha',
        eficazContra: ['Normal', 'Hielo', 'Roca', 'Siniestro', 'Acero'],
        debilA: ['Volador', 'Psíquico', 'Hada'],
        resistenteA: ['Bicho', 'Roca', 'Siniestro'],
        inmuneA: ['—']
    },
    {
        tipo: 'Veneno',
        eficazContra: ['Planta', 'Hada'],
        debilA: ['Tierra', 'Psíquico'],
        resistenteA: ['Planta', 'Lucha', 'Veneno', 'Bicho', 'Hada'],
        inmuneA: ['—']
    },
    {
        tipo: 'Tierra',
        eficazContra: ['Fuego', 'Eléctrico', 'Veneno', 'Roca', 'Acero'],
        debilA: ['Agua', 'Planta', 'Hielo'],
        resistenteA: ['Veneno', 'Roca'],
        inmuneA: ['Eléctrico']
    },
    {
        tipo: 'Volador',
        eficazContra: ['Planta', 'Lucha', 'Bicho'],
        debilA: ['Eléctrico', 'Hielo', 'Roca'],
        resistenteA: ['Planta', 'Lucha', 'Bicho'],
        inmuneA: ['Tierra']
    },
    {
        tipo: 'Psíquico',
        eficazContra: ['Lucha', 'Veneno'],
        debilA: ['Bicho', 'Fantasma', 'Siniestro'],
        resistenteA: ['Lucha', 'Psíquico'],
        inmuneA: ['—']
    },
    {
        tipo: 'Bicho',
        eficazContra: ['Planta', 'Psíquico', 'Siniestro'],
        debilA: ['Fuego', 'Volador', 'Roca'],
        resistenteA: ['Planta', 'Lucha', 'Tierra'],
        inmuneA: ['—']
    },
    {
        tipo: 'Roca',
        eficazContra: ['Fuego', 'Hielo', 'Volador', 'Bicho'],
        debilA: ['Agua', 'Planta', 'Lucha', 'Tierra', 'Acero'],
        resistenteA: ['Normal', 'Fuego', 'Veneno', 'Volador'],
        inmuneA: ['—']
    },
    {
        tipo: 'Fantasma',
        eficazContra: ['Psíquico', 'Fantasma'],
        debilA: ['Fantasma', 'Siniestro'],
        resistenteA: ['Veneno', 'Bicho'],
        inmuneA: ['Normal', 'Lucha']
    },
    {
        tipo: 'Dragón',
        eficazContra: ['Dragón'],
        debilA: ['Hielo', 'Dragón', 'Hada'],
        resistenteA: ['Fuego', 'Agua', 'Planta', 'Eléctrico'],
        inmuneA: ['—']
    },
    {
        tipo: 'Siniestro',
        eficazContra: ['Psíquico', 'Fantasma'],
        debilA: ['Lucha', 'Bicho', 'Hada'],
        resistenteA: ['Fantasma', 'Siniestro'],
        inmuneA: ['Psíquico']
    },
    {
        tipo: 'Acero',
        eficazContra: ['Hielo', 'Roca', 'Hada'],
        debilA: ['Fuego', 'Lucha', 'Tierra'],
        resistenteA: ['Normal', 'Planta', 'Hielo', 'Volador', 'Psíquico', 'Bicho', 'Roca', 'Dragón', 'Acero', 'Hada'],
        inmuneA: ['Veneno']
    },
    {
        tipo: 'Hada',
        eficazContra: ['Lucha', 'Dragón', 'Siniestro'],
        debilA: ['Veneno', 'Acero'],
        resistenteA: ['Lucha', 'Bicho', 'Siniestro'],
        inmuneA: ['Dragón']
    }
];

// Función para crear badges de tipos
function createTypeBadge(type) {
    if (type === '—') return '—';
    const className = `type-${type.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`;
    return `<span class="type-badge ${className}">${type}</span>`;
}

// Función para crear la tabla
function createTypeTable() {
    const table = document.getElementById('typeTable');
    
    // Crear encabezado
    const thead = document.createElement('thead');
    thead.innerHTML = `
        <tr>
            <th>Tipo</th>
            <th>Eficaz Contra (x2)</th>
            <th>Débil a (x2)</th>
            <th>Resistente a (x0.5)</th>
            <th>Inmune a (x0)</th>
        </tr>
    `;
    table.appendChild(thead);
    
    // Crear cuerpo de la tabla
    const tbody = document.createElement('tbody');
    
    pokemonTypes.forEach(pokemon => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${createTypeBadge(pokemon.tipo)}</td>
            <td>${pokemon.eficazContra.map(t => createTypeBadge(t)).join(' ')}</td>
            <td>${pokemon.debilA.map(t => createTypeBadge(t)).join(' ')}</td>
            <td>${pokemon.resistenteA.map(t => createTypeBadge(t)).join(' ')}</td>
            <td>${pokemon.inmuneA.map(t => createTypeBadge(t)).join(' ')}</td>
        `;
        
        tbody.appendChild(row);
    });
    
    table.appendChild(tbody);
}

// Función para crear pokébolas animadas en el fondo
function createPokeballsBackground() {
    const bgAnimation = document.getElementById('bgAnimation');
    const numberOfPokeballs = 15;
    
    for (let i = 0; i < numberOfPokeballs; i++) {
        const pokeball = document.createElement('div');
        pokeball.className = 'pokeball';
        pokeball.style.left = `${Math.random() * 100}%`;
        pokeball.style.top = `${Math.random() * 100}%`;
        pokeball.style.animationDelay = `${Math.random() * 5}s`;
        pokeball.style.animationDuration = `${10 + Math.random() * 10}s`;
        
        // SVG de pokébola
        pokeball.innerHTML = `
            <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
                <circle cx="25" cy="25" r="24" fill="none" stroke="#fff" stroke-width="1"/>
                <path d="M 5 25 A 20 20 0 0 1 45 25" fill="#ff3333"/>
                <path d="M 5 25 A 20 20 0 0 0 45 25" fill="#fff"/>
                <circle cx="25" cy="25" r="8" fill="#fff" stroke="#333" stroke-width="2"/>
                <circle cx="25" cy="25" r="4" fill="#333"/>
                <line x1="5" y1="25" x2="45" y2="25" stroke="#333" stroke-width="2"/>
            </svg>
        `;
        
        bgAnimation.appendChild(pokeball);
    }
}

// Función para el botón scroll to top
function setupScrollButton() {
    const scrollBtn = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Función para smooth scroll en navegación
function setupSmoothScroll() {
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Inicializar todo cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    createTypeTable();
    createPokeballsBackground();
    setupScrollButton();
    setupSmoothScroll();
    
    // Animación de entrada para las secciones
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    console.log('🎮 Pokémon Wiki cargada correctamente! ⚡');
    console.log('✅ Tabla de tipos verificada para Generación VI-IX');
});