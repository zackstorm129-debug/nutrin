import type { Msgs } from "../config";

/** Add-to-home-screen prompt (src/components/InstallPrompt.tsx). */
export const installMsgs = {
  /* Android / Chromium — a real one-tap install via beforeinstallprompt. */
  androidTitle: {
    en: "📱 Install {brand}",
    zh: "📱 安装 {brand}",
    pt: "📱 Instalar o {brand}",
  },
  androidBody: {
    en: "Put it on your home screen — it opens full-screen and keeps working offline.",
    zh: "添加到主屏幕——全屏打开，离线也能用。",
    pt: "Coloque na tela de início — abre em tela cheia e funciona mesmo offline.",
  },
  install: {
    en: "Install app",
    zh: "安装应用",
    pt: "Instalar app",
  },

  /* iOS Safari — no install API exists, so we show the manual steps. */
  iosTitle: {
    en: "📱 Add {brand} to your home screen",
    zh: "📱 把 {brand} 添加到主屏幕",
    pt: "📱 Adicione o {brand} à tela de início",
  },
  iosBody: {
    en: "It opens full-screen like an app and keeps working offline. Three taps:",
    zh: "添加后像应用一样全屏打开，离线也能用。三步就好：",
    pt: "Abre em tela cheia como um app e funciona offline. Três toques:",
  },
  // Browser-neutral: Chrome and Edge on iOS have the same share sheet, and
  // saying "Safari" would send those readers hunting for a toolbar they can't see.
  iosStep1: {
    en: "Tap the Share icon in the browser toolbar",
    zh: "点击浏览器工具栏中的分享图标",
    pt: "Toque no ícone de Compartilhar na barra do navegador",
  },
  iosStep2: {
    en: "Scroll down and choose “Add to Home Screen”",
    zh: "向下滑动，选择“添加到主屏幕”",
    pt: 'Role pra baixo e escolha "Adicionar à Tela de Início"',
  },
  iosStep3: {
    en: "Tap “Add” — that's it.",
    zh: "点击“添加”，就完成了。",
    pt: 'Toque em "Adicionar" — pronto.',
  },

  dismiss: {
    en: "Not now",
    zh: "以后再说",
    pt: "Agora não",
  },
} satisfies Msgs;
