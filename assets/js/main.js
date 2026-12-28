"use strict";

window.addEventListener('DOMContentLoaded', function() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

    // The switch plugin manages the body attribute and saved preference.
    const darkSwitch = document.getElementById('darkSwitch');
    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (darkSwitch) {
        darkSwitch.checked = document.body.dataset.theme === 'dark';
        darkSwitch.addEventListener('change', () => {
            const scheme = darkSwitch.checked ? 'dark' : 'light';
            document.documentElement.style.colorScheme = scheme;
            if (colorSchemeMeta) colorSchemeMeta.content = scheme;
        });
    }

    const backToTop = document.getElementById('back-to-top');
    const progressBar = document.getElementById('reading-progress');
    const usesScrollTimeline = progressBar && !prefersReducedMotion && 'ScrollTimeline' in window;
    if (usesScrollTimeline) {
        progressBar.animate(
            [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
            {
                timeline: new ScrollTimeline({ source: document.scrollingElement, axis: 'block' }),
                fill: 'both'
            }
        );
    }

    // Native fragments preserve history and skip-link focus. The mobile menu
    // overlays content so closing it doesn't move the fragment destination.
    const nav = document.getElementById('main-nav');
    const sections = nav ? Array.from(nav.querySelectorAll('.nav-link[href^="#"]'), link => ({
        link,
        target: document.getElementById(link.hash.slice(1))
    })).filter(section => section.target) : [];

    if (nav) {
        const menu = nav.querySelector('.navbar-collapse');
        const toggle = nav.querySelector('.navbar-toggler');
        function closeMenu() {
            if (menu.classList.contains('show')) {
                bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
            }
        }

        menu.addEventListener('click', event => {
            if (event.target.closest('.nav-link')) closeMenu();
        });
        nav.addEventListener('keydown', event => {
            if (event.key === 'Escape' && menu.classList.contains('show')) {
                closeMenu();
                toggle.focus();
            }
        });
    }

    let currentLink;
    function updateSection() {
        // Two columns can intersect the reading line. Prefer the requested
        // fragment while it's here, otherwise the most recent section start.
        const line = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 16;
        let active;
        let nearest = -Infinity;
        for (const { link, target } of sections) {
            const { top, bottom } = target.getBoundingClientRect();
            if (top > line || bottom <= line) continue;
            if (link.hash === location.hash) {
                active = link;
                break;
            }
            if (top > nearest) {
                active = link;
                nearest = top;
            }
        }
        if (active !== currentLink) {
            if (currentLink) currentLink.removeAttribute('aria-current');
            if (active) active.setAttribute('aria-current', 'location');
            currentLink = active;
        }
    }

    let scheduled = false;
    function scheduleUpdate() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
            if (nav) updateSection();
            if (backToTop) backToTop.classList.toggle('show', window.scrollY > 300);
            if (progressBar && !usesScrollTimeline && !prefersReducedMotion) {
                const height = document.documentElement.scrollHeight - window.innerHeight;
                const progress = height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0;
                progressBar.style.transform = 'scaleX(' + progress + ')';
            }
        });
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    window.addEventListener('pageshow', scheduleUpdate);
    if (nav && 'ResizeObserver' in window) {
        const observer = new ResizeObserver(scheduleUpdate);
        sections.forEach(({ target }) => observer.observe(target));
        observer.observe(document.body);
    }
    scheduleUpdate();

    // Keep the full project catalog readable when JavaScript is unavailable.
    const portfolio = document.querySelector('.agentic-engineering-projects');
    if (portfolio) {
        const filters = portfolio.querySelector('.artifact-filters');
        const buttons = filters.querySelectorAll('button');
        const projects = Array.from(portfolio.querySelectorAll('[data-categories]'));
        const placeholder = portfolio.querySelector('.artifact-placeholder');
        const status = portfolio.querySelector('.artifact-status');
        const more = portfolio.querySelector('.artifact-more');
        const twoColumns = window.matchMedia('(min-width: 768px)');
        let filter = 'featured';
        let expanded = false;

        // Featured is the first two rows of the full collection, in document order.
        function matchingProjects(key) {
            if (key === 'featured' || key === 'all') return projects;
            return projects.filter(project => project.dataset.categories.split(' ').includes(key));
        }

        function updateGrid() {
            const matches = matchingProjects(filter);
            const limit = twoColumns.matches ? 4 : 2;
            if (matches.length <= limit) expanded = false;
            const visible = expanded ? matches : matches.slice(0, limit);
            projects.forEach(project => {
                project.hidden = !visible.includes(project);
            });
            buttons.forEach(button => {
                button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
            });
            placeholder.hidden = filter !== 'all';
            more.hidden = matches.length <= limit;
            more.setAttribute('aria-expanded', String(expanded));
            more.textContent = expanded ? 'Show fewer' : `Explore all ${matches.length} projects`;
            status.textContent = `Showing ${visible.length} of ${matches.length} projects.`;
        }

        buttons.forEach(button => {
            const key = button.dataset.filter;
            if (key !== 'featured') {
                const count = document.createElement('span');
                count.className = 'artifact-count';
                count.textContent = matchingProjects(key).length;
                button.appendChild(count);
            }
            button.addEventListener('click', () => {
                filter = key;
                expanded = key === 'all';
                updateGrid();
            });
        });

        more.addEventListener('click', () => {
            const firstNew = matchingProjects(filter).find(project => project.hidden);
            expanded = !expanded;
            if (filter === 'featured' || filter === 'all') {
                filter = expanded ? 'all' : 'featured';
            }
            updateGrid();

            // Keep the reading position when the control moves below the new rows.
            if (expanded) {
                const title = firstNew.querySelector('.artifact-title');
                title.tabIndex = -1;
                title.focus({ preventScroll: true });
                firstNew.scrollIntoView({ block: 'nearest', behavior: scrollBehavior });
            } else {
                filters.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
                portfolio.scrollIntoView({ block: 'start', behavior: 'instant' });
            }
        });
        twoColumns.addEventListener('change', updateGrid);
        updateGrid();
        filters.hidden = false;
    }

    // Horizontal scroll controls for Projects Banner Strip
    const strip = document.getElementById('projectsBannerStrip');
    const scrollLeftBtn = document.getElementById('projectsScrollLeft');
    const scrollRightBtn = document.getElementById('projectsScrollRight');

    if (strip && scrollLeftBtn && scrollRightBtn) {
        const updateNavButtons = () => {
            const maxScrollLeft = strip.scrollWidth - strip.clientWidth - 5;
            scrollLeftBtn.disabled = strip.scrollLeft <= 5;
            scrollRightBtn.disabled = strip.scrollLeft >= maxScrollLeft;
        };

        const firstCard = strip.firstElementChild;
        const nextCard = firstCard.nextElementSibling;
        const getScrollStep = () => nextCard.offsetLeft - firstCard.offsetLeft;

        scrollLeftBtn.addEventListener('click', function() {
            strip.scrollBy({ left: -getScrollStep(), behavior: scrollBehavior });
        });

        scrollRightBtn.addEventListener('click', function() {
            strip.scrollBy({ left: getScrollStep(), behavior: scrollBehavior });
        });

        strip.addEventListener('scroll', updateNavButtons, { passive: true });
        window.addEventListener('resize', updateNavButtons);
        window.addEventListener('pageshow', updateNavButtons);
        if ('ResizeObserver' in window) {
            new ResizeObserver(updateNavButtons).observe(strip);
        }
        updateNavButtons();
    }

    // Homepage recommendations preview controls (progressive enhancement)
    const testimonialsSection = document.getElementById('testimonials');
    if (testimonialsSection) {
        const controls = testimonialsSection.querySelector('.testimonial-controls');
        const items = Array.from(testimonialsSection.querySelectorAll('.testimonial-item'));
        const position = testimonialsSection.querySelector('.testimonial-position');
        const status = testimonialsSection.querySelector('.testimonial-status');

        if (controls && items.length > 1) {
            let currentIndex = 0;

            function renderRecommendation(announce) {
                items.forEach((item, index) => {
                    item.hidden = index !== currentIndex;
                });
                if (position) {
                    position.textContent = `${currentIndex + 1} of ${items.length}`;
                }
                if (announce && status) {
                    const author = items[currentIndex].querySelector('.source .name')?.textContent.trim();
                    status.textContent = `Showing recommendation ${currentIndex + 1} of ${items.length}${author ? ` from ${author}` : ''}.`;
                }
            }

            controls.querySelectorAll('button[data-dir]').forEach(button => {
                button.addEventListener('click', () => {
                    const dir = Number(button.dataset.dir) || 0;
                    currentIndex = (currentIndex + dir + items.length) % items.length;
                    renderRecommendation(true);
                });
            });

            renderRecommendation(false);
            controls.hidden = false;
        }
    }

    loadBlogPosts();
});

// Leave the static description and blog link in place until there are posts.
async function loadBlogPosts() {
    const feed = document.getElementById('rss-feeds');
    if (!feed || typeof RSS === 'undefined') return;

    const container = document.createElement('div');
    try {
        const rss = new RSS(container, 'https://hossain.dev/rss.xml', {
            limit: 3,
            filterLimit: 3,
            filter: entry => /^https:\/\/hossain\.dev\//.test(entry.link) && Boolean(entry.title),
            layoutTemplate: '<ul class="list-unstyled">{entries}</ul>',
            entryTemplate: '<li>{post}</li>',
            tokens: {
                post(entry) {
                    const link = document.createElement('a');
                    link.href = entry.link;
                    link.textContent = entry.title;
                    return link.outerHTML;
                }
            }
        });
        await rss.render();
        if (container.querySelector('li')) feed.replaceChildren(container.firstElementChild);
    } catch {
        // The external feed may be blocked or offline.
    }
}
