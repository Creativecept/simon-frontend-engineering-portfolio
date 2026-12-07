'use strict';
// Edit this array to add or update portfolio projects. Visuals are original interface illustrations.
const projects = [
    {
        id: 'hexpulse',
        name: 'HexPulse Color Studio',
        cat: 'tools',
        type: 'Developer tool',
        featured: true,
        url: 'https://hexpulse-color-studio.onrender.com/',
        desc: 'A design-token workspace for generating, previewing and exporting cohesive colour palettes.',
        problem: 'Choosing colours that work together and remain readable across an interface can require several disconnected tools.',
        solution: 'A palette workspace with harmony modes, role-based swatches, contrast checks, UI previews and CSS export.',
        impact: 'Intended value: make colour decisions faster and accessibility easier to consider during design.',
        next: 'Extend keyboard support, test contrast calculations and make the palette components reusable.',
        tags: ['Colour systems', 'Accessibility', 'Frontend'],
        art: 'palette',
        accent: ['#254c8a', '#732e6a'],
        visual: ['Palette studio']
    },
    {
        id: 'privyid',
        name: 'PrivyID',
        cat: 'workflows',
        type: 'Identity verification platform',
        featured: true,
        url: 'https://app-privyid.vercel.app/',
        desc: 'A privacy-focused identity verification platform for customer and business onboarding.',
        problem: 'Businesses need to guide customers through identity checks while keeping verification progress clear and manageable.',
        solution: 'The project documentation describes KYC and KYB onboarding flows, merchant dashboards, verification history and API integration tooling.',
        impact: 'Intended value: simplify onboarding and give teams a clearer view of verification workflows.',
        next: 'Explore accessible multi-step forms, validation, loading and error states, and API integration with synthetic data.',
        tags: ['Onboarding UI', 'KYC / KYB', 'API workflows'],
        art: 'rows',
        accent: ['#265b69', '#384e89'],
        visual: ['Verification overview', 'Requests', 'In review', 'Completed', 'Customer verification', 'Business verification', 'Review request'],
        disclaimer: 'Platform features are described in the public PrivyID documentation. Individual contribution, live verification capabilities, security compliance and production outcomes have not been independently verified.'
    },
    {
        id: 'cart',
        name: 'Cart Abandonment Dashboard',
        cat: 'analytics',
        type: 'Analytics prototype',
        featured: true,
        url: 'https://cart-abandonment-dashboard.onrender.com/',
        repo: 'Cart-Abandonment-Dashboard',
        desc: 'A commerce analytics interface for understanding abandoned carts, recovery and customer activity.',
        problem: 'Commerce operators need to see where potential revenue is lost and which recovery actions may deserve attention.',
        solution: 'A dashboard concept with abandonment metrics, device breakdowns, email campaign status and cart-level records.',
        impact: 'Intended value: bring recovery signals into one decision-oriented view.',
        next: 'Connect sample transaction data to reusable chart and table components; test responsive data views and filter states.',
        tags: ['HTML / CSS', 'Data visualisation', 'Responsive UI'],
        art: 'chart',
        accent: ['#3e2d88', '#733a4d'],
        visual: ['Cart recovery', 'Abandoned', 'Potential value', 'Recovery']
    },
    {
        id: 'support',
        name: 'Customer Support Ticketing',
        cat: 'workflows',
        type: 'Workflow prototype',
        url: 'https://customer-support-ticketing-ui.onrender.com/',
        repo: 'Customer-Support-Ticketing-UI-',
        desc: 'A support workspace that brings ticket priorities, statuses and conversations together.',
        problem: 'Support teams need to understand which cases require attention without losing context across conversations.',
        solution: 'An interface concept with ticket summaries, searchable lists, filters, priorities and agent conversation previews.',
        impact: 'Intended value: make triage and case handoffs easier to understand.',
        next: 'Develop working ticket filters, conversation state, keyboard navigation and API-backed updates.',
        tags: ['HTML / CSS', 'Workflow UI', 'Interaction'],
        art: 'rows',
        accent: ['#145876', '#44358b'],
        visual: ['Support overview', 'Open', 'In progress', 'Resolved', 'Login issue', 'Billing question', 'Account access']
    },
    {
        id: 'exam',
        name: 'Exam Results Dashboard',
        cat: 'analytics',
        type: 'Analytics prototype',
        url: 'https://exam-results-dashboard.onrender.com/',
        repo: 'Exam-Results-Dashboard',
        desc: 'Academic performance presented through GPA, subject scores and progress indicators.',
        problem: 'Students need a clear view of academic performance without reading scattered result records.',
        solution: 'A dashboard prototype combining performance summaries, subject cards and attendance information.',
        impact: 'Intended value: make academic results easier to scan and compare.',
        next: 'Introduce structured result data, reusable subject cards and responsive table and chart layouts.',
        tags: ['HTML / CSS', 'Education'],
        art: 'chart',
        accent: ['#284e82', '#285e6b'],
        visual: ['Academic performance', 'GPA', 'Credits', 'Average']
    },
    {
        id: 'orders',
        name: 'Order Management Dashboard',
        cat: 'workflows',
        type: 'Operations prototype',
        url: 'https://order-management-dashboard-54lu.onrender.com/',
        repo: 'Order-Management-Dashboard',
        desc: 'An operations interface for monitoring orders, payment states and delivery progress.',
        problem: 'Operators need a single place to understand order status and identify exceptions.',
        solution: 'A dashboard concept with status summaries, filter controls, priority information and order records.',
        impact: 'Intended value: improve visibility into fulfilment workflows.',
        next: 'Explore reusable status components, responsive data tables and API-backed filtering.',
        tags: ['HTML / CSS', 'Operations'],
        art: 'rows',
        accent: ['#314a7c', '#2c685c'],
        visual: ['Order overview', 'Orders', 'Shipped', 'Pending', 'Order #1024', 'Order #1025', 'Order #1026']
    },
    {
        id: 'invoice',
        name: 'Invoice Management Dashboard',
        cat: 'workflows',
        type: 'Finance prototype',
        url: 'https://invoice-management-dashboard.onrender.com/',
        repo: 'Invoice-Management-Dashboard',
        desc: 'An invoice overview organised around amounts, payment states and due dates.',
        problem: 'Tracking overdue and outstanding payments can be difficult when invoice information is scattered.',
        solution: 'An interface prototype with invoice status summaries, search and filter controls and individual records.',
        impact: 'Intended value: make payment follow-up more straightforward.',
        next: 'Explore invoice form validation, accessible data tables and API-backed records.',
        tags: ['HTML / CSS', 'Finance'],
        art: 'rows',
        accent: ['#216c68', '#30558f'],
        visual: ['Invoice overview', 'Revenue', 'Paid', 'Overdue', 'Invoice 001', 'Invoice 002', 'Invoice 003']
    },
    {
        id: 'health',
        name: 'Hospital / Clinic Patient Portal',
        cat: 'workflows',
        type: 'Healthcare UI concept',
        url: 'https://hospital-clinic-patient-management-portal.onrender.com/',
        repo: 'Hospital-Clinic-Patient-Portal',
        desc: 'A patient-facing overview of appointments, prescriptions and health information.',
        problem: 'Patients benefit from a clear view of upcoming appointments and relevant health information.',
        solution: 'A portal concept that organises appointment details, prescriptions and common patient actions.',
        impact: 'Intended value: reduce friction when navigating routine healthcare information.',
        next: 'Explore accessible patient navigation, form states and synthetic-data testing; no real patient records are claimed.',
        tags: ['HTML / CSS', 'Healthcare UX'],
        art: 'rows',
        accent: ['#165e77', '#30507b'],
        visual: ['Patient overview', 'Visits', 'Prescriptions', 'Profile', 'Upcoming appointment', 'Active prescription', 'Past appointment']
    },
    {
        id: 'todo',
        name: 'To-Do App',
        cat: 'tools',
        type: 'Productivity interface',
        url: 'https://to-do-app-k3bk.onrender.com/',
        repo: 'To-Do-App-UI',
        desc: 'A focused task interface with task entry, completion states and removal controls.',
        problem: 'A task list should make capturing and reviewing everyday work straightforward.',
        solution: 'A compact task-oriented interface with completion indicators and a count of remaining tasks.',
        impact: 'Intended value: keep daily priorities visible without unnecessary complexity.',
        next: 'Explore local storage, DOM state updates, keyboard interaction and task-management tests.',
        tags: ['Frontend', 'Productivity'],
        art: 'rows',
        accent: ['#5c327c', '#254a73'],
        visual: ['My tasks', 'Total', 'Open', 'Done', 'Design interface', 'Write code', 'Test application']
    },
    {
        id: 'deepmind',
        name: 'Google DeepMind Website Recreation',
        cat: 'web',
        type: 'Independent frontend study',
        url: 'https://google-deepmind-clone.onrender.com/',
        desc: 'A frontend recreation exploring editorial layouts and AI research presentation.',
        problem: 'Complex research content requires clear hierarchy and intuitive navigation.',
        solution: 'An independent study of a research website’s navigation, content cards and editorial structure.',
        impact: 'Learning value: practise implementing a content-rich interface for technical audiences.',
        next: 'Explore reusable content components and responsive layout tests.',
        tags: ['Frontend', 'Editorial UI'],
        art: 'web',
        accent: ['#254c90', '#354c89'],
        visual: ['Research, made visible'],
        disclaimer: 'Independent educational recreation. Not affiliated with Google DeepMind and not an implementation of its AI models.'
    },
    {
        id: 'travel',
        name: 'Travel Agency Homepage',
        cat: 'web',
        type: 'Website concept',
        url: 'https://travel-agency-homepage.onrender.com/',
        desc: 'A destination discovery interface combining search, travel offers and destination cards.',
        problem: 'Travel discovery needs an inviting entry point and clear ways to compare options.',
        solution: 'A homepage concept with destination search presentation, featured places and travel offers.',
        impact: 'Intended value: make browsing travel options more approachable.',
        next: 'Explore real destination data and validated search interactions.',
        tags: ['Frontend', 'Responsive UI'],
        art: 'web',
        accent: ['#195b6c', '#895f38'],
        visual: ['Discover your next adventure']
    },
    {
        id: 'design',
        name: 'Product Design Portfolio',
        cat: 'web',
        type: 'Previous portfolio',
        url: 'https://simonsalawu-portfolio.onrender.com/',
        desc: 'A separate design-focused portfolio that complements my engineering direction.',
        problem: 'Design work needs a clear narrative that communicates the decisions behind a project.',
        solution: 'A portfolio site presenting product design work through a visual, case-oriented layout.',
        impact: 'Learning value: connect product storytelling with a web implementation.',
        next: 'Carry design reasoning into future engineering case studies.',
        tags: ['Product design', 'Web'],
        art: 'web',
        accent: ['#324b7d', '#6d394c'],
        visual: ['Thoughtful design.'],
        disclaimer: 'This is a separate design portfolio; its claims and metrics are not used as evidence of frontend engineering outcomes.'
    },
];

// HTML escaping and project artwork
const esc = s => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[c]));
function art(p) {
    const v = p.visual.map(esc);
    const kpis = (labels) => `<div class="mock-kpis">${labels.map((n, i) => `<div class="mkpi"><b>${['—', '—', '—'][i]}</b>${n}</div>`).join('')}</div>`;
    let body = '';
    if (p.art === 'palette') {
        body = (`<div class="mock-title">${v[0]}</div><div class="palette">${['#18284b', '#4168b7', '#36a0b0', '#a2e3d8', '#f4e8d1'].map(c => `<div class="swatch" style="background:${c}">${c}</div>`).join('')}</div>` +
            `<div class="mock-note">◉ Contrast preview · Export CSS</div>`);
    } else if (p.art === 'chart') {
        body = `<div class="mock-title">${v[0]}</div>${kpis(v.slice(1, 4))}<div class="mock-chart">${[28, 54, 39, 75, 60, 86, 67, 92, 71, 82].map(h => `<i style="height:${h}%"></i>`).join('')}</div>`;
    } else if (p.art === 'rows') {
        body = `<div class="mock-title">${v[0]}</div>${kpis(v.slice(1, 4))}<div class="mock-rows">${v.slice(4).map((r, i) => `<div class="mock-row"><b>${r}</b><span>${['Open', 'Review', 'Done'][i]}</span></div>`).join('')}</div>`;
    } else {
        body = `<div class="webmock"><b>${v[0]}</b><small>Explore · Discover · Learn</small><i></i></div>`;
    }
    return (`<div class="project-art" aria-hidden="true" style="--art1:${p.accent[0]};--art2:${p.accent[1]}">` +
        `<span class="art-index">/ ${String(projects.indexOf(p) + 1).padStart(2, '0')}</span>` +
        `<div class="mock"><div class="mock-top"><i class="dot"></i><i class="dot">` +
        `</i><i class="dot"></i><b>${esc(p.name)}</b></div>${p.art === 'web' ? body : `<div class="mock-body"><div class="mock-side">${'<i></i>'.repeat(6)}</div><div class="mock-main">${body}</div></div>`}</div>` +
        `<span class="art-label">INTERFACE ILLUSTRATION / NOT A SCREENSHOT</span>` +
        `</div>`);
}

// Reusable project card components
const tags = p => `<div class="tags">${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>`;
const links = p => (`<div class="project-links"><a class="text-link" href="${p.url}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>` +
    `<button class="text-link case-btn" data-id="${p.id}">Case study ↘</button>${p.repo ? `<a class="text-link" href="https://github.com/Creativecept/${p.repo}" target="_blank" rel="noopener noreferrer">Code ↗</a>` : ''}</div>`);
function card(p, feature) {
    return (`<article class="${feature ? 'feature-card' : 'project-card'}" data-category="${p.cat}">${art(p)}<div class="${feature ? 'feature-copy' : 'project-copy'}">` +
        `<div class="project-kicker"><span>${esc(p.type)}</span><span>DEPLOYED ↗</span>` +
        `</div><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>${feature ? `<p class="impact">${esc(p.impact)}</p>` : ''}${tags(p)}${links(p)}</div>` +
        `</article>`);
}

// Project rendering and category filters
const featured = document.querySelector('#featured');
const archive = document.querySelector('#projects');
const archiveHead = document.querySelector('.archive-head');
const count = document.querySelector('#result-count');
function render(filter = 'all') {
    const selected = projects.filter(p => filter === 'all' || p.cat === filter);
    const lead = selected.filter(p => p.featured);
    const rest = selected.filter(p => !p.featured);
    featured.innerHTML = lead.map(p => card(p, true)).join('');
    archive.innerHTML = rest.map(p => card(p, false)).join('');
    archiveHead.hidden = rest.length === 0;
    count.textContent = `${rest.length} PROJECT${rest.length === 1 ? '' : 'S'}`;
}
render();
document.querySelectorAll('.filter').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(x => {
        x.classList.toggle('active', x === b);
        x.setAttribute('aria-pressed', String(x === b));
    });
    render(b.dataset.filter);
}));

// Case study dialog and focus management
const dialog = document.querySelector('#case-dialog');
let lastFocus;
document.querySelector('#work').addEventListener('click', e => {
    const btn = e.target.closest('.case-btn');
    if (!btn) {
        return;
    }
    const p = projects.find(x => x.id === btn.dataset.id);
    if (!p) {
        return;
    }
    lastFocus = btn;
    document.querySelector('#case-content').innerHTML = (`<span class="case-label">PROJECT BREAKDOWN / ${esc(p.type.toUpperCase())}</span>` +
        `<h2 id="case-title">${esc(p.name)}</h2>${tags(p)}${art(p)}<h3>01 / The problem</h3>` +
        `<p>${esc(p.problem)}</p><h3>02 / The approach</h3><p>${esc(p.solution)}</p>` +
        `<h3>03 / Intended user value</h3><p>${esc(p.impact)}</p><h3>04 / Next engineering step</h3>` +
        `<p>${esc(p.next)}</p><p class="note">${esc(p.disclaimer || 'Project scope: frontend work or interface prototype. No production outcomes or measured user impact are claimed.')}</p>` +
        `<div class="actions"><a class="btn primary" href="${p.url}" target="_blank" rel="noopener noreferrer">Open live demo ↗</a>` +
        `<a class="btn ghost" href="https://github.com/Creativecept${p.repo ? '/' + p.repo : ''}" target="_blank" rel="noopener noreferrer">${p.repo ? 'Source code' : 'GitHub profile'} ↗</a>` +
        `</div>`);
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    dialog.querySelector('.close').focus();
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
    if (e.target === dialog) {
        dialog.close();
    }
});
dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    lastFocus?.focus();
});

// Mobile navigation
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navlinks');
menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
}));
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
        menu.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        menu.focus();
    }
});

// Contact and copyright
document.querySelector('#copy-email').addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
        if (!navigator.clipboard) {
            throw Error('Clipboard unavailable');
        }
        await navigator.clipboard.writeText('salawusimon3@gmail.com');
        status.textContent = 'Email copied.';
    } catch {
        status.textContent = 'Copy manually: salawusimon3@gmail.com';
    }
});
document.querySelector('#year').textContent = new Date().getFullYear();
// Interactive responsive-layout demonstration.
const devices = {
    desktop: { label: 'Desktop', columns: 3 },
    tablet: { label: 'Tablet', columns: 2 },
    mobile: { label: 'Mobile', columns: 1 }
};
document.querySelectorAll('.demo-toggle').forEach(button => button.addEventListener('click', () => {
    const device = button.dataset.device;
    const config = devices[device];
    document.querySelectorAll('.demo-toggle').forEach(b => {
        b.classList.toggle('active', b === button);
        b.setAttribute('aria-pressed', String(b === button));
    });
    document.querySelector('#demo-viewport').dataset.device = device;
    document.querySelector('#demo-size').textContent = `${config.label} · ${config.columns} column${config.columns === 1 ? '' : 's'}`;
    document.querySelector('#demo-code').textContent = `grid-template-columns: repeat(${config.columns}, minmax(0, 1fr));`;
}));
