/* ===========================
   SF6 LP — tabs.js
   (Modern vs Classic control comparison tabs)
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  const tabBtns   = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  if (!tabBtns.length) return;

  function activateTab(tabName) {
    tabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    tabPanels.forEach(panel => {
      panel.classList.toggle('active', panel.dataset.tab === tabName);
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });

  // Activate first tab by default
  const firstTab = tabBtns[0];
  if (firstTab) activateTab(firstTab.dataset.tab);

});
