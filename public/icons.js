// Curated built-in SVG icons for Unraid & NAS self-hosted apps
window.NAS_ICONS = {
  unraid: {
    label: 'Unraid',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12v4M7 8v8M12 4v16M17 8v8M21 12v4"/></svg>`
  },
  docker: {
    label: 'Docker',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 13h18c-.5 4.5-3.5 7-8.5 7C7 20 3.5 17.5 3 13Z"/><path d="M6 10h3v3H6zM10 10h3v3h-3zM14 10h3v3h-3zM10 7h3v3h-3zM19 10c1 0 2 .5 2 1.5"/></svg>`
  },
  jellyfin: {
    label: 'Jellyfin',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3c-2.5 0-9 11.5-7.5 14.5S9 20 12 20s6 .5 7.5-2.5S14.5 3 12 3Z"/><path d="M12 9.5c-1 0-3.5 4.5-3 5.5s2 1 3 1 2.5 0 3-1-2-5.5-3-5.5Z"/></svg>`
  },
  plex: {
    label: 'Plex',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M8 4h4l5 8-5 8H8l5-8-5-8Z"/></svg>`
  },
  emby: {
    label: 'Emby',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 2 8 6v8l-8 6-8-6V8l8-6Z"/><path d="m10 9 5 3-5 3V9Z" fill="currentColor"/></svg>`
  },
  qbittorrent: {
    label: 'qBittorrent',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v8m0 0-3-3m3 3 3-3"/></svg>`
  },
  transmission: {
    label: 'Transmission',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M5 17h14l-1.5 4h-11L5 17Z"/></svg>`
  },
  immich: {
    label: 'Immich / 相册',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 16-5-5-5 5-2-2-6 6"/></svg>`
  },
  nextcloud: {
    label: 'Nextcloud / 网盘',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><circle cx="5.5" cy="12" r="2.5"/><circle cx="18.5" cy="12" r="2.5"/></svg>`
  },
  vaultwarden: {
    label: 'Vaultwarden / 密码',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8.5 8 9.5 4.5-1 8-4.5 8-9.5V6l-8-3Z"/><path d="M12 8v8"/></svg>`
  },
  adguard: {
    label: 'AdGuard / DNS',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3 4 6.5V12c0 4.8 3.4 8.2 8 9 4.6-.8 8-4.2 8-9V6.5L12 3Z"/><path d="m9 12 2 2 4-4"/></svg>`
  },
  homeassistant: {
    label: 'Home Assistant',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M12 20v-6m0 0-2.5-2.5M12 14l2.5-2.5"/></svg>`
  },
  portainer: {
    label: 'Portainer',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16h18M5 16l2-7h10l2 7"/><path d="M9 9V5h6v4"/></svg>`
  },
  nginx: {
    label: 'Nginx / 反代',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 2 8.5 5v10L12 22l-8.5-5V7L12 2Z"/><path d="M9 16V8l6 8V8"/></svg>`
  },
  tailscale: {
    label: 'Tailscale / 组网',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="7" r="2"/><circle cx="12" cy="7" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="6" cy="13" r="2" opacity=".35"/><circle cx="12" cy="13" r="2"/><circle cx="18" cy="13" r="2" opacity=".35"/><circle cx="6" cy="19" r="2" opacity=".35"/><circle cx="12" cy="19" r="2"/><circle cx="18" cy="19" r="2" opacity=".35"/></svg>`
  },
  grafana: {
    label: 'Grafana / 监控',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h16"/><path d="M6 15l4-5 4 3 4-6"/></svg>`
  },
  uptime: {
    label: 'Uptime Kuma',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M6 12h3l2-4 2 8 2-4h3"/></svg>`
  },
  alist: {
    label: 'AList / 文件',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></svg>`
  },
  router: {
    label: '路由器 / OpenWrt',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="13" width="18" height="6" rx="2"/><path d="M7 13V7M17 13V7M7 16h.01M11 16h.01"/></svg>`
  },
  terminal: {
    label: '终端 / SSH',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 10 3 2-3 2M13 14h4"/></svg>`
  },
  nas: {
    label: 'NAS / 存储',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M8 7h.01M8 17h.01M14 7h3M14 17h3"/></svg>`
  },
  globe: {
    label: '网页 / 通用',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/></svg>`
  }
};
