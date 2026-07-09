const AD_SELECTORS = [
  '[data-container="outer"]',
  '[data-name="adWrapper"]',
  '[data-name="adaptiveConstructorAd"]',
  '#yandex_rtb_R-A-201190-7',
  '#yandex_rtb_R-A-201190-3',
  '[id^="yandex_rtb_R-A-201190-"]',
  '[data-r-a-201190-11-floorad]',
  '.item.right',
];

function hideElement(el) {
  if (!el) return;
  el.style.setProperty('display', 'none', 'important');
  el.style.setProperty('visibility', 'hidden', 'important');
  el.style.setProperty('height', '0', 'important');
  el.style.setProperty('overflow', 'hidden', 'important');
}

function hideFloorAdWidget(floorNode) {
  let widget = floorNode;
  while (widget.parentElement && widget.parentElement !== document.body) {
    widget = widget.parentElement;
  }
  hideElement(widget);
}

function expandContent() {
  for (const el of document.querySelectorAll('.item.center, .item.center.menC')) {
    el.style.setProperty('width', '100%', 'important');
    el.style.setProperty('max-width', '100%', 'important');
    el.style.setProperty('flex', '1 1 auto', 'important');
  }
}

function hideAds(root = document) {
  for (const selector of AD_SELECTORS) {
    for (const el of root.querySelectorAll(selector)) {
      hideElement(el);
    }
  }

  for (const floor of root.querySelectorAll('[data-r-a-201190-11-floorad]')) {
    hideFloorAdWidget(floor);
  }

  const bottomAd = root.querySelector('#yandex_rtb_R-A-201190-3');
  const bottomWrapper = bottomAd?.parentElement;
  if (bottomWrapper?.childElementCount === 2) {
    const hasOnlyStyleAndAd = [...bottomWrapper.children].every(
      (child) => child.tagName === 'STYLE' || child.id === 'yandex_rtb_R-A-201190-3'
    );
    if (hasOnlyStyleAndAd) {
      hideElement(bottomWrapper);
    }
  }

  expandContent();
}

hideAds();

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    for (const node of mutation.addedNodes) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        hideAds(node);
      }
    }
  }
  hideAds();
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
});
