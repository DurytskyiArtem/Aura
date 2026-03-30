// (function(){
//   function setHeaderHeight(){
//     const header = document.querySelector('header');
//     if(!header) return;
//     const h = header.getBoundingClientRect().height;
//     document.documentElement.style.setProperty('--header-height', h + 'px');
//   }
//   window.addEventListener('DOMContentLoaded', setHeaderHeight);
//   window.addEventListener('load', setHeaderHeight);
//   window.addEventListener('resize', setHeaderHeight);
//   setHeaderHeight();
// })();

const menu_swch = document.querySelector('.menu_swch');
const menu_content = document.querySelector('.menu_content');

if (menu_swch) {
    menu_swch.addEventListener('click', function(){
        const menuRoot = menu_swch.closest('.menu');
        if (menuRoot){
            menuRoot.classList.toggle('open');
            menu_content.classList.toggle('open');
            document.body.classList.toggle('no_scroll');
        }
        updateMenuBgPosition();
    });
}

const menuWord = document.querySelector('.menu_word');
const root = document.documentElement;

function updateMenuBgPosition() {
    if (!menuWord) return;

    const rect = menuWord.getBoundingClientRect();

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    root.style.setProperty('--menu-x', `${x}px`);
    root.style.setProperty('--menu-y', `${y}px`);
}

window.addEventListener('load', updateMenuBgPosition);
window.addEventListener('resize', updateMenuBgPosition);

function setupMobileCollapsible(){
    const isMobile = window.matchMedia('(max-width: 750px)').matches;
    const sections = document.querySelectorAll('.menu_coffe, .menu_donats');
    sections.forEach(section => {
        if (section.dataset.init) return;

        const title = section.querySelector('.menu_title');
        if (!title) return;

        const wrapper = document.createElement('div');
        wrapper.className = 'menu_list';

        let node = title.nextElementSibling;
        while(node){
            const next = node.nextElementSibling;
            wrapper.appendChild(node);
            node = next;
        }

        section.appendChild(wrapper);
        section.classList.add('menu_section');
        section.dataset.init = '1';

        if (section.classList.contains('menu_coffe')) {
            section.classList.remove('collapsed');
        } else {
            section.classList.add('collapsed');
            wrapper.style.maxHeight = '0px';
        }

        title.addEventListener('click', () => {
            if (!window.matchMedia('(max-width: 750px)').matches) return;

            const wasCollapsed = section.classList.contains('collapsed');
            
            // якщо розділ уже відкритий, не закривай його
            if (!wasCollapsed) return;
            
            // закрий всі інші розділи
            sections.forEach(s => {
                if (s === section) return;
                s.classList.add('collapsed');
                const wl = s.querySelector('.menu_list');
                if (wl) wl.style.maxHeight = '0px';
            });
            
            const menuList = section.querySelector('.menu_list');
            if (!menuList) return;
            
            // відкрий цей розділ
            section.classList.remove('collapsed');
            const h = menuList.scrollHeight;
            menuList.style.maxHeight = h + 'px';
        });
    });
}

window.addEventListener('DOMContentLoaded', setupMobileCollapsible);
window.addEventListener('resize', setupMobileCollapsible);