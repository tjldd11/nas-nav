(() => {
  const MODE_STORAGE_KEY = 'nas-nav-mode';

  const state = {
    config: null,
    modePref: localStorage.getItem(MODE_STORAGE_KEY) || 'auto',
    activeCategory: '全部',
    currentPage: 1,
    bmCurrentPage: 1,
    isEditing: false,
    suppressNextClick: false,
    uploadedIconUrl: '',
    uploadedBgUrl: '',
    uploadedMobileBgUrl: '',
    selectedBuiltinIcon: 'globe',
    selectedPresetBg: 'aurora',
    selectedMobilePresetBg: 'aurora',
  };

  const els = {
    appShell: document.querySelector('.app-shell'),
    bgLayer: document.getElementById('bgLayer'),
    bgOverlay: document.getElementById('bgOverlay'),
    siteTitle: document.getElementById('siteTitle'),
    siteSubtitle: document.getElementById('siteSubtitle'),
    modeButtons: document.querySelectorAll('.mode-btn'),
    editModeBtn: document.getElementById('editModeBtn'),
    editModeLabel: document.getElementById('editModeLabel'),
    addAppBtn: document.getElementById('addAppBtn'),
    openSettingsBtn: document.getElementById('openSettingsBtn'),
    categoryBar: document.getElementById('categoryBar'),
    appGrid: document.getElementById('appGrid'),
    paginationBar: document.getElementById('paginationBar'),
    prevPageBtn: document.getElementById('prevPageBtn'),
    nextPageBtn: document.getElementById('nextPageBtn'),
    pageIndicator: document.getElementById('pageIndicator'),
    bookmarkSection: document.getElementById('bookmarkSection'),
    bookmarkBar: document.getElementById('bookmarkBar'),
    bmPaginationBar: document.getElementById('bmPaginationBar'),
    bmPrevPageBtn: document.getElementById('bmPrevPageBtn'),
    bmNextPageBtn: document.getElementById('bmNextPageBtn'),
    bmPageIndicator: document.getElementById('bmPageIndicator'),
    bookmarkActions: document.getElementById('bookmarkActions'),
    addBookmarkBtn: document.getElementById('addBookmarkBtn'),
    floatingControls: document.getElementById('floatingControls'),
    floatingModeBtn: document.getElementById('floatingModeBtn'),
    floatingSettingsBtn: document.getElementById('floatingSettingsBtn'),
    cardContextMenu: document.getElementById('cardContextMenu'),
    toast: document.getElementById('toast'),

    // App & Bookmark Unified Dialog
    appDialog: document.getElementById('appDialog'),
    appDialogTitle: document.getElementById('appDialogTitle'),
    appForm: document.getElementById('appForm'),
    appId: document.getElementById('appId'),
    itemTargetType: document.getElementById('itemTargetType'),
    appName: document.getElementById('appName'),
    appCategory: document.getElementById('appCategory'),
    appDesc: document.getElementById('appDesc'),
    appLanUrl: document.getElementById('appLanUrl'),
    appWanUrl: document.getElementById('appWanUrl'),
    appTileSize: document.getElementById('appTileSize'),
    appIconSize: document.getElementById('appIconSize'),
    appIconType: document.getElementById('appIconType'),
    appColor: document.getElementById('appColor'),
    appColorHex: document.getElementById('appColorHex'),
    appNameColor: document.getElementById('appNameColor'),
    appNameColorCustom: document.getElementById('appNameColorCustom'),
    appShowName: document.getElementById('appShowName'),
    iconBuiltinGroup: document.getElementById('iconBuiltinGroup'),
    builtinIconGrid: document.getElementById('builtinIconGrid'),
    iconUrlGroup: document.getElementById('iconUrlGroup'),
    appIconUrl: document.getElementById('appIconUrl'),
    iconUploadGroup: document.getElementById('iconUploadGroup'),
    appIconFile: document.getElementById('appIconFile'),
    appIconUploadStatus: document.getElementById('appIconUploadStatus'),
    iconEmojiGroup: document.getElementById('iconEmojiGroup'),
    appIconEmoji: document.getElementById('appIconEmoji'),
    appPreviewCard: document.getElementById('appPreviewCard'),
    deleteAppBtn: document.getElementById('deleteAppBtn'),

    // Settings Dialog
    settingsDialog: document.getElementById('settingsDialog'),
    settingsForm: document.getElementById('settingsForm'),
    settingTitle: document.getElementById('settingTitle'),
    settingSubtitle: document.getElementById('settingSubtitle'),
    settingDefaultMode: document.getElementById('settingDefaultMode'),
    settingBgType: document.getElementById('settingBgType'),
    bgPresetGroup: document.getElementById('bgPresetGroup'),
    presetChips: document.querySelectorAll('.preset-chip:not(.mobile-preset-chip)'),
    bgUrlGroup: document.getElementById('bgUrlGroup'),
    settingBgUrl: document.getElementById('settingBgUrl'),
    bgUploadGroup: document.getElementById('bgUploadGroup'),
    settingBgFile: document.getElementById('settingBgFile'),
    bgUploadStatus: document.getElementById('bgUploadStatus'),
    settingBgBlur: document.getElementById('settingBgBlur'),
    bgBlurVal: document.getElementById('bgBlurVal'),
    settingBgOverlay: document.getElementById('settingBgOverlay'),
    bgOverlayVal: document.getElementById('bgOverlayVal'),
    settingMobileBgType: document.getElementById('settingMobileBgType'),
    mobileBgPresetGroup: document.getElementById('mobileBgPresetGroup'),
    mobilePresetChips: document.querySelectorAll('.mobile-preset-chip'),
    mobileBgUrlGroup: document.getElementById('mobileBgUrlGroup'),
    settingMobileBgUrl: document.getElementById('settingMobileBgUrl'),
    mobileBgUploadGroup: document.getElementById('mobileBgUploadGroup'),
    settingMobileBgFile: document.getElementById('settingMobileBgFile'),
    mobileBgUploadStatus: document.getElementById('mobileBgUploadStatus'),
    mobileBgAdjustGroup: document.getElementById('mobileBgAdjustGroup'),
    settingMobileBgBlur: document.getElementById('settingMobileBgBlur'),
    mobileBgBlurVal: document.getElementById('mobileBgBlurVal'),
    settingMobileBgOverlay: document.getElementById('settingMobileBgOverlay'),
    mobileBgOverlayVal: document.getElementById('mobileBgOverlayVal'),
    settingShowTopbar: document.getElementById('settingShowTopbar'),
    settingShowTitle: document.getElementById('settingShowTitle'),
    settingShowCategories: document.getElementById('settingShowCategories'),
    settingShowCardGlass: document.getElementById('settingShowCardGlass'),
    settingShowIconFrame: document.getElementById('settingShowIconFrame'),
    settingShowIcon: document.getElementById('settingShowIcon'),
    settingShowName: document.getElementById('settingShowName'),
    settingShowDesc: document.getElementById('settingShowDesc'),
    settingShowBookmarks: document.getElementById('settingShowBookmarks'),
    settingShowBookmarkIcons: document.getElementById('settingShowBookmarkIcons'),
    settingShowBookmarkNames: document.getElementById('settingShowBookmarkNames'),
    settingShowBookmarkGlass: document.getElementById('settingShowBookmarkGlass'),
    settingShowBookmarkIconFrame: document.getElementById('settingShowBookmarkIconFrame'),
    settingNameColor: document.getElementById('settingNameColor'),
    settingNameColorHex: document.getElementById('settingNameColorHex'),
    settingDesktopCols: document.getElementById('settingDesktopCols'),
    settingDesktopRows: document.getElementById('settingDesktopRows'),
    settingMobileCols: document.getElementById('settingMobileCols'),
    settingMobileRows: document.getElementById('settingMobileRows'),
    settingBmDesktopCols: document.getElementById('settingBmDesktopCols'),
    settingBmDesktopRows: document.getElementById('settingBmDesktopRows'),
    settingBmMobileCols: document.getElementById('settingBmMobileCols'),
    settingBmMobileRows: document.getElementById('settingBmMobileRows'),
    settingBmIconSize: document.getElementById('settingBmIconSize'),
    exportConfigBtn: document.getElementById('exportConfigBtn'),
    importConfigFile: document.getElementById('importConfigFile'),
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2200);
  }

  function isPrivateHostname(host) {
    if (!host) return true;
    const h = host.toLowerCase();
    if (h === 'localhost' || h === '127.0.0.1' || h === '::1' || h === '[::1]') return true;
    if (h.endsWith('.local') || h.endsWith('.lan') || h.endsWith('.home')) return true;
    if (/^10\./.test(h) || /^192\.168\./.test(h)) return true;
    const m172 = /^172\.(\d+)\./.exec(h);
    if (m172) {
      const second = Number(m172[1]);
      if (second >= 16 && second <= 31) return true;
    }
    return false;
  }

  function getEffectiveMode() {
    if (state.modePref === 'lan' || state.modePref === 'wan') {
      return state.modePref;
    }
    return isPrivateHostname(window.location.hostname) ? 'lan' : 'wan';
  }

  function resolveAppLink(app) {
    const mode = getEffectiveMode();
    const lan = (app.lanUrl || '').trim();
    const wan = (app.wanUrl || '').trim();
    if (mode === 'lan') {
      if (lan) return { url: lan, badge: '' };
      if (wan) return { url: wan, badge: '仅公网' };
    } else {
      if (wan) return { url: wan, badge: '' };
      if (lan) return { url: lan, badge: '仅内网' };
    }
    return { url: '#', badge: '未配置' };
  }

  function renderIconHtml(app) {
    const type = app.iconType || 'builtin';
    const val = app.iconValue || 'globe';
    if (type === 'builtin') {
      const iconObj = window.NAS_ICONS[val] || window.NAS_ICONS.globe;
      return iconObj.svg;
    }
    if (type === 'url' || type === 'upload') {
      if (!val) return window.NAS_ICONS.globe.svg;
      return `<img src="${escapeHtml(val)}" alt="" loading="lazy">`;
    }
    if (type === 'emoji') {
      return `<span class="app-icon-emoji">${escapeHtml(val || '🚀')}</span>`;
    }
    return window.NAS_ICONS.globe.svg;
  }

  function applyBackground(bg, mobileBg) {
    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    const useMobile = isMobile && mobileBg && mobileBg.type && mobileBg.type !== 'same';
    const background = (useMobile ? mobileBg : bg) || { type: 'preset', value: 'aurora', blur: 0, overlay: 0.35 };

    els.bgLayer.className = 'bg-layer';
    els.bgLayer.style.backgroundImage = '';

    if (background.type === 'preset') {
      els.bgLayer.classList.add(`preset-${background.value || 'aurora'}`);
    } else if ((background.type === 'url' || background.type === 'upload') && background.value) {
      els.bgLayer.style.backgroundImage = `url("${background.value.replace(/"/g, '\\"')}")`;
    } else {
      els.bgLayer.classList.add('preset-aurora');
    }

    const blur = Number(background.blur) || 0;
    const overlay = typeof background.overlay === 'number' ? background.overlay : 0.35;
    document.documentElement.style.setProperty('--bg-blur', `${blur}px`);
    document.documentElement.style.setProperty('--bg-overlay', String(overlay));
  }

  function renderModeButtons() {
    const effective = getEffectiveMode();
    els.modeButtons.forEach((btn) => {
      const m = btn.dataset.mode;
      btn.setAttribute('aria-pressed', String(state.modePref === m));
      if (m === 'auto') {
        btn.textContent = `自动 (${effective === 'lan' ? '内网' : '公网'})`;
      }
    });
  }

  function renderCategories() {
    const apps = state.config?.apps || [];
    const cats = ['全部'];
    for (const app of apps) {
      const c = (app.category || '').trim();
      if (c && !cats.includes(c)) cats.push(c);
    }

    if (cats.length <= 1) {
      els.categoryBar.innerHTML = '';
      state.activeCategory = '全部';
      return;
    }

    if (!cats.includes(state.activeCategory)) {
      state.activeCategory = '全部';
    }

    els.categoryBar.innerHTML = cats
      .map(
        (cat) =>
          `<button type="button" class="cat-pill" data-cat="${escapeHtml(cat)}" aria-pressed="${
            state.activeCategory === cat
          }">${escapeHtml(cat)}</button>`
      )
      .join('');
  }

  function getVisibility(cfg = state.config) {
    const v = cfg?.visibility || {};
    const legacyShowLabels = cfg?.grid?.showLabels !== false;
    return {
      topbar: v.topbar !== false,
      title: v.title !== false,
      categories: v.categories !== false,
      cardGlass: v.cardGlass !== false,
      iconFrame: v.iconFrame !== false,
      icon: v.icon !== false,
      name: v.name !== false,
      desc: v.desc !== undefined ? v.desc !== false : legacyShowLabels,
      bookmarks: v.bookmarks !== false,
      bookmarkIcons: v.bookmarkIcons !== false,
      bookmarkNames: v.bookmarkNames !== false,
      bookmarkGlass: v.bookmarkGlass !== false,
      bookmarkIconFrame: v.bookmarkIconFrame !== false,
    };
  }

  function getLayout(cfg = state.config) {
    const l = cfg?.layout || {};
    return {
      desktopCols: Number.isFinite(Number(l.desktopCols)) ? Number(l.desktopCols) : 6,
      desktopRows: Number.isFinite(Number(l.desktopRows)) ? Number(l.desktopRows) : 0,
      mobileCols: Number.isFinite(Number(l.mobileCols)) && Number(l.mobileCols) > 0 ? Number(l.mobileCols) : 3,
      mobileRows: Number.isFinite(Number(l.mobileRows)) ? Number(l.mobileRows) : 0,
    };
  }

  function getBookmarkLayout(cfg = state.config) {
    const l = cfg?.bookmarkLayout || {};
    return {
      desktopCols: Number.isFinite(Number(l.desktopCols)) ? Number(l.desktopCols) : 6,
      desktopRows: Number.isFinite(Number(l.desktopRows)) ? Number(l.desktopRows) : 0,
      mobileCols: Number.isFinite(Number(l.mobileCols)) && Number(l.mobileCols) > 0 ? Number(l.mobileCols) : 3,
      mobileRows: Number.isFinite(Number(l.mobileRows)) ? Number(l.mobileRows) : 0,
      iconSize: l.iconSize || 'inherit',
    };
  }

  function applyVisibilityAndLayout() {
    const vis = getVisibility();
    const layout = getLayout();
    const bmLayout = getBookmarkLayout();

    els.appShell.classList.toggle('hide-topbar', !vis.topbar);
    els.appShell.classList.toggle('hide-title', !vis.title);
    els.appShell.classList.toggle('hide-categories', !vis.categories);
    els.appShell.classList.toggle('hide-card-glass', !vis.cardGlass);
    els.appShell.classList.toggle('hide-icon-frame', !vis.iconFrame);
    els.appShell.classList.toggle('hide-icon', !vis.icon);
    els.appShell.classList.toggle('hide-name', !vis.name);
    els.appShell.classList.toggle('hide-desc', !vis.desc);
    els.appShell.classList.toggle('hide-bookmarks', !vis.bookmarks);
    els.appShell.classList.toggle('hide-bookmark-icons', !vis.bookmarkIcons);
    els.appShell.classList.toggle('hide-bookmark-names', !vis.bookmarkNames);
    els.appShell.classList.toggle('hide-bookmark-glass', !vis.bookmarkGlass);
    els.appShell.classList.toggle('hide-bookmark-icon-frame', !vis.bookmarkIconFrame);

    els.floatingControls.hidden = vis.topbar;
    if (!vis.topbar) {
      const eff = getEffectiveMode();
      els.floatingModeBtn.textContent = state.modePref === 'auto' ? `AUTO(${eff.toUpperCase()})` : eff.toUpperCase();
    }

    if (layout.desktopCols === 0) {
      els.appGrid.classList.add('grid-desktop-auto');
    } else {
      els.appGrid.classList.remove('grid-desktop-auto');
      document.documentElement.style.setProperty('--desktop-cols', String(layout.desktopCols));
    }
    document.documentElement.style.setProperty('--mobile-cols', String(layout.mobileCols));

    if (bmLayout.desktopCols === 0) {
      els.bookmarkBar.classList.add('grid-desktop-auto');
    } else {
      els.bookmarkBar.classList.remove('grid-desktop-auto');
      document.documentElement.style.setProperty('--bm-desktop-cols', String(bmLayout.desktopCols));
    }
    document.documentElement.style.setProperty('--bm-mobile-cols', String(bmLayout.mobileCols));
    document.documentElement.style.setProperty('--name-color', state.config?.grid?.nameColor || '#f8fafc');
  }

  function renderCardHtml(item, showName, showDesc, iconSizeOverride = 'inherit') {
    const { url, badge } = resolveAppLink(item);
    const tileClass = `tile-${item.tileSize || '1x1'}`;
    const effIconSize = iconSizeOverride && iconSizeOverride !== 'inherit' ? iconSizeOverride : (item.iconSize || 'md');
    const iconClass = `icon-${effIconSize}`;
    const accent = escapeHtml(item.color || '#3b82f6');
    const nameColorStyle = item.nameColor ? ` --tile-name-color: ${escapeHtml(item.nameColor)};` : '';
    const hasName = showName && !item.hideName && Boolean((item.name || '').trim());
    const titleHtml = hasName ? `<span class="app-title">${escapeHtml(item.name)}</span>` : '';
    const descHtml = showDesc && item.desc ? `<span class="app-desc">${escapeHtml(item.desc)}</span>` : '';
    const metaHtml = titleHtml || descHtml ? `<div class="app-meta">${titleHtml}${descHtml}</div>` : '';
    const badgeHtml = showDesc && badge ? `<span class="net-badge">${escapeHtml(badge)}</span>` : '';

    return `
      <article class="app-card ${tileClass} ${iconClass}" data-id="${escapeHtml(item.id)}" style="--tile-accent: ${accent};${nameColorStyle}">
        <div class="card-edit-bar">
          <div>
            <button type="button" class="mini-btn" data-action="move-prev" data-id="${escapeHtml(item.id)}" aria-label="前移">◀</button>
            <button type="button" class="mini-btn" data-action="move-next" data-id="${escapeHtml(item.id)}" aria-label="后移">▶</button>
          </div>
          <div>
            <button type="button" class="mini-btn" data-action="edit" data-id="${escapeHtml(item.id)}">编辑</button>
            <button type="button" class="mini-btn danger" data-action="delete" data-id="${escapeHtml(item.id)}" aria-label="删除">✕</button>
          </div>
        </div>
        ${badgeHtml}
        <a class="app-card-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(item.name || '链接')}">
          <div class="app-icon-wrap" aria-hidden="true">
            ${renderIconHtml(item)}
          </div>
          ${metaHtml}
        </a>
      </article>
    `;
  }

  function paginateItems(items, layout, pageKey, barEl, indicatorEl, prevBtn, nextBtn) {
    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    const cols = isMobile ? layout.mobileCols : (layout.desktopCols || 6);
    const rows = isMobile ? layout.mobileRows : layout.desktopRows;

    if (!rows || rows <= 0) {
      barEl.hidden = true;
      return items;
    }

    const capacity = Math.max(1, cols * rows);
    const pages = [];
    let current = [];
    let used = 0;

    for (const item of items) {
      const size = item.tileSize || '1x1';
      const spanCols = Math.min(size === '2x1' || size === '2x2' ? 2 : 1, cols);
      const spanRows = size === '2x2' ? 2 : 1;
      const weight = spanCols * spanRows;

      if (current.length > 0 && used + weight > capacity) {
        pages.push(current);
        current = [];
        used = 0;
      }
      current.push(item);
      used += weight;
    }
    if (current.length > 0) pages.push(current);

    const totalPages = Math.max(1, pages.length);
    if (state[pageKey] > totalPages) state[pageKey] = totalPages;
    if (state[pageKey] < 1) state[pageKey] = 1;

    if (totalPages <= 1) {
      barEl.hidden = true;
    } else {
      barEl.hidden = false;
      indicatorEl.textContent = `${state[pageKey]} / ${totalPages}`;
      prevBtn.disabled = state[pageKey] <= 1;
      nextBtn.disabled = state[pageKey] >= totalPages;
    }

    return pages[state[pageKey] - 1] || [];
  }

  function renderBookmarks() {
    const bms = state.config?.bookmarks || [];
    const vis = getVisibility(state.config);
    const bmLayout = getBookmarkLayout(state.config);
    els.bookmarkBar.classList.toggle('is-editing', state.isEditing);
    els.bookmarkActions.hidden = !(state.isEditing || bms.length === 0);

    if (bms.length === 0) {
      els.bmPaginationBar.hidden = true;
      els.bookmarkBar.innerHTML = '';
      return;
    }

    const visibleBms = paginateItems(
      bms,
      bmLayout,
      'bmCurrentPage',
      els.bmPaginationBar,
      els.bmPageIndicator,
      els.bmPrevPageBtn,
      els.bmNextPageBtn
    );
    els.bookmarkBar.innerHTML = visibleBms
      .map((bm) => renderCardHtml(bm, vis.bookmarkNames, vis.desc, bmLayout.iconSize))
      .join('');
  }

  function renderGrid() {
    const config = state.config;
    if (!config) return;

    els.siteTitle.textContent = config.title || 'NAS 导航';
    document.title = config.title || 'NAS 导航';
    els.siteSubtitle.textContent = config.subtitle || '';
    els.siteSubtitle.hidden = !config.subtitle;

    applyBackground(config.background, config.mobileBackground);
    applyVisibilityAndLayout();
    renderModeButtons();
    renderCategories();
    renderBookmarks();

    els.appGrid.classList.toggle('is-editing', state.isEditing);
    els.editModeBtn.setAttribute('aria-pressed', String(state.isEditing));
    els.editModeLabel.textContent = state.isEditing ? '完成' : '编辑';

    const vis = getVisibility(config);
    const filtered = (config.apps || []).filter((app) => {
      if (state.activeCategory !== '全部' && (app.category || '').trim() !== state.activeCategory) {
        return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      els.paginationBar.hidden = true;
      els.appGrid.innerHTML = `
        <div class="empty-state">
          <p>暂无应用，点击 <strong>+ 添加</strong> 创建一个吧。</p>
        </div>
      `;
      return;
    }

    const visibleApps = paginateItems(
      filtered,
      getLayout(config),
      'currentPage',
      els.paginationBar,
      els.pageIndicator,
      els.prevPageBtn,
      els.nextPageBtn
    );
    els.appGrid.innerHTML = visibleApps.map((app) => renderCardHtml(app, vis.name, vis.desc)).join('');
  }

  async function saveConfig() {
    const res = await fetch('/api/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state.config),
    });
    if (!res.ok) {
      throw new Error(`保存配置失败 (HTTP ${res.status})`);
    }
  }

  async function uploadImageFile(file) {
    if (!file) return '';
    if (file.size > 10 * 1024 * 1024) {
      throw new Error('图片大小不能超过 10MB');
    }
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('读取文件失败'));
      reader.readAsDataURL(file);
    });
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: file.name, dataUrl }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || '上传失败');
    }
    return data.url;
  }

  // Built-in icon picker
  function renderBuiltinIconPicker() {
    els.builtinIconGrid.innerHTML = Object.entries(window.NAS_ICONS)
      .map(
        ([key, item]) => `
        <button type="button" class="builtin-icon-item" data-icon-key="${key}" title="${escapeHtml(item.label)}" aria-label="${escapeHtml(item.label)}" aria-pressed="${
          state.selectedBuiltinIcon === key
        }">
          ${item.svg}
        </button>`
      )
      .join('');
  }

  function updateIconSourceVisibility() {
    const type = els.appIconType.value;
    els.iconBuiltinGroup.hidden = type !== 'builtin';
    els.iconUrlGroup.hidden = type !== 'url';
    els.iconUploadGroup.hidden = type !== 'upload';
    els.iconEmojiGroup.hidden = type !== 'emoji';
    updateAppPreview();
  }

  function getDraftAppFromForm() {
    const iconType = els.appIconType.value;
    let iconValue = 'globe';
    if (iconType === 'builtin') iconValue = state.selectedBuiltinIcon;
    else if (iconType === 'url') iconValue = els.appIconUrl.value.trim();
    else if (iconType === 'upload') iconValue = state.uploadedIconUrl;
    else if (iconType === 'emoji') iconValue = els.appIconEmoji.value.trim() || '🚀';

    return {
      id: els.appId.value || `app-${Date.now()}`,
      name: els.appName.value.trim(),
      category: els.appCategory.value.trim(),
      desc: els.appDesc.value.trim(),
      lanUrl: els.appLanUrl.value.trim(),
      wanUrl: els.appWanUrl.value.trim(),
      tileSize: els.appTileSize.value,
      iconSize: els.appIconSize.value,
      iconType,
      iconValue,
      color: els.appColor.value,
      nameColor: els.appNameColorCustom.checked ? els.appNameColor.value : '',
      hideName: !els.appShowName.checked,
    };
  }

  function updateAppPreview() {
    const draft = getDraftAppFromForm();
    els.appPreviewCard.className = `app-card preview-card tile-${draft.tileSize} icon-${draft.iconSize}`;
    els.appPreviewCard.style.setProperty('--tile-accent', draft.color);
    if (draft.nameColor) {
      els.appPreviewCard.style.setProperty('--tile-name-color', draft.nameColor);
    } else {
      els.appPreviewCard.style.removeProperty('--tile-name-color');
    }
    const titleHtml = !draft.hideName && draft.name ? `<span class="app-title">${escapeHtml(draft.name)}</span>` : '';
    const descHtml = draft.desc ? `<span class="app-desc">${escapeHtml(draft.desc)}</span>` : '';
    const metaHtml = titleHtml || descHtml ? `<div class="app-meta">${titleHtml}${descHtml}</div>` : '';
    els.appPreviewCard.innerHTML = `
      <div class="app-card-link">
        <div class="app-icon-wrap" aria-hidden="true">${renderIconHtml(draft)}</div>
        ${metaHtml}
      </div>
    `;
  }

  function openAppDialog(app = null, targetType = 'app') {
    renderBuiltinIconPicker();
    const isBm = targetType === 'bookmark';
    els.itemTargetType.value = targetType;

    if (app) {
      els.appDialogTitle.textContent = isBm ? '编辑书签' : '编辑应用';
      els.appId.value = app.id;
      els.appName.value = app.name || '';
      els.appCategory.value = app.category || '';
      els.appDesc.value = app.desc || '';
      els.appLanUrl.value = app.lanUrl || '';
      els.appWanUrl.value = app.wanUrl || '';
      els.appTileSize.value = app.tileSize || '1x1';
      els.appIconSize.value = app.iconSize || 'md';
      els.appIconType.value = app.iconType || 'builtin';
      els.appColor.value = app.color || '#3b82f6';
      els.appColorHex.textContent = els.appColor.value;
      els.appShowName.checked = !app.hideName;
      els.appNameColorCustom.checked = Boolean(app.nameColor);
      els.appNameColor.value = app.nameColor || state.config?.grid?.nameColor || '#f8fafc';

      state.selectedBuiltinIcon = app.iconType === 'builtin' ? app.iconValue || 'globe' : 'globe';
      els.appIconUrl.value = app.iconType === 'url' ? app.iconValue || '' : '';
      state.uploadedIconUrl = app.iconType === 'upload' ? app.iconValue || '' : '';
      els.appIconUploadStatus.textContent = state.uploadedIconUrl ? '已上传图标' : '';
      els.appIconEmoji.value = app.iconType === 'emoji' ? app.iconValue || '' : '';
      els.deleteAppBtn.hidden = false;
    } else {
      els.appDialogTitle.textContent = isBm ? '添加书签' : '添加应用';
      els.appForm.reset();
      els.itemTargetType.value = targetType;
      els.appId.value = '';
      els.appTileSize.value = '1x1';
      els.appIconSize.value = 'md';
      els.appIconType.value = 'builtin';
      els.appColor.value = '#3b82f6';
      els.appColorHex.textContent = '#3b82f6';
      els.appShowName.checked = true;
      els.appNameColorCustom.checked = false;
      els.appNameColor.value = state.config?.grid?.nameColor || '#f8fafc';
      state.selectedBuiltinIcon = 'globe';
      state.uploadedIconUrl = '';
      els.appIconUploadStatus.textContent = '';
      els.deleteAppBtn.hidden = true;
    }
    renderBuiltinIconPicker();
    updateIconSourceVisibility();
    els.appDialog.showModal();
  }

  function updateBgSourceVisibility() {
    const type = els.settingBgType.value;
    els.bgPresetGroup.hidden = type !== 'preset';
    els.bgUrlGroup.hidden = type !== 'url';
    els.bgUploadGroup.hidden = type !== 'upload';

    const mType = els.settingMobileBgType.value;
    els.mobileBgPresetGroup.hidden = mType !== 'preset';
    els.mobileBgUrlGroup.hidden = mType !== 'url';
    els.mobileBgUploadGroup.hidden = mType !== 'upload';
    els.mobileBgAdjustGroup.hidden = mType === 'same';
  }

  function openSettingsDialog() {
    const cfg = state.config;
    els.settingTitle.value = cfg.title || 'NAS 导航';
    els.settingSubtitle.value = cfg.subtitle || '';
    els.settingDefaultMode.value = cfg.defaultMode || 'auto';

    const bg = cfg.background || { type: 'preset', value: 'aurora', blur: 0, overlay: 0.35 };
    els.settingBgType.value = bg.type || 'preset';
    state.selectedPresetBg = bg.type === 'preset' ? bg.value || 'aurora' : 'aurora';
    els.presetChips.forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.preset === state.selectedPresetBg));
    });
    els.settingBgUrl.value = bg.type === 'url' ? bg.value || '' : '';
    state.uploadedBgUrl = bg.type === 'upload' ? bg.value || '' : '';
    els.bgUploadStatus.textContent = state.uploadedBgUrl ? '当前已使用上传壁纸' : '';

    const blur = Number(bg.blur) || 0;
    const overlayPct = Math.round((typeof bg.overlay === 'number' ? bg.overlay : 0.35) * 100);
    els.settingBgBlur.value = String(blur);
    els.bgBlurVal.textContent = `${blur}px`;
    els.settingBgOverlay.value = String(overlayPct);
    els.bgOverlayVal.textContent = `${overlayPct}%`;

    const mBg = cfg.mobileBackground || { type: 'same', value: 'aurora', blur: 0, overlay: 0.35 };
    els.settingMobileBgType.value = mBg.type || 'same';
    state.selectedMobilePresetBg = mBg.type === 'preset' ? mBg.value || 'aurora' : 'aurora';
    els.mobilePresetChips.forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.mobilePreset === state.selectedMobilePresetBg));
    });
    els.settingMobileBgUrl.value = mBg.type === 'url' ? mBg.value || '' : '';
    state.uploadedMobileBgUrl = mBg.type === 'upload' ? mBg.value || '' : '';
    els.mobileBgUploadStatus.textContent = state.uploadedMobileBgUrl ? '当前已使用上传壁纸' : '';

    const mBlur = Number(mBg.blur) || 0;
    const mOverlayPct = Math.round((typeof mBg.overlay === 'number' ? mBg.overlay : 0.35) * 100);
    els.settingMobileBgBlur.value = String(mBlur);
    els.mobileBgBlurVal.textContent = `${mBlur}px`;
    els.settingMobileBgOverlay.value = String(mOverlayPct);
    els.mobileBgOverlayVal.textContent = `${mOverlayPct}%`;

    const vis = getVisibility(cfg);
    els.settingShowTopbar.checked = vis.topbar;
    els.settingShowTitle.checked = vis.title;
    els.settingShowCategories.checked = vis.categories;
    els.settingShowCardGlass.checked = vis.cardGlass;
    els.settingShowIconFrame.checked = vis.iconFrame;
    els.settingShowIcon.checked = vis.icon;
    els.settingShowName.checked = vis.name;
    els.settingShowDesc.checked = vis.desc;
    els.settingShowBookmarks.checked = vis.bookmarks;
    els.settingShowBookmarkIcons.checked = vis.bookmarkIcons;
    els.settingShowBookmarkNames.checked = vis.bookmarkNames;
    els.settingShowBookmarkGlass.checked = vis.bookmarkGlass;
    els.settingShowBookmarkIconFrame.checked = vis.bookmarkIconFrame;
    const globalNameColor = cfg.grid?.nameColor || '#f8fafc';
    els.settingNameColor.value = globalNameColor;
    els.settingNameColorHex.textContent = globalNameColor;

    const layout = getLayout(cfg);
    els.settingDesktopCols.value = String(layout.desktopCols);
    els.settingDesktopRows.value = String(layout.desktopRows);
    els.settingMobileCols.value = String(layout.mobileCols);
    els.settingMobileRows.value = String(layout.mobileRows);

    const bmLayout = getBookmarkLayout(cfg);
    els.settingBmDesktopCols.value = String(bmLayout.desktopCols);
    els.settingBmDesktopRows.value = String(bmLayout.desktopRows);
    els.settingBmMobileCols.value = String(bmLayout.mobileCols);
    els.settingBmMobileRows.value = String(bmLayout.mobileRows);
    els.settingBmIconSize.value = bmLayout.iconSize || 'inherit';

    updateBgSourceVisibility();
    els.settingsDialog.showModal();
  }

  // Fallback for browsers without native <dialog closedby="any">
  function setupDialogLightDismissFallback() {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }

  function bindEvents() {
    setupDialogLightDismissFallback();

    // Close dialog buttons
    document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-close-dialog');
        document.getElementById(id)?.close();
      });
    });

    // Mode switch
    els.modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.modePref = btn.dataset.mode;
        localStorage.setItem(MODE_STORAGE_KEY, state.modePref);
        renderGrid();
        const eff = getEffectiveMode();
        showToast(`已切换为${eff === 'lan' ? '内网 (LAN)' : '公网 (WAN)'}访问`);
      });
    });

    function closeCardContextMenu() {
      els.cardContextMenu.hidden = true;
      els.cardContextMenu.innerHTML = '';
    }

    function setNetworkMode(mode) {
      state.modePref = mode;
      localStorage.setItem(MODE_STORAGE_KEY, mode);
      renderGrid();
      const eff = getEffectiveMode();
      showToast(`已切换为${eff === 'lan' ? '内网 (LAN)' : '公网 (WAN)'}访问`);
    }

    function openCardContextMenu(item, targetType, clientX, clientY) {
      const lan = (item.lanUrl || '').trim();
      const wan = (item.wanUrl || '').trim();
      const title = escapeHtml(item.name || (targetType === 'bookmark' ? '未命名书签' : '未命名应用'));

      els.cardContextMenu.innerHTML = `
        <div class="context-menu-header">${title}</div>
        ${lan ? `<button type="button" class="context-menu-item" data-ctx="open-lan" data-type="${targetType}" data-id="${escapeHtml(item.id)}"><span>内网打开</span><span>LAN</span></button>` : ''}
        ${wan ? `<button type="button" class="context-menu-item" data-ctx="open-wan" data-type="${targetType}" data-id="${escapeHtml(item.id)}"><span>公网打开</span><span>WAN</span></button>` : ''}
        ${lan || wan ? `<div class="context-menu-divider"></div>` : ''}
        <button type="button" class="context-menu-item ${state.modePref === 'lan' ? 'active' : ''}" data-ctx="mode-lan"><span>切换为内网访问</span>${state.modePref === 'lan' ? '<span>✓</span>' : ''}</button>
        <button type="button" class="context-menu-item ${state.modePref === 'wan' ? 'active' : ''}" data-ctx="mode-wan"><span>切换为公网访问</span>${state.modePref === 'wan' ? '<span>✓</span>' : ''}</button>
        <button type="button" class="context-menu-item ${state.modePref === 'auto' ? 'active' : ''}" data-ctx="mode-auto"><span>切换为自动模式</span>${state.modePref === 'auto' ? '<span>✓</span>' : ''}</button>
        <div class="context-menu-divider"></div>
        <button type="button" class="context-menu-item" data-ctx="edit" data-type="${targetType}" data-id="${escapeHtml(item.id)}"><span>编辑</span></button>
        <button type="button" class="context-menu-item danger" data-ctx="delete" data-type="${targetType}" data-id="${escapeHtml(item.id)}"><span>删除</span></button>
      `;

      els.cardContextMenu.hidden = false;
      const rect = els.cardContextMenu.getBoundingClientRect();
      const x = Math.max(8, Math.min(clientX, window.innerWidth - rect.width - 8));
      const y = Math.max(8, Math.min(clientY, window.innerHeight - rect.height - 8));
      els.cardContextMenu.style.left = `${x}px`;
      els.cardContextMenu.style.top = `${y}px`;
    }

    function getListByType(targetType) {
      if (targetType === 'bookmark') {
        if (!Array.isArray(state.config.bookmarks)) state.config.bookmarks = [];
        return state.config.bookmarks;
      }
      return state.config.apps;
    }

    els.cardContextMenu.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-ctx]');
      if (!btn) return;
      const ctx = btn.dataset.ctx;
      const id = btn.dataset.id;
      const targetType = btn.dataset.type || 'app';
      const list = getListByType(targetType);
      const item = list.find((a) => a.id === id);
      closeCardContextMenu();

      if (ctx === 'open-lan' && item?.lanUrl) {
        window.open(item.lanUrl, '_blank', 'noopener,noreferrer');
      } else if (ctx === 'open-wan' && item?.wanUrl) {
        window.open(item.wanUrl, '_blank', 'noopener,noreferrer');
      } else if (ctx === 'mode-lan') {
        setNetworkMode('lan');
      } else if (ctx === 'mode-wan') {
        setNetworkMode('wan');
      } else if (ctx === 'mode-auto') {
        setNetworkMode('auto');
      } else if (ctx === 'edit' && item) {
        openAppDialog(item, targetType);
      } else if (ctx === 'delete' && item) {
        const idx = list.findIndex((a) => a.id === id);
        if (idx >= 0) list.splice(idx, 1);
        await saveConfig();
        renderGrid();
        showToast(`已删除 ${item.name || ''}`);
      }
    });

    document.addEventListener('pointerdown', (e) => {
      if (!els.cardContextMenu.hidden && !e.target.closest('#cardContextMenu')) {
        closeCardContextMenu();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.cardContextMenu.hidden) {
        closeCardContextMenu();
      }
    });
    window.addEventListener('scroll', closeCardContextMenu, { passive: true });

    function attachGridInteractions(gridEl, targetType) {
      gridEl.addEventListener('contextmenu', (e) => {
        const card = e.target.closest('.app-card');
        if (!card) return;
        const item = getListByType(targetType).find((a) => a.id === card.dataset.id);
        if (!item) return;
        e.preventDefault();
        openCardContextMenu(item, targetType, e.clientX, e.clientY);
      });

      let longPressTimer = null;
      let pressStart = null;
      gridEl.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        const card = e.target.closest('.app-card');
        if (!card || e.target.closest('[data-action]')) return;
        const item = getListByType(targetType).find((a) => a.id === card.dataset.id);
        if (!item) return;
        const touch = e.touches[0];
        pressStart = { x: touch.clientX, y: touch.clientY };
        clearTimeout(longPressTimer);
        longPressTimer = setTimeout(() => {
          state.suppressNextClick = true;
          openCardContextMenu(item, targetType, touch.clientX, touch.clientY);
        }, 450);
      }, { passive: true });

      gridEl.addEventListener('touchmove', (e) => {
        if (!longPressTimer || !pressStart || e.touches.length !== 1) return;
        const touch = e.touches[0];
        if (Math.hypot(touch.clientX - pressStart.x, touch.clientY - pressStart.y) > 10) {
          clearTimeout(longPressTimer);
          longPressTimer = null;
        }
      }, { passive: true });

      ['touchend', 'touchcancel'].forEach((evt) => {
        gridEl.addEventListener(evt, () => {
          clearTimeout(longPressTimer);
          longPressTimer = null;
        }, { passive: true });
      });

      gridEl.addEventListener('click', (e) => {
        if (state.suppressNextClick) {
          e.preventDefault();
          e.stopPropagation();
          state.suppressNextClick = false;
        }
      }, true);

      gridEl.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-action]');
        const list = getListByType(targetType);
        if (!btn) {
          if (state.isEditing && e.target.closest('.app-card-link')) {
            e.preventDefault();
            const card = e.target.closest('.app-card');
            const item = list.find((a) => a.id === card?.dataset.id);
            if (item) openAppDialog(item, targetType);
          }
          return;
        }

        e.preventDefault();
        e.stopPropagation();
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        const idx = list.findIndex((a) => a.id === id);
        if (idx === -1) return;

        if (action === 'edit') {
          openAppDialog(list[idx], targetType);
        } else if (action === 'delete') {
          const name = list[idx].name || '';
          list.splice(idx, 1);
          await saveConfig();
          renderGrid();
          showToast(`已删除 ${name}`);
        } else if (action === 'move-prev' && idx > 0) {
          [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
          await saveConfig();
          renderGrid();
        } else if (action === 'move-next' && idx < list.length - 1) {
          [list[idx], list[idx + 1]] = [list[idx + 1], list[idx]];
          await saveConfig();
          renderGrid();
        }
      });
    }

    attachGridInteractions(els.appGrid, 'app');
    attachGridInteractions(els.bookmarkBar, 'bookmark');

    // Category filter
    els.categoryBar.addEventListener('click', (e) => {
      const pill = e.target.closest('.cat-pill');
      if (!pill) return;
      state.activeCategory = pill.dataset.cat;
      renderGrid();
    });

    // Edit mode & topbar actions
    els.editModeBtn.addEventListener('click', () => {
      state.isEditing = !state.isEditing;
      renderGrid();
    });

    els.addAppBtn.addEventListener('click', () => openAppDialog(null, 'app'));
    els.addBookmarkBtn.addEventListener('click', () => openAppDialog(null, 'bookmark'));
    els.openSettingsBtn.addEventListener('click', openSettingsDialog);
    els.floatingSettingsBtn.addEventListener('click', openSettingsDialog);
    els.floatingModeBtn.addEventListener('click', () => {
      const order = ['lan', 'wan', 'auto'];
      const next = order[(order.indexOf(state.modePref) + 1) % order.length];
      state.modePref = next;
      localStorage.setItem(MODE_STORAGE_KEY, next);
      renderGrid();
      const eff = getEffectiveMode();
      showToast(`Switched to ${eff.toUpperCase()}`);
    });

    // Reveal floating controls on mobile touch/swipe and auto-hide after 3s
    let floatHideTimer = null;
    const revealFloatingControls = () => {
      els.floatingControls.classList.add('revealed');
      clearTimeout(floatHideTimer);
      floatHideTimer = setTimeout(() => {
        els.floatingControls.classList.remove('revealed');
      }, 3000);
    };
    ['touchstart', 'touchmove', 'pointerenter'].forEach((evt) => {
      els.floatingControls.addEventListener(evt, revealFloatingControls, { passive: true });
    });

    els.prevPageBtn.addEventListener('click', () => {
      if (state.currentPage > 1) {
        state.currentPage -= 1;
        renderGrid();
      }
    });
    els.nextPageBtn.addEventListener('click', () => {
      state.currentPage += 1;
      renderGrid();
    });
    els.bmPrevPageBtn.addEventListener('click', () => {
      if (state.bmCurrentPage > 1) {
        state.bmCurrentPage -= 1;
        renderBookmarks();
      }
    });
    els.bmNextPageBtn.addEventListener('click', () => {
      state.bmCurrentPage += 1;
      renderBookmarks();
    });
    window.matchMedia('(max-width: 640px)').addEventListener('change', () => {
      state.currentPage = 1;
      state.bmCurrentPage = 1;
      renderGrid();
    });

    // App form live preview
    els.appIconType.addEventListener('change', updateIconSourceVisibility);
    [els.appName, els.appDesc, els.appTileSize, els.appIconSize, els.appIconUrl, els.appIconEmoji].forEach((el) => {
      el.addEventListener('input', updateAppPreview);
      el.addEventListener('change', updateAppPreview);
    });
    els.appColor.addEventListener('input', () => {
      els.appColorHex.textContent = els.appColor.value;
      updateAppPreview();
    });
    els.appNameColor.addEventListener('input', () => {
      els.appNameColorCustom.checked = true;
      updateAppPreview();
    });
    els.appNameColorCustom.addEventListener('change', updateAppPreview);
    els.appShowName.addEventListener('change', updateAppPreview);

    els.builtinIconGrid.addEventListener('click', (e) => {
      const item = e.target.closest('.builtin-icon-item');
      if (!item) return;
      state.selectedBuiltinIcon = item.dataset.iconKey;
      els.builtinIconGrid.querySelectorAll('.builtin-icon-item').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn === item));
      });
      updateAppPreview();
    });

    els.appIconFile.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      els.appIconUploadStatus.textContent = '上传中...';
      try {
        state.uploadedIconUrl = await uploadImageFile(file);
        els.appIconUploadStatus.textContent = '上传成功';
        updateAppPreview();
      } catch (err) {
        els.appIconUploadStatus.textContent = err.message;
      }
    });

    els.deleteAppBtn.addEventListener('click', async () => {
      const id = els.appId.value;
      const targetType = els.itemTargetType.value || 'app';
      if (!id) return;
      const list = getListByType(targetType);
      const idx = list.findIndex((a) => a.id === id);
      if (idx >= 0) list.splice(idx, 1);
      await saveConfig();
      els.appDialog.close();
      renderGrid();
      showToast(targetType === 'bookmark' ? '书签已删除' : '应用已删除');
    });

    els.appForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const targetType = els.itemTargetType.value || 'app';
      const draft = getDraftAppFromForm();
      if (!els.appId.value && targetType === 'bookmark') {
        draft.id = `bm-${Date.now()}`;
      }
      if (!draft.lanUrl && !draft.wanUrl) {
        showToast('请至少填写内网地址或公网地址之一');
        return;
      }
      const list = getListByType(targetType);
      const existingIdx = list.findIndex((a) => a.id === els.appId.value);
      if (existingIdx >= 0) {
        list[existingIdx] = draft;
      } else {
        list.push(draft);
      }
      try {
        await saveConfig();
        els.appDialog.close();
        renderGrid();
        showToast(targetType === 'bookmark' ? '书签已保存' : '应用已保存');
      } catch (err) {
        showToast(err.message);
      }
    });

    // Settings form
    els.settingBgType.addEventListener('change', updateBgSourceVisibility);
    els.settingMobileBgType.addEventListener('change', updateBgSourceVisibility);

    els.presetChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        state.selectedPresetBg = chip.dataset.preset;
        els.presetChips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        applyBackground({
          type: 'preset',
          value: state.selectedPresetBg,
          blur: Number(els.settingBgBlur.value),
          overlay: Number(els.settingBgOverlay.value) / 100,
        }, state.config.mobileBackground);
      });
    });

    els.mobilePresetChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        state.selectedMobilePresetBg = chip.dataset.mobilePreset;
        els.mobilePresetChips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      });
    });

    els.settingBgFile.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      els.bgUploadStatus.textContent = '上传中...';
      try {
        state.uploadedBgUrl = await uploadImageFile(file);
        els.bgUploadStatus.textContent = '上传成功';
        applyBackground({
          type: 'upload',
          value: state.uploadedBgUrl,
          blur: Number(els.settingBgBlur.value),
          overlay: Number(els.settingBgOverlay.value) / 100,
        }, state.config.mobileBackground);
      } catch (err) {
        els.bgUploadStatus.textContent = err.message;
      }
    });

    els.settingMobileBgFile.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      els.mobileBgUploadStatus.textContent = '上传中...';
      try {
        state.uploadedMobileBgUrl = await uploadImageFile(file);
        els.mobileBgUploadStatus.textContent = '上传成功';
      } catch (err) {
        els.mobileBgUploadStatus.textContent = err.message;
      }
    });

    els.settingBgBlur.addEventListener('input', () => {
      els.bgBlurVal.textContent = `${els.settingBgBlur.value}px`;
      document.documentElement.style.setProperty('--bg-blur', `${els.settingBgBlur.value}px`);
    });

    els.settingBgOverlay.addEventListener('input', () => {
      els.bgOverlayVal.textContent = `${els.settingBgOverlay.value}%`;
      document.documentElement.style.setProperty('--bg-overlay', String(Number(els.settingBgOverlay.value) / 100));
    });

    els.settingMobileBgBlur.addEventListener('input', () => {
      els.mobileBgBlurVal.textContent = `${els.settingMobileBgBlur.value}px`;
    });

    els.settingMobileBgOverlay.addEventListener('input', () => {
      els.mobileBgOverlayVal.textContent = `${els.settingMobileBgOverlay.value}%`;
    });

    els.settingNameColor.addEventListener('input', () => {
      els.settingNameColorHex.textContent = els.settingNameColor.value;
      document.documentElement.style.setProperty('--name-color', els.settingNameColor.value);
    });

    els.settingsForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const bgType = els.settingBgType.value;
      let bgValue = state.selectedPresetBg;
      if (bgType === 'url') bgValue = els.settingBgUrl.value.trim();
      else if (bgType === 'upload') bgValue = state.uploadedBgUrl;

      const mBgType = els.settingMobileBgType.value;
      let mBgValue = state.selectedMobilePresetBg;
      if (mBgType === 'url') mBgValue = els.settingMobileBgUrl.value.trim();
      else if (mBgType === 'upload') mBgValue = state.uploadedMobileBgUrl;

      state.config.title = els.settingTitle.value.trim() || 'NAS 导航';
      state.config.subtitle = els.settingSubtitle.value.trim();
      state.config.defaultMode = els.settingDefaultMode.value;
      state.config.background = {
        type: bgType,
        value: bgValue,
        blur: Number(els.settingBgBlur.value) || 0,
        overlay: Number(els.settingBgOverlay.value) / 100,
      };
      state.config.mobileBackground = {
        type: mBgType,
        value: mBgValue,
        blur: Number(els.settingMobileBgBlur.value) || 0,
        overlay: Number(els.settingMobileBgOverlay.value) / 100,
      };
      state.config.visibility = {
        topbar: els.settingShowTopbar.checked,
        title: els.settingShowTitle.checked,
        categories: els.settingShowCategories.checked,
        cardGlass: els.settingShowCardGlass.checked,
        iconFrame: els.settingShowIconFrame.checked,
        icon: els.settingShowIcon.checked,
        name: els.settingShowName.checked,
        desc: els.settingShowDesc.checked,
        bookmarks: els.settingShowBookmarks.checked,
        bookmarkIcons: els.settingShowBookmarkIcons.checked,
        bookmarkNames: els.settingShowBookmarkNames.checked,
        bookmarkGlass: els.settingShowBookmarkGlass.checked,
        bookmarkIconFrame: els.settingShowBookmarkIconFrame.checked,
      };
      state.config.layout = {
        desktopCols: Number(els.settingDesktopCols.value),
        desktopRows: Number(els.settingDesktopRows.value),
        mobileCols: Number(els.settingMobileCols.value),
        mobileRows: Number(els.settingMobileRows.value),
      };
      state.config.bookmarkLayout = {
        desktopCols: Number(els.settingBmDesktopCols.value),
        desktopRows: Number(els.settingBmDesktopRows.value),
        mobileCols: Number(els.settingBmMobileCols.value),
        mobileRows: Number(els.settingBmMobileRows.value),
        iconSize: els.settingBmIconSize.value,
      };
      state.config.grid = {
        ...(state.config.grid || {}),
        showLabels: els.settingShowDesc.checked,
        nameColor: els.settingNameColor.value,
      };
      state.currentPage = 1;
      state.bmCurrentPage = 1;

      try {
        await saveConfig();
        els.settingsDialog.close();
        renderGrid();
        showToast('设置已保存');
      } catch (err) {
        showToast(err.message);
      }
    });

    // Export / Import
    els.exportConfigBtn.addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = '/api/export';
      a.download = `nas-nav-config-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('正在导出配置');
    });

    els.importConfigFile.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (!parsed || !Array.isArray(parsed.apps)) {
          throw new Error('无效的配置文件格式');
        }
        state.config = parsed;
        await saveConfig();
        els.settingsDialog.close();
        renderGrid();
        showToast('配置已导入');
      } catch (err) {
        showToast(err.message || '导入失败');
      }
      e.target.value = '';
    });
  }

  async function init() {
    bindEvents();
    try {
      const res = await fetch('/api/config');
      state.config = await res.json();
      if (!localStorage.getItem(MODE_STORAGE_KEY) && state.config.defaultMode) {
        state.modePref = state.config.defaultMode;
      }
      renderGrid();
    } catch (err) {
      console.error(err);
      showToast('加载配置失败，请检查容器服务');
    }
  }

  init();
})();
