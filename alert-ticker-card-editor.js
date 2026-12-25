/**
 * AlertTicker Card Editor v1.3.40
 * Visual editor for the AlertTicker Card custom Lovelace component.
 */

const LitElement = Object.getPrototypeOf(
  customElements.get("ha-panel-lovelace") || customElements.get("hui-view")
);
const html = LitElement.prototype.html;
const css = LitElement.prototype.css;

// Must match the version in alert-ticker-card.js
const CARD_VERSION = "1.3.40";

// ---------------------------------------------------------------------------
// Theme metadata — mirrors alert-ticker-card.js
// ---------------------------------------------------------------------------
const THEME_META = {
  emergency:    { icon: "🚨", category: "critical" },
  fire:         { icon: "🔥", category: "critical" },
  alarm:        { icon: "🔴", category: "critical" },
  lightning:    { icon: "🌩️", category: "critical" },
  warning:      { icon: "⚠️", category: "warning"  },
  caution:      { icon: "🟡", category: "warning"  },
  info:         { icon: "ℹ️", category: "info"     },
  notification: { icon: "🔔", category: "info"     },
  aurora:       { icon: "🌌", category: "info"     },
  success:      { icon: "✅", category: "ok"       },
  check:        { icon: "🟢", category: "ok"       },
  confetti:     { icon: "🎉", category: "ok"       },
  ticker:       { icon: "📰", category: "style"    },
  neon:         { icon: "⚡", category: "style"    },
  glass:        { icon: "🔮", category: "style"    },
  matrix:       { icon: "💻", category: "style"    },
  minimal:      { icon: "📋", category: "style"    },
  retro:        { icon: "📺", category: "style"    },
  nuclear:      { icon: "☢️", category: "critical" },
  flood:        { icon: "🌊", category: "critical" },
  motion:       { icon: "👁️", category: "critical" },
  intruder:     { icon: "🚷", category: "critical" },
  toxic:        { icon: "☠️", category: "critical" },
  radar:        { icon: "🎯", category: "warning"  },
  temperature:  { icon: "🌡️", category: "warning"  },
  battery:      { icon: "🔋", category: "warning"  },
  battery3d:    { icon: "🔋", category: "warning"  },
  door:         { icon: "🚪", category: "warning"  },
  window:       { icon: "🪟", category: "warning"  },
  hologram:     { icon: "🔷", category: "info"     },
  presence:     { icon: "🏠", category: "info"     },
  update:       { icon: "🔄", category: "info"     },
  heartbeat:    { icon: "💓", category: "ok"       },
  shield:       { icon: "🛡️", category: "ok"       },
  power:        { icon: "⚡", category: "ok"       },
  cyberpunk:    { icon: "🤖", category: "style"    },
  vapor:        { icon: "🌸", category: "style"    },
  lava:         { icon: "🌋", category: "style"    },
  smoke:        { icon: "🌫️", category: "warning"  },
  wind:         { icon: "💨", category: "warning"  },
  leak:         { icon: "💧", category: "warning"  },
  cloud:        { icon: "☁️", category: "info"     },
  satellite:    { icon: "📡", category: "info"     },
  tips:         { icon: "💡", category: "info"     },
  light:        { icon: "🔆", category: "info"     },
  music:        { icon: "🎵", category: "info"     },
  sunrise:      { icon: "🌅", category: "ok"       },
  plant:        { icon: "🌱", category: "ok"       },
  lock:         { icon: "🔒", category: "ok"       },
  // --- 3D Spectacular ---
  portal:   { icon: "🌀", category: "critical" },
  void:     { icon: "⚫", category: "critical" },
  volt:     { icon: "⚡", category: "warning"  },
  nebula:   { icon: "🌌", category: "warning"  },
  prism:    { icon: "💎", category: "info"     },
  arcade:   { icon: "🕹️", category: "info"     },
  diamond:  { icon: "💠", category: "ok"       },
  quantum:  { icon: "⚛️", category: "ok"       },
  // --- Weather Forecast ---
  storm:    { icon: "⛈️", category: "warning"  },
  frost:    { icon: "❄️", category: "info"     },
  // --- Timer (only shown when entity is timer.*) ---
  countdown:    { icon: "⏱️", category: "timer"    },
  hourglass:    { icon: "⏳", category: "timer"    },
  timer_pulse:  { icon: "💥", category: "timer"    },
  timer_ring:   { icon: "🔵", category: "timer"    },
};

// ---------------------------------------------------------------------------
// Alert templates — one-click preset bundles for common HA use cases.
// Each template contains one or more alert configs that are appended to the
// current alerts list when the user picks the template from the dropdown.
// Uses device_class filters so no per-entity selection is required — the
// template auto-matches all pertinent entities on the user's HA instance.
// ---------------------------------------------------------------------------
const ALERT_TEMPLATES = {
  battery_monitor: {
    icon: "🔋",
    nameByLang: {
      it: "Monitor batterie", en: "Battery Monitor", fr: "Surveillance batteries",
      de: "Batterie-Monitor", nl: "Batterij monitor", vi: "Giám sát pin",
      ru: "Мониторинг батарей", da: "Batteri-overvågning", cs: "Sledování baterií",
      pt: "Monitor de baterias", es: "Monitor de baterías", tr: "Pil izleyici",
      sr: "Надзор батерија",
      "sr-Latn": "Nadzor baterija",
    },
    descByLang: {
      it: "Avvisa quando una batteria scende sotto il 20%",
      en: "Alerts when any battery drops below 20%",
      fr: "Alerte quand une batterie descend sous 20%",
      de: "Warnung wenn eine Batterie unter 20% fällt",
      nl: "Waarschuwing wanneer een batterij onder 20% zakt",
      vi: "Cảnh báo khi pin giảm xuống dưới 20%",
      ru: "Оповещение когда батарея падает ниже 20%",
      da: "Advarsel når batterier falder under 20%",
      cs: "Upozornění, když baterie klesne pod 20%",
      pt: "Alerta quando qualquer bateria cai abaixo de 20%",
      es: "Alerta cuando cualquier batería baja del 20%",
      tr: "Herhangi bir pil %20'nin altına düştüğünde uyarır",
      sr: "Обавести када батерија падне испод 20%",
      "sr-Latn": "Obavesti kada baterija padne ispod 20%",
    },
    alerts: [{
      device_class: "battery",
      operator: "<=",
      state: "20",
      theme: "battery3d",
      priority: 2,
      use_ha_icon: true,
      message: "",
    }],
  },

  doors_windows: {
    icon: "🚪",
    nameByLang: {
      it: "Porte & finestre", en: "Doors & Windows", fr: "Portes & fenêtres",
      de: "Türen & Fenster", nl: "Deuren & ramen", vi: "Cửa & cửa sổ",
      ru: "Двери и окна", da: "Døre & vinduer", cs: "Dveře & okna",
      pt: "Portas & janelas", es: "Puertas & ventanas", tr: "Kapılar & pencereler",
      sr: "Врата и прозори",
      "sr-Latn": "Vrata i prozori",
    },
    descByLang: {
      it: "Avvisa quando porte o finestre sono aperte",
      en: "Alerts when doors or windows are open",
      fr: "Alerte quand portes ou fenêtres sont ouvertes",
      de: "Warnung wenn Türen oder Fenster geöffnet sind",
      nl: "Waarschuwing wanneer deuren of ramen open zijn",
      vi: "Cảnh báo khi cửa hoặc cửa sổ mở",
      ru: "Оповещение когда двери или окна открыты",
      da: "Advarsel når døre eller vinduer er åbne",
      cs: "Upozornění, když jsou dveře nebo okna otevřené",
      pt: "Alerta quando portas ou janelas estão abertas",
      es: "Alerta cuando puertas o ventanas están abiertas",
      tr: "Kapılar veya pencereler açık olduğunda uyarır",
      sr: "Обавести када су врата или прозори отворени",
      "sr-Latn": "Obavesti kada su vrata ili prozori otvoreni",
    },
    alerts: [
      { device_class: "door",   state: ["on", "open"], theme: "caution", priority: 3, use_ha_icon: true, message: "" },
      { device_class: "window", state: ["on", "open"], theme: "caution", priority: 3, use_ha_icon: true, message: "" },
    ],
  },

  fire_safety: {
    icon: "🔥",
    nameByLang: {
      it: "Sicurezza fumo & CO", en: "Fire & CO Safety", fr: "Sécurité fumée & CO",
      de: "Rauch- & CO-Sicherheit", nl: "Rook- & CO-veiligheid", vi: "An toàn khói & CO",
      ru: "Дым и CO", da: "Røg & CO-sikkerhed", cs: "Bezpečnost kouř & CO",
      pt: "Segurança fumo & CO", es: "Seguridad humo & CO", tr: "Duman & CO güvenliği",
      sr: "Заштита од пожара и CO",
      "sr-Latn": "Zaštita od požara i CO",
    },
    descByLang: {
      it: "Rilevatori fumo e monossido di carbonio con priorità critica",
      en: "Smoke and carbon monoxide detectors, critical priority",
      fr: "Détecteurs de fumée et monoxyde de carbone, priorité critique",
      de: "Rauch- und Kohlenmonoxid-Melder, kritische Priorität",
      nl: "Rook- en koolmonoxide-detectoren, kritieke prioriteit",
      vi: "Máy phát hiện khói và CO, ưu tiên cao nhất",
      ru: "Датчики дыма и угарного газа, критический приоритет",
      da: "Røg- og kulilte-detektorer, kritisk prioritet",
      cs: "Detektory kouře a oxidu uhelnatého, kritická priorita",
      pt: "Detectores de fumo e CO, prioridade crítica",
      es: "Detectores de humo y CO, prioridad crítica",
      tr: "Duman ve CO dedektörleri, kritik öncelik",
      sr: "Детектори дима и угљен-моноксида са критичним приоритетом",
      "sr-Latn": "Detektori dima i ugljen-monoksida sa kritičnim prioritetom",
    },
    alerts: [
      { device_class: "smoke",           state: ["on", "detected"], theme: "fire",  priority: 1, use_ha_icon: true, message: "" },
      { device_class: "carbon_monoxide", state: ["on", "detected"], theme: "toxic", priority: 1, use_ha_icon: true, message: "" },
    ],
  },

  water_leak: {
    icon: "💧",
    nameByLang: {
      it: "Perdite acqua", en: "Water Leak", fr: "Fuite d'eau",
      de: "Wasserleck", nl: "Waterlek", vi: "Rò rỉ nước",
      ru: "Утечка воды", da: "Vandlækage", cs: "Únik vody",
      pt: "Vazamento de água", es: "Fuga de agua", tr: "Su sızıntısı",
      sr: "Цурење воде",
      "sr-Latn": "Curenje vode",
    },
    descByLang: {
      it: "Sensori di allagamento con priorità critica",
      en: "Moisture / leak sensors, critical priority",
      fr: "Capteurs d'humidité / fuite, priorité critique",
      de: "Feuchtigkeits-/Leck-Sensoren, kritische Priorität",
      nl: "Vocht-/leksensoren, kritieke prioriteit",
      vi: "Cảm biến độ ẩm / rò rỉ, ưu tiên cao nhất",
      ru: "Датчики влажности / утечки, критический приоритет",
      da: "Fugt-/lækage-sensorer, kritisk prioritet",
      cs: "Snímače vlhkosti / úniku, kritická priorita",
      pt: "Sensores de humidade / vazamento, prioridade crítica",
      es: "Sensores de humedad / fuga, prioridad crítica",
      tr: "Nem / sızıntı sensörleri, kritik öncelik",
      sr: "Сензори поплаве са критичним приоритетом",
      "sr-Latn": "Senzori poplave sa kritičnim prioritetom",
    },
    alerts: [{
      device_class: "moisture", state: ["on", "wet", "leak", "detected"], theme: "flood", priority: 1, use_ha_icon: true,
      message: "",
    }],
  },

  motion: {
    icon: "👁",
    nameByLang: {
      it: "Movimento", en: "Motion", fr: "Mouvement",
      de: "Bewegung", nl: "Beweging", vi: "Chuyển động",
      ru: "Движение", da: "Bevægelse", cs: "Pohyb",
      pt: "Movimento", es: "Movimiento", tr: "Hareket",
      sr: "Покрет",
      "sr-Latn": "Pokret",
    },
    descByLang: {
      it: "Avvisa quando viene rilevato movimento",
      en: "Alerts when motion is detected",
      fr: "Alerte quand un mouvement est détecté",
      de: "Warnung wenn Bewegung erkannt wird",
      nl: "Waarschuwing wanneer beweging wordt gedetecteerd",
      vi: "Cảnh báo khi phát hiện chuyển động",
      ru: "Оповещение когда обнаружено движение",
      da: "Advarsel når der registreres bevægelse",
      cs: "Upozornění, když je detekován pohyb",
      pt: "Alerta quando movimento é detectado",
      es: "Alerta cuando se detecta movimiento",
      tr: "Hareket algılandığında uyarır",
      sr: "Обавести када се детектује покрет",
      "sr-Latn": "Obavesti kada se detektuje pokret",
    },
    alerts: [{
      device_class: "motion", state: ["on", "detected"], theme: "motion", priority: 3, use_ha_icon: true,
      message: "",
    }],
  },

  updates: {
    icon: "🔄",
    nameByLang: {
      it: "Aggiornamenti software", en: "Software Updates", fr: "Mises à jour logicielles",
      de: "Software-Updates", nl: "Software-updates", vi: "Cập nhật phần mềm",
      ru: "Обновления ПО", da: "Software-opdateringer", cs: "Aktualizace softwaru",
      pt: "Atualizações de software", es: "Actualizaciones de software", tr: "Yazılım güncellemeleri",
      sr: "Ажурирања софтвера",
      "sr-Latn": "Ažuriranja softvera",
    },
    descByLang: {
      it: "Avvisa quando è disponibile un aggiornamento HA / integrazione",
      en: "Alerts when a HA / integration update is available",
      fr: "Alerte quand une mise à jour HA / intégration est disponible",
      de: "Warnung wenn ein HA-/Integrations-Update verfügbar ist",
      nl: "Waarschuwing wanneer een HA-/integratie-update beschikbaar is",
      vi: "Cảnh báo khi có bản cập nhật HA / tích hợp",
      ru: "Оповещение когда доступно обновление HA / интеграции",
      da: "Advarsel når der er en HA-/integrations-opdatering",
      cs: "Upozornění, když je dostupná aktualizace HA / integrace",
      pt: "Alerta quando há uma atualização HA / integração",
      es: "Alerta cuando hay una actualización HA / integración",
      tr: "HA / entegrasyon güncellemesi mevcut olduğunda uyarır",
      sr: "Обавести када је доступно ажурирање за HA / интеграцију",
      "sr-Latn": "Obavesti kada je dostupno ažuriranje za HA / integraciju",
    },
    alerts: [{
      entity_filter: "update.", state: "on", theme: "update", priority: 4, use_ha_icon: true,
      message: "",
    }],
  },

  // ─── Advanced bundles that showcase specific card features ───

  security_camera: {
    icon: "🎥",
    nameByLang: {
      it: "Sicurezza con camera", en: "Security Camera", fr: "Caméra de sécurité",
      de: "Sicherheitskamera", nl: "Beveiligingscamera", vi: "Camera an ninh",
      ru: "Камера безопасности", da: "Sikkerhedskamera", cs: "Bezpečnostní kamera",
      pt: "Câmera de segurança", es: "Cámara de seguridad", tr: "Güvenlik kamerası",
      sr: "Сигурносна камера",
      "sr-Latn": "Sigurnosna kamera",
    },
    descByLang: {
      it: "Movimento + camera overlay full-screen (scegli tu sensor + camera dopo)",
      en: "Motion + full-screen camera overlay (pick sensor + camera afterwards)",
      fr: "Mouvement + overlay caméra plein écran (choisir capteur + caméra ensuite)",
      de: "Bewegung + Vollbild-Kamera-Overlay (Sensor + Kamera danach wählen)",
      nl: "Beweging + full-screen camera overlay (kies sensor + camera daarna)",
      vi: "Chuyển động + overlay camera toàn màn hình (chọn cảm biến + camera sau)",
      ru: "Движение + полноэкранный оверлей камеры (выберите датчик + камеру после)",
      da: "Bevægelse + fuldskærms-kamera-overlay (vælg sensor + kamera bagefter)",
      cs: "Pohyb + celoobrazovkový overlay kamery (vyberte senzor + kameru poté)",
      pt: "Movimento + overlay câmera tela cheia (escolha sensor + câmera depois)",
      es: "Movimiento + overlay cámara pantalla completa (elige sensor + cámara después)",
      tr: "Hareket + tam ekran kamera overlay (sensör + kamerayı sonra seç)",
      sr: "Покрет + приказ камере преко целог екрана (касније бирате сензор и камеру)",
      "sr-Latn":
        "Pokret + prikaz kamere preko celog ekrana (kasnije birate senzor i kameru)",
    },
    // Set overlay_mode at card level; entity/camera left blank for user to pick
    cardConfig: { overlay_mode: true, overlay_duration: 15, overlay_scale: 1.5 },
    alerts: [{
      entity: "", state: ["on", "detected"], theme: "motion", priority: 2,
      camera_entity: "", camera_live: true, camera_in_card: true,
      snooze_default_duration: 0.5, sound: true, use_ha_icon: true,
      message: "",
    }],
  },

  doorbell: {
    icon: "🔔",
    nameByLang: {
      it: "Campanello", en: "Doorbell", fr: "Sonnette",
      de: "Türklingel", nl: "Deurbel", vi: "Chuông cửa",
      ru: "Дверной звонок", da: "Dørklokke", cs: "Zvonek",
      pt: "Campainha", es: "Timbre", tr: "Kapı zili",
      sr: "Звоно на вратима",
      "sr-Latn": "Zvono na vratima",
    },
    descByLang: {
      it: "Suono + push + TTS + camera (scegli tu campanello + camera dopo)",
      en: "Sound + push + TTS + camera (pick doorbell + camera afterwards)",
      fr: "Son + push + TTS + caméra (choisir sonnette + caméra ensuite)",
      de: "Ton + Push + TTS + Kamera (Klingel + Kamera danach wählen)",
      nl: "Geluid + push + TTS + camera (kies deurbel + camera daarna)",
      vi: "Âm thanh + push + TTS + camera (chọn chuông + camera sau)",
      ru: "Звук + push + TTS + камера (выберите звонок + камеру после)",
      da: "Lyd + push + TTS + kamera (vælg dørklokke + kamera bagefter)",
      cs: "Zvuk + push + TTS + kamera (vyberte zvonek + kameru poté)",
      pt: "Som + push + TTS + câmera (escolha campainha + câmera depois)",
      es: "Sonido + push + TTS + cámara (elige timbre + cámara después)",
      tr: "Ses + push + TTS + kamera (kapı zili + kamerayı sonra seç)",
      sr: "Звук + обавештење + TTS + камера (касније бирате звоно и камеру)",
      "sr-Latn":
        "Zvuk + obaveštenje + TTS + kamera (kasnije birate zvono i kameru)",
    },
    cardConfig: { overlay_mode: true, overlay_duration: 20 },
    alerts: [{
      entity: "", state: ["on", "pressed", "single"], theme: "notification", priority: 1,
      camera_entity: "", camera_in_card: true,
      sound: true, tts: true, push_notify: true,
      persistent: true, use_ha_icon: true,
      message: "",
    }],
  },

  presence: {
    icon: "🏠",
    nameByLang: {
      it: "Presenza persone", en: "People Presence", fr: "Présence personnes",
      de: "Personen-Anwesenheit", nl: "Aanwezigheid personen", vi: "Sự hiện diện của người",
      ru: "Присутствие людей", da: "Personers tilstedeværelse", cs: "Přítomnost osob",
      pt: "Presença de pessoas", es: "Presencia de personas", tr: "Kişi varlığı",
      sr: "Присуство особа",
      "sr-Latn": "Prisustvo osoba",
    },
    descByLang: {
      it: "Avvisa quando qualcuno arriva o esce di casa",
      en: "Alerts when someone arrives home or leaves",
      fr: "Alerte quand quelqu'un rentre ou sort",
      de: "Warnung wenn jemand nach Hause kommt oder geht",
      nl: "Waarschuwing wanneer iemand thuiskomt of vertrekt",
      vi: "Cảnh báo khi có người về hoặc rời khỏi nhà",
      ru: "Оповещение когда кто-то приходит или уходит",
      da: "Advarsel når nogen kommer hjem eller går",
      cs: "Upozornění, když někdo přichází nebo odchází",
      pt: "Alerta quando alguém chega ou sai de casa",
      es: "Alerta cuando alguien llega o sale de casa",
      tr: "Biri eve geldiğinde veya çıktığında uyarır",
      sr: "Обавести када неко дође кући или оде",
      "sr-Latn": "Obavesti kada neko dođe kući ili ode",
    },
    alerts: [{
      entity_filter: "person.",
      on_change: true, auto_dismiss_after: 20,
      theme: "presence", priority: 3, use_ha_icon: true,
      message: "",
    }],
  },

  climate_comfort: {
    icon: "🌡",
    nameByLang: {
      it: "Comfort climatico", en: "Climate Comfort", fr: "Confort climatique",
      de: "Klima-Komfort", nl: "Klimaatcomfort", vi: "Sự thoải mái khí hậu",
      ru: "Климатический комфорт", da: "Klima-komfort", cs: "Klimatický komfort",
      pt: "Conforto climático", es: "Confort climático", tr: "İklim konforu",
      sr: "Климатски комфор",
      "sr-Latn": "Klimatski komfor",
    },
    descByLang: {
      it: "Avvisa quando la temperatura interna esce dal range confortevole (18-26°C)",
      en: "Alerts when indoor temperature falls outside the comfort range (18-26°C)",
      fr: "Alerte quand la température intérieure sort de la plage 18-26°C",
      de: "Warnung wenn Innentemperatur außerhalb 18-26°C liegt",
      nl: "Waarschuwing wanneer binnentemperatuur buiten 18-26°C valt",
      vi: "Cảnh báo khi nhiệt độ trong nhà ngoài 18-26°C",
      ru: "Оповещение когда температура вне диапазона 18-26°C",
      da: "Advarsel når indendørs temperatur er uden for 18-26°C",
      cs: "Upozornění, když je vnitřní teplota mimo 18-26°C",
      pt: "Alerta quando a temperatura interior sai da faixa 18-26°C",
      es: "Alerta cuando la temperatura interior sale del rango 18-26°C",
      tr: "İç mekan sıcaklığı 18-26°C aralığı dışına çıktığında uyarır",
      sr: "Обавести када унутрашња температура изађе из пријатног опсега (18-26°C)",
      "sr-Latn":
        "Obavesti kada unutrašnja temperatura izađe iz prijatnog opsega (18-26°C)",
    },
    alerts: [
      {
        device_class: "temperature", operator: ">", state: "26",
        theme: "temperature", priority: 3, use_ha_icon: true,
        message: "",
      },
      {
        device_class: "temperature", operator: "<", state: "18",
        theme: "frost", priority: 3, use_ha_icon: true,
        message: "",
      },
    ],
  },

  device_offline: {
    icon: "📡",
    nameByLang: {
      it: "Dispositivi offline", en: "Devices Offline", fr: "Appareils hors ligne",
      de: "Geräte offline", nl: "Apparaten offline", vi: "Thiết bị offline",
      ru: "Устройства offline", da: "Enheder offline", cs: "Zařízení offline",
      pt: "Dispositivos offline", es: "Dispositivos offline", tr: "Cihazlar çevrimdışı",
      sr: "Уређаји ван мреже",
      "sr-Latn": "Uređaji van mreže",
    },
    descByLang: {
      it: "Rileva batterie e sensori diventati 'unavailable' o 'unknown'",
      en: "Detects battery / sensor entities that go 'unavailable' or 'unknown'",
      fr: "Détecte batteries / capteurs devenus 'indisponible' ou 'inconnu'",
      de: "Erkennt Batterien / Sensoren die 'unavailable' oder 'unknown' werden",
      nl: "Detecteert batterijen / sensoren die 'onbeschikbaar' of 'onbekend' worden",
      vi: "Phát hiện pin / cảm biến trở thành 'unavailable' hoặc 'unknown'",
      ru: "Обнаруживает батареи / сенсоры со статусом 'unavailable' или 'unknown'",
      da: "Registrerer batterier / sensorer der bliver 'unavailable' eller 'unknown'",
      cs: "Detekuje baterie / senzory ve stavu 'unavailable' nebo 'unknown'",
      pt: "Detecta baterias / sensores que ficam 'unavailable' ou 'unknown'",
      es: "Detecta baterías / sensores en 'unavailable' o 'unknown'",
      tr: "'unavailable' veya 'unknown' hale gelen pil / sensörleri algılar",
      sr: "Открива батерије и сензоре који су постали 'unavailable' или 'unknown'",
      "sr-Latn":
        "Otkriva baterije i senzore koji su postali 'unavailable' ili 'unknown'",
    },
    alerts: [{
      device_class: "battery", operator: "=", state: ["unavailable", "unknown"],
      theme: "satellite", priority: 4, use_ha_icon: true,
      message: "",
    }],
  },
};

// ---------------------------------------------------------------------------
// Default messages per theme per language
// ---------------------------------------------------------------------------
const DEFAULT_MSG = {
  it: {
    emergency:    "Emergenza attiva",
    fire:         "Allarme incendio",
    alarm:        "Allarme attivo",
    lightning:    "Interruzione elettrica",
    warning:      "Avviso importante",
    caution:      "Prestare attenzione",
    info:         "Informazione disponibile",
    notification: "Nuova notifica",
    aurora:       "Notifica di sistema",
    success:      "Stato normale",
    check:        "Verifica completata",
    confetti:     "Operazione riuscita",
    ticker:       "Aggiornamento in corso",
    neon:         "Avviso neon",
    glass:        "Avviso glass",
    matrix:       "Messaggio terminale",
    minimal:      "Avviso",
    nuclear:      "Allarme radiazione",
    flood:        "Allagamento rilevato",
    motion:       "Movimento rilevato",
    intruder:     "Intrusione in corso",
    toxic:        "Sostanza tossica",
    radar:        "Rilevamento in corso",
    temperature:  "Temperatura critica",
    battery:      "Batteria scarica",
    door:         "Porta aperta",
    window:       "Finestra aperta",
    hologram:     "Proiezione sistema",
    presence:     "Presenza rilevata",
    update:       "Aggiornamento in corso",
    heartbeat:    "Sistema operativo",
    shield:       "Sistema protetto",
    power:        "Alimentazione ripristinata",
    retro:        "Avviso retrò",
    cyberpunk:    "Accesso sistema",
    vapor:        "Notifica vaporwave",
    lava:         "Avviso lava",
    smoke:        "Fumo rilevato",
    wind:         "Vento forte",
    leak:         "Perdita d'acqua",
    cloud:        "Condizioni meteo",
    satellite:    "Segnale in arrivo",
    tips:         "Suggerimento disponibile",
    light:        "Luce accesa",
    music:        "Musica in riproduzione",
    sunrise:      "Tutto a posto",
    plant:        "Stato ottimale",
    lock:         "Sistema protetto",
    portal:       "Portale dimensionale aperto",
    void:         "Anomalia del vuoto rilevata",
    volt:         "Scarica elettrica in corso",
    nebula:       "Interferenza nebulare",
    prism:        "Segnale prismatico",
    arcade:       "Sistema online",
    diamond:      "Stato cristallino",
    quantum:      "Stato quantistico stabile",
    storm:        "Temporale in arrivo",
    frost:        "Nevicate previste",
  },
  en: {
    emergency:    "Emergency active",
    fire:         "Fire alarm",
    alarm:        "Alarm triggered",
    lightning:    "Power outage",
    warning:      "Important warning",
    caution:      "Caution required",
    info:         "Information available",
    notification: "New notification",
    aurora:       "System notification",
    success:      "Normal state",
    check:        "Check passed",
    confetti:     "Operation successful",
    ticker:       "Update in progress",
    neon:         "Neon alert",
    glass:        "Glass alert",
    matrix:       "Terminal message",
    minimal:      "Alert",
    nuclear:      "Radiation alert",
    flood:        "Flood detected",
    motion:       "Motion detected",
    intruder:     "Intrusion in progress",
    toxic:        "Toxic substance",
    radar:        "Detection in progress",
    temperature:  "Critical temperature",
    battery:      "Low battery",
    door:         "Door open",
    window:       "Window open",
    hologram:     "System projection",
    presence:     "Presence detected",
    update:       "Update in progress",
    heartbeat:    "System operational",
    shield:       "System protected",
    power:        "Power restored",
    retro:        "Retro alert",
    cyberpunk:    "System access",
    vapor:        "Vaporwave notification",
    lava:         "Lava alert",
    smoke:        "Smoke detected",
    wind:         "Strong wind",
    leak:         "Water leak",
    cloud:        "Weather conditions",
    satellite:    "Signal incoming",
    tips:         "Tip available",
    light:        "Light on",
    music:        "Music playing",
    sunrise:      "All good",
    plant:        "Optimal state",
    lock:         "System secured",
    portal:       "Dimensional portal open",
    void:         "Void anomaly detected",
    volt:         "Electric discharge",
    nebula:       "Nebular interference",
    prism:        "Prismatic signal",
    arcade:       "System online",
    diamond:      "Crystalline status",
    quantum:      "Quantum state stable",
    storm:        "Thunderstorm approaching",
    frost:        "Snowfall expected",
  },
  fr: {
    emergency:    "Urgence active",
    fire:         "Alarme incendie",
    alarm:        "Alarme déclenchée",
    lightning:    "Coupure électrique",
    warning:      "Avertissement important",
    caution:      "Attention requise",
    info:         "Information disponible",
    notification: "Nouvelle notification",
    aurora:       "Notification système",
    success:      "État normal",
    check:        "Vérification réussie",
    confetti:     "Opération réussie",
    ticker:       "Mise à jour en cours",
    neon:         "Alerte neon",
    glass:        "Alerte glass",
    matrix:       "Message terminal",
    minimal:      "Alerte",
    nuclear:      "Alerte radiation",
    flood:        "Inondation détectée",
    motion:       "Mouvement détecté",
    intruder:     "Intrusion en cours",
    toxic:        "Substance toxique",
    radar:        "Détection en cours",
    temperature:  "Température critique",
    battery:      "Batterie faible",
    door:         "Porte ouverte",
    window:       "Fenêtre ouverte",
    hologram:     "Projection système",
    presence:     "Présence détectée",
    update:       "Mise à jour en cours",
    heartbeat:    "Système opérationnel",
    shield:       "Système protégé",
    power:        "Alimentation rétablie",
    retro:        "Alerte rétro",
    cyberpunk:    "Accès système",
    vapor:        "Notification vaporwave",
    lava:         "Alerte lave",
    smoke:        "Fumée détectée",
    wind:         "Vent fort",
    leak:         "Fuite d'eau",
    cloud:        "Conditions météo",
    satellite:    "Signal entrant",
    tips:         "Conseil disponible",
    light:        "Lumière allumée",
    music:        "Musique en cours",
    sunrise:      "Tout va bien",
    plant:        "État optimal",
    lock:         "Système sécurisé",
    portal:       "Portail dimensionnel ouvert",
    void:         "Anomalie du vide détectée",
    volt:         "Décharge électrique",
    nebula:       "Interférence nébulaire",
    prism:        "Signal prismatique",
    arcade:       "Système en ligne",
    diamond:      "Statut cristallin",
    quantum:      "État quantique stable",
    storm:        "Orage imminent",
    frost:        "Chutes de neige prévues",
  },
  de: {
    emergency:    "Notfall aktiv",
    fire:         "Feueralarm",
    alarm:        "Alarm ausgelöst",
    lightning:    "Stromausfall",
    warning:      "Wichtige Warnung",
    caution:      "Vorsicht erforderlich",
    info:         "Information verfügbar",
    notification: "Neue Benachrichtigung",
    aurora:       "Systembenachrichtigung",
    success:      "Normaler Zustand",
    check:        "Prüfung bestanden",
    confetti:     "Vorgang erfolgreich",
    ticker:       "Aktualisierung läuft",
    neon:         "Neon-Warnung",
    glass:        "Glas-Warnung",
    matrix:       "Terminal-Nachricht",
    minimal:      "Warnung",
    nuclear:      "Strahlungsalarm",
    flood:        "Überschwemmung erkannt",
    motion:       "Bewegung erkannt",
    intruder:     "Einbruch in Gang",
    toxic:        "Giftstoff erkannt",
    radar:        "Erkennung läuft",
    temperature:  "Kritische Temperatur",
    battery:      "Batterie schwach",
    door:         "Tür offen",
    window:       "Fenster offen",
    hologram:     "Systemprojektion",
    presence:     "Anwesenheit erkannt",
    update:       "Aktualisierung läuft",
    heartbeat:    "System betriebsbereit",
    shield:       "System geschützt",
    power:        "Strom wiederhergestellt",
    retro:        "Retro-Warnung",
    cyberpunk:    "Systemzugriff",
    vapor:        "Vaporwave-Meldung",
    lava:         "Lava-Warnung",
    smoke:        "Rauch erkannt",
    wind:         "Starker Wind",
    leak:         "Wasserleck",
    cloud:        "Wetterbedingungen",
    satellite:    "Signal eingehend",
    tips:         "Tipp verfügbar",
    light:        "Licht eingeschaltet",
    music:        "Musik läuft",
    sunrise:      "Alles in Ordnung",
    plant:        "Optimaler Zustand",
    lock:         "System gesichert",
    portal:       "Dimensionsportal geöffnet",
    void:         "Void-Anomalie erkannt",
    volt:         "Elektrische Entladung",
    nebula:       "Nebelinterferenz",
    prism:        "Prismatisches Signal",
    arcade:       "System online",
    diamond:      "Kristallzustand",
    quantum:      "Quantenzustand stabil",
    storm:        "Gewitter im Anmarsch",
    frost:        "Schneefall erwartet",
  },
  nl: {
    emergency:    "Noodgeval actief",
    fire:         "Brandmelding",
    alarm:        "Alarm geactiveerd",
    lightning:    "Stroomstoring",
    warning:      "Belangrijke waarschuwing",
    caution:      "Voorzichtigheid vereist",
    info:         "Informatie beschikbaar",
    notification: "Nieuwe melding",
    aurora:       "Systeemmelding",
    success:      "Normale toestand",
    check:        "Controle geslaagd",
    confetti:     "Bewerking geslaagd",
    ticker:       "Update bezig",
    neon:         "Neon-melding",
    glass:        "Glas-melding",
    matrix:       "Terminalbericht",
    minimal:      "Melding",
    nuclear:      "Stralingsalarm",
    flood:        "Overstroming gedetecteerd",
    motion:       "Beweging gedetecteerd",
    intruder:     "Inbraak bezig",
    toxic:        "Giftige stof",
    radar:        "Detectie bezig",
    temperature:  "Kritieke temperatuur",
    battery:      "Batterij laag",
    door:         "Deur open",
    window:       "Raam open",
    hologram:     "Systeemprojectie",
    presence:     "Aanwezigheid gedetecteerd",
    update:       "Update bezig",
    heartbeat:    "Systeem operationeel",
    shield:       "Systeem beveiligd",
    power:        "Stroom hersteld",
    retro:        "Retro-melding",
    cyberpunk:    "Systeemtoegang",
    vapor:        "Vaporwave-melding",
    lava:         "Lava-melding",
    smoke:        "Rook gedetecteerd",
    wind:         "Harde wind",
    leak:         "Waterlek",
    cloud:        "Weersomstandigheden",
    satellite:    "Signaal inkomend",
    tips:         "Tip beschikbaar",
    light:        "Licht aan",
    music:        "Muziek speelt",
    sunrise:      "Alles in orde",
    plant:        "Optimale staat",
    lock:         "Systeem beveiligd",
    portal:       "Dimensionaal portaal open",
    void:         "Void-anomalie gedetecteerd",
    volt:         "Elektrische ontlading",
    nebula:       "Nevulaire interferentie",
    prism:        "Prismatisch signaal",
    arcade:       "Systeem online",
    diamond:      "Kristallijne status",
    quantum:      "Kwantumtoestand stabiel",
    storm:        "Onweer op komst",
    frost:        "Sneeuwval verwacht",
  },
  vi: {
    emergency:    "Khẩn cấp",
    fire:         "Báo cháy",
    alarm:        "Báo động",
    lightning:    "Mất điện",
    warning:      "Cảnh báo quan trọng",
    caution:      "Chú ý",
    info:         "Thông tin",
    notification: "Thông báo mới",
    aurora:       "Thông báo hệ thống",
    success:      "Trạng thái ổn định",
    check:        "Kiểm tra hoàn tất",
    confetti:     "Thành công!",
    ticker:       "Đang cập nhật",
    neon:         "Cảnh báo Neon",
    glass:        "Cảnh báo Glass",
    matrix:       "Dữ liệu hệ thống",
    minimal:      "Cảnh báo",
    nuclear:      "Cảnh báo phóng xạ",
    flood:        "Phát hiện ngập lụt",
    motion:       "Phát hiện chuyển động",
    intruder:     "Phát hiện xâm nhập",
    toxic:        "Chất độc hại",
    radar:        "Đang quét mục tiêu",
    temperature:  "Quá nhiệt",
    battery:      "Pin yếu",
    door:         "Cửa đang mở",
    window:       "Cửa sổ đang mở",
    hologram:     "Trình chiếu hệ thống",
    presence:     "Phát hiện hiện diện",
    update:       "Đang cập nhật",
    heartbeat:    "Hệ thống đang chạy",
    shield:       "Đã kích hoạt bảo vệ",
    power:        "Đã khôi phục nguồn",
    retro:        "Cảnh báo Retro",
    cyberpunk:    "Truy cập hệ thống",
    vapor:        "Thông báo Vaporwave",
    lava:         "Cảnh báo dung nham",
    smoke:        "Phát hiện khói",
    wind:         "Gió mạnh",
    leak:         "Rò rỉ nước",
    cloud:        "Điều kiện thời tiết",
    satellite:    "Tín hiệu đến",
    tips:         "Mẹo có sẵn",
    light:        "Đèn sáng",
    music:        "Đang phát nhạc",
    sunrise:      "Mọi thứ ổn",
    plant:        "Trạng thái tối ưu",
    lock:         "Hệ thống an toàn",
    portal:       "Cổng chiều mở",
    void:         "Phát hiện dị thường không gian",
    volt:         "Phóng điện",
    nebula:       "Nhiễu tinh vân",
    prism:        "Tín hiệu lăng kính",
    arcade:       "Hệ thống trực tuyến",
    diamond:      "Trạng thái tinh thể",
    quantum:      "Trạng thái lượng tử ổn định",
    storm:        "Bão đang đến gần",
    frost:        "Dự báo có tuyết",
  },
  ru: {
    emergency:    "Чрезвычайная ситуация",
    fire:         "Пожарная тревога",
    alarm:        "Тревога сработала",
    lightning:    "Отключение электричества",
    warning:      "Важное предупреждение",
    caution:      "Требуется осторожность",
    info:         "Информация доступна",
    notification: "Новое уведомление",
    aurora:       "Системное уведомление",
    success:      "Нормальное состояние",
    check:        "Проверка пройдена",
    confetti:     "Операция успешна",
    ticker:       "Обновление идёт",
    neon:         "Неоновое оповещение",
    glass:        "Стеклянное оповещение",
    matrix:       "Сообщение терминала",
    minimal:      "Оповещение",
    nuclear:      "Радиационная тревога",
    flood:        "Обнаружено затопление",
    motion:       "Обнаружено движение",
    intruder:     "Обнаружено вторжение",
    toxic:        "Токсичное вещество",
    radar:        "Идёт обнаружение",
    temperature:  "Критическая температура",
    battery:      "Низкий заряд батареи",
    door:         "Дверь открыта",
    window:       "Окно открыто",
    hologram:     "Системная проекция",
    presence:     "Обнаружено присутствие",
    update:       "Идёт обновление",
    heartbeat:    "Система работает",
    shield:       "Система защищена",
    power:        "Питание восстановлено",
    retro:        "Ретро оповещение",
    cyberpunk:    "Доступ к системе",
    vapor:        "Vaporwave уведомление",
    lava:         "Лавовое оповещение",
    smoke:        "Обнаружен дым",
    wind:         "Сильный ветер",
    leak:         "Утечка воды",
    cloud:        "Погодные условия",
    satellite:    "Входящий сигнал",
    tips:         "Совет доступен",
    light:        "Свет включён",
    music:        "Воспроизводится музыка",
    sunrise:      "Всё в порядке",
    plant:        "Оптимальное состояние",
    lock:         "Система в безопасности",
    portal:       "Портал открыт",
    void:         "Аномалия пустоты обнаружена",
    volt:         "Электрический разряд",
    nebula:       "Туманные помехи",
    prism:        "Призматический сигнал",
    arcade:       "Система в сети",
    diamond:      "Кристаллический статус",
    quantum:      "Квантовое состояние стабильно",
    storm:        "Гроза приближается",
    frost:        "Ожидается снегопад",
  },
  da: {
    emergency:    "Nødsituation aktiv",
    fire:         "Brandalarm",
    alarm:        "Alarm udløst",
    lightning:    "Strømafbrydelse",
    warning:      "Vigtig advarsel",
    caution:      "Forsigtighed påkrævet",
    info:         "Information tilgængelig",
    notification: "Ny notifikation",
    aurora:       "Systemnotifikation",
    success:      "Normal tilstand",
    check:        "Kontrol bestået",
    confetti:     "Handling gennemført",
    ticker:       "Opdatering i gang",
    neon:         "Neon-advarsel",
    glass:        "Glas-alarm",
    matrix:       "Terminalbesked",
    minimal:      "Advarsel",
    nuclear:      "Strålingsalarm",
    flood:        "Oversvømmelse registreret",
    motion:       "Bevægelse registreret",
    intruder:     "Indtrængen i gang",
    toxic:        "Giftigt stof",
    radar:        "Registrering i gang",
    temperature:  "Kritisk temperatur",
    battery:      "Lavt batteri",
    door:         "Dør åben",
    window:       "Vindue åbent",
    hologram:     "Systemprojektion",
    presence:     "Tilstedeværelse registreret",
    update:       "Opdatering i gang",
    heartbeat:    "System fungerer",
    shield:       "System beskyttet",
    power:        "Strøm gendannet",
    retro:        "Retro-advarsel",
    cyberpunk:    "Systemadgang",
    vapor:        "Vaporwave-notifikation",
    lava:         "Lava-alarm",
    smoke:        "Røg registreret",
    wind:         "Kraftig vind",
    leak:         "Vandlækage",
    cloud:        "Vejrforhold",
    satellite:    "Signal modtages",
    tips:         "Tip tilgængelig",
    light:        "Lys tændt",
    music:        "Musik afspilles",
    sunrise:      "Alt OK",
    plant:        "Optimal tilstand",
    lock:         "System sikret",
    portal:       "Dimensionsportal åbent",
    void:         "Void-anomali registreret",
    volt:         "Elektrisk udladning",
    nebula:       "Tågeinterferens",
    prism:        "Prismatisk signal",
    arcade:       "System online",
    diamond:      "Krystallinsk status",
    quantum:      "Kvantetilstand stabil",
    storm:        "Tordenvejr nærmer sig",
    frost:        "Snevejr forventet",
  },
  cs: {
    emergency:    "Poplach",
    fire:         "Požární poplach",
    alarm:        "Alarm",
    lightning:    "Výpadek elektřiny",
    warning:      "Důležité varování",
    caution:      "Varování",
    info:         "Informace",
    notification: "Nové upozornění",
    aurora:       "Systémové upozornění",
    success:      "Normální stav",
    check:        "OK",
    confetti:     "Operace úspěšná",
    ticker:       "Aktualizace",
    neon:         "Neon",
    glass:        "Sklo",
    matrix:       "Matrix",
    minimal:      "Varování",
    nuclear:      "Záření",
    flood:        "Zaplavení",
    motion:       "Detekován pohyb",
    intruder:     "Neoprávněný vstup",
    toxic:        "Toxický materiál",
    radar:        "Detekce",
    temperature:  "Teplota",
    battery:      "Nízké nabití baterie",
    door:         "Otevřené dveře",
    window:       "Otevřené okno",
    hologram:     "Hologram",
    presence:     "Detekce přítomnosti",
    update:       "Aktualizace",
    heartbeat:    "Systém funkční",
    shield:       "Systém chráněný",
    power:        "Elektřina obnovena",
    retro:        "Retro varování",
    cyberpunk:    "Přístup do systému",
    vapor:        "Vapor",
    lava:         "Láva",
    smoke:        "Detekován kouř",
    wind:         "Silný vítr",
    leak:         "Únik vody",
    cloud:        "Počasí",
    satellite:    "Příchozí zpráva",
    tips:         "Doporučení",
    light:        "Světlo zapnuto",
    music:        "Hudba se přehrává",
    sunrise:      "Vše OK",
    plant:        "Optimální stav",
    lock:         "Zabezpečeno",
    portal:       "Dimenzionální portál otevřen",
    void:         "Detekována anomálie prázdnoty",
    volt:         "Elektrický výboj",
    nebula:       "Mlhovinové rušení",
    prism:        "Prismatický signál",
    arcade:       "Systém online",
    diamond:      "Krystalický stav",
    quantum:      "Kvantový stav stabilní",
    storm:        "Bouřka se blíží",
    frost:        "Očekává se sněžení",
  },
  pt: {
    emergency:    "Emergência ativa",
    fire:         "Alarme de incêndio",
    alarm:        "Alarme disparado",
    lightning:    "Queda de energia",
    warning:      "Aviso importante",
    caution:      "Atenção necessária",
    info:         "Informação disponível",
    notification: "Nova notificação",
    aurora:       "Notificação do sistema",
    success:      "Estado normal",
    check:        "Verificação concluída",
    confetti:     "Operação bem-sucedida",
    ticker:       "Atualização em andamento",
    neon:         "Alerta neon",
    glass:        "Alerta glass",
    matrix:       "Mensagem do terminal",
    minimal:      "Alerta",
    nuclear:      "Alerta de radiação",
    flood:        "Inundação detectada",
    motion:       "Movimento detectado",
    intruder:     "Invasão em andamento",
    toxic:        "Substância tóxica",
    radar:        "Detecção em andamento",
    temperature:  "Temperatura crítica",
    battery:      "Bateria fraca",
    door:         "Porta aberta",
    window:       "Janela aberta",
    hologram:     "Projeção do sistema",
    presence:     "Presença detectada",
    update:       "Atualização em andamento",
    heartbeat:    "Sistema operacional",
    shield:       "Sistema protegido",
    power:        "Energia restaurada",
    retro:        "Alerta retrô",
    cyberpunk:    "Acesso ao sistema",
    vapor:        "Notificação vaporwave",
    lava:         "Alerta de lava",
    smoke:        "Fumaça detectada",
    wind:         "Vento forte",
    leak:         "Vazamento de água",
    cloud:        "Condições climáticas",
    satellite:    "Sinal chegando",
    tips:         "Dica disponível",
    light:        "Luz acesa",
    music:        "Música a tocar",
    sunrise:      "Tudo bem",
    plant:        "Estado ótimo",
    lock:         "Sistema seguro",
    portal:       "Portal dimensional aberto",
    void:         "Anomalia do vazio detectada",
    volt:         "Descarga elétrica",
    nebula:       "Interferência nebular",
    prism:        "Sinal prismático",
    arcade:       "Sistema online",
    diamond:      "Estado cristalino",
    quantum:      "Estado quântico estável",
    storm:        "Tempestade se aproximando",
    frost:        "Nevadas previstas",
  },
  es: {
    emergency:    "Emergencia activa",
    fire:         "Alarma de incendio",
    alarm:        "Alarma activada",
    lightning:    "Corte de luz",
    warning:      "Aviso importante",
    caution:      "Precaución necesaria",
    info:         "Información disponible",
    notification: "Nueva notificación",
    aurora:       "Notificación del sistema",
    success:      "Estado normal",
    check:        "Verificación completada",
    confetti:     "Operación exitosa",
    ticker:       "Actualización en curso",
    neon:         "Alerta neón",
    glass:        "Alerta glass",
    matrix:       "Mensaje terminal",
    minimal:      "Alerta",
    nuclear:      "Alerta de radiación",
    flood:        "Inundación detectada",
    motion:       "Movimiento detectado",
    intruder:     "Intrusión en curso",
    toxic:        "Sustancia tóxica",
    radar:        "Detección en curso",
    temperature:  "Temperatura crítica",
    battery:      "Batería baja",
    door:         "Puerta abierta",
    window:       "Ventana abierta",
    hologram:     "Proyección del sistema",
    presence:     "Presencia detectada",
    update:       "Actualización en curso",
    heartbeat:    "Sistema operativo",
    shield:       "Sistema protegido",
    power:        "Alimentación restaurada",
    retro:        "Alerta retro",
    cyberpunk:    "Acceso al sistema",
    vapor:        "Notificación vaporwave",
    lava:         "Alerta de lava",
    smoke:        "Humo detectado",
    wind:         "Viento fuerte",
    leak:         "Fuga de agua",
    cloud:        "Condiciones meteorológicas",
    satellite:    "Señal entrante",
    tips:         "Consejo disponible",
    light:        "Luz encendida",
    music:        "Música en reproducción",
    sunrise:      "Todo bien",
    plant:        "Estado óptimo",
    lock:         "Sistema seguro",
    portal:       "Portal dimensional abierto",
    void:         "Anomalía del vacío detectada",
    volt:         "Descarga eléctrica",
    nebula:       "Interferencia nebular",
    prism:        "Señal prismática",
    arcade:       "Sistema en línea",
    diamond:      "Estado cristalino",
    quantum:      "Estado cuántico estable",
    storm:        "Tormenta eléctrica en camino",
    frost:        "Nevadas previstas",
  },
  tr: {
    emergency:    "Acil durum aktif",
    fire:         "Yangın alarmı",
    alarm:        "Alarm tetiklendi",
    lightning:    "Elektrik kesintisi",
    warning:      "Önemli uyarı",
    caution:      "Dikkat gerekli",
    info:         "Bilgi mevcut",
    notification: "Yeni bildirim",
    aurora:       "Sistem bildirimi",
    success:      "Normal durum",
    check:        "Kontrol geçildi",
    confetti:     "İşlem başarılı",
    ticker:       "Güncelleme devam ediyor",
    neon:         "Neon uyarısı",
    glass:        "Cam uyarısı",
    matrix:       "Terminal mesajı",
    minimal:      "Uyarı",
    nuclear:      "Radyasyon alarmı",
    flood:        "Su baskını tespit edildi",
    motion:       "Hareket tespit edildi",
    intruder:     "İzinsiz giriş devam ediyor",
    toxic:        "Toksik madde",
    radar:        "Tespit devam ediyor",
    temperature:  "Kritik sıcaklık",
    battery:      "Pil seviyesi düşük",
    door:         "Kapı açık",
    window:       "Pencere açık",
    hologram:     "Sistem projeksiyonu",
    presence:     "Varlık tespit edildi",
    update:       "Güncelleme devam ediyor",
    heartbeat:    "Sistem çalışıyor",
    shield:       "Sistem korumalı",
    power:        "Güç yeniden sağlandı",
    retro:        "Retro uyarı",
    cyberpunk:    "Sistem erişimi",
    vapor:        "Vaporwave bildirimi",
    lava:         "Lav uyarısı",
    smoke:        "Duman tespit edildi",
    wind:         "Kuvvetli rüzgar",
    leak:         "Su kaçağı",
    cloud:        "Hava koşulları",
    satellite:    "Sinyal geliyor",
    tips:         "İpucu mevcut",
    light:        "Işık açık",
    music:        "Müzik çalıyor",
    sunrise:      "Her şey yolunda",
    plant:        "Optimum durum",
    lock:         "Sistem güvende",
    portal:       "Boyutsal portal açıldı",
    void:         "Boşluk anomalisi tespit edildi",
    volt:         "Elektrik boşalması",
    nebula:       "Nebula girişimi",
    prism:        "Prizmatik sinyal",
    arcade:       "Sistem çevrimiçi",
    diamond:      "Kristal durum",
    quantum:      "Kuantum durumu kararlı",
    storm:        "Fırtına yaklaşıyor",
    frost:        "Kar yağışı bekleniyor",
  },
  sr: {
    emergency: "Активна ванредна ситуација",
    fire: "Аларм за пожар",
    alarm: "Активан аларм",
    lightning: "Прекид напајања",
    warning: "Важно упозорење",
    caution: "Обратите пажњу",
    info: "Доступна информација",
    notification: "Ново обавештење",
    aurora: "Системско обавештење",
    success: "Нормално стање",
    check: "Провера завршена",
    confetti: "Операција успешна",
    ticker: "Ажурирање у току",
    neon: "Неонско упозорење",
    glass: "Стаклено упозорење",
    matrix: "Порука терминала",
    minimal: "Упозорење",
    nuclear: "Аларм за радијацију",
    flood: "Откривена поплава",
    motion: "Детектован покрет",
    intruder: "Провала у току",
    toxic: "Токсична супстанца",
    radar: "Откривање у току",
    temperature: "Критична температура",
    battery: "Празна батерија",
    door: "Отворена врата",
    window: "Отворен прозор",
    hologram: "Пројекција система",
    presence: "Детектовано присуство",
    update: "Ажурирање у току",
    heartbeat: "Систем је оперативан",
    shield: "Систем је заштићен",
    power: "Напајање враћено",
    retro: "Ретро упозорење",
    cyberpunk: "Приступ систему",
    vapor: "Vaporwave обавештење",
    lava: "Лава упозорење",
    smoke: "Детектован дим",
    wind: "Јак ветар",
    leak: "Цурење воде",
    cloud: "Временски услови",
    satellite: "Долазни сигнал",
    tips: "Доступан савет",
    light: "Светло укључено",
    music: "Музика се репродукује",
    sunrise: "Све је у реду",
    plant: "Оптимално стање",
    lock: "Систем је заштићен",
    portal: "Димензионални портал отворен",
    void: "Откривена аномалија празнине",
    volt: "Електрично пражњење у току",
    nebula: "Небуларна сметња",
    prism: "Призматични сигнал",
    arcade: "Систем на мрежи",
    diamond: "Кристално стање",
    quantum: "Стабилно квантно стање",
    storm: "Олуја у доласку",
    frost: "Очекују се снежне падавине",
  },
  "sr-Latn": {
    emergency: "Aktivna vanredna situacija",
    fire: "Alarm za požar",
    alarm: "Aktivan alarm",
    lightning: "Prekid napajanja",
    warning: "Važno upozorenje",
    caution: "Obratite pažnju",
    info: "Dostupna informacija",
    notification: "Novo obaveštenje",
    aurora: "Sistemsko obaveštenje",
    success: "Normalno stanje",
    check: "Provera završena",
    confetti: "Operacija uspešna",
    ticker: "Ažuriranje u toku",
    neon: "Neonsko upozorenje",
    glass: "Stakleno upozorenje",
    matrix: "Poruka terminala",
    minimal: "Upozorenje",
    nuclear: "Alarm za radijaciju",
    flood: "Otkrivena poplava",
    motion: "Detektovan pokret",
    intruder: "Provala u toku",
    toxic: "Toksična supstanca",
    radar: "Otkrivanje u toku",
    temperature: "Kritična temperatura",
    battery: "Prazna baterija",
    door: "Otvorena vrata",
    window: "Otvoren prozor",
    hologram: "Projekcija sistema",
    presence: "Detektovano prisustvo",
    update: "Ažuriranje u toku",
    heartbeat: "Sistem je operativan",
    shield: "Sistem je zaštićen",
    power: "Napajanje vraćeno",
    retro: "Retro upozorenje",
    cyberpunk: "Pristup sistemu",
    vapor: "Vaporwave obaveštenje",
    lava: "Lava upozorenje",
    smoke: "Detektovan dim",
    wind: "Jak vetar",
    leak: "Curenje vode",
    cloud: "Vremenski uslovi",
    satellite: "Dolazni signal",
    tips: "Dostupan savet",
    light: "Svetlo uključeno",
    music: "Muzika se reprodukuje",
    sunrise: "Sve je u redu",
    plant: "Optimalno stanje",
    lock: "Sistem je zaštićen",
    portal: "Dimenzionalni portal otvoren",
    void: "Otkrivena anomalija praznine",
    volt: "Električno pražnjenje u toku",
    nebula: "Nebularna smetnja",
    prism: "Prizmatični signal",
    arcade: "Sistem na mreži",
    diamond: "Kristalno stanje",
    quantum: "Stabilno kvantno stanje",
    storm: "Oluja u dolasku",
    frost: "Očekuju se snežne padavine",
  },
};

// ---------------------------------------------------------------------------
// Editor translations
// ---------------------------------------------------------------------------
// device_class may be a string or a list (#250); label_filter_exclude skips labelled entities (#249)
function _atcAsList(v) { return v == null || v === "" ? [] : (Array.isArray(v) ? v : [v]); }
function _atcLabelExcluded(hass, alert, id) {
  const ex = _atcAsList(alert.label_filter_exclude);
  if (!ex.length) return false;
  const labels = hass?.entities?.[id]?.labels || [];
  return ex.some(l => labels.includes(l));
}

const ET = {
  it: {
    tab_general: "Generale",
    tab_alerts: "Avvisi",
    tab_overlay: "Overlay",
    tab_allclear: "Tutto Ok",
    back: "Indietro",
    all_clear_disabled_help: "Abilita 'Tutto Ok' per configurare il messaggio di assenza avvisi.",
    tab_layout: "Layout",
    hub_desc_general: "Ciclo, snooze e cronologia",
    hub_desc_layout: "Tema, altezza card e aspetto visivo",
    hub_desc_overlay: "Banner globale su tutti i dashboard",
    hub_desc_alerts: "Gestisci le condizioni di avviso",
    hub_desc_allclear: "Messaggio quando non ci sono avvisi",
    hub_star_github: "Lascia una stella su GitHub",
    hub_report_issue: "Segnala un problema",
    hub_welcome: "Benvenuto! Configura la tua card selezionando una sezione qui sotto.",
    clear_display_mode_label: "Modalità di visualizzazione",
    clear_mode_message: "💬 Messaggio personalizzato",
    clear_mode_clock: "🕐 Orologio",
    clear_mode_weather: "🌤 Meteo",
    clear_mode_weather_clock: "🌤🕐 Meteo + Orologio",
    clear_mode_forecast: "📅 Previsioni settimana",
    clear_mode_weather_forecast: "🌤📅 Meteo + Previsioni (alternati)",
    weather_forecast_interval: "Intervallo alternanza (secondi)",
    weather_forecast_interval_help: "Secondi tra meteo corrente e previsioni settimanali. Default: 5",
    clear_weather_entity_label: "Entità meteo (weather.*)",
    clear_weather_sensors_title: "Sensori personalizzati (opzionale)",
    clear_weather_temperature_entity: "Temperatura (sensore locale)",
    clear_weather_humidity_entity: "Umidità (sensore locale)",
    clear_weather_temp_high_entity: "Temperatura massima di oggi (sensore)",
    clear_weather_temp_low_entity: "Temperatura minima di oggi (sensore)",
    clear_weather_aqi_entity: "Qualità dell'aria / PM2.5 (sensore)",
    clear_weather_extra_title: "Valori extra (qualsiasi entità)",
    clear_weather_extra_add: "Aggiungi valore",
    clear_weather_extra_entity: "Entità",
    clear_weather_extra_icon: "Icona (opzionale)",
    clear_weather_extra_name: "Etichetta (opzionale)",
    clear_clock_show_date: "Mostra data",
    clear_clock_12h: "Formato 12 ore (AM/PM)",
    clear_clock_show_seconds: "Mostra i secondi",
    clear_forecast_show_date: "Mostra la data nelle previsioni",
    clear_forecast_show_rain: "Mostra la pioggia nelle previsioni",
    clear_clock_size: "Dimensione orologio",
    clear_clock_size_help: "1 = normale, 1.5 = 50% più grande, 2 = doppio. Solo l'ora, non la data.",
    clear_clock_date_label: "Posizione data",
    clear_clock_style_label: "Stile orologio",
    clear_clock_colors_title: "Colori personalizzati (opzionale)",
    clear_clock_color: "Colore cifre orologio",
    clear_clock_date_color: "Colore data",
    clear_clock_background: "Colore sfondo",
    clear_weather_style_label: "Stile badge meteo",
    clear_disable_animation: "Disabilita animazioni meteo",
    clear_disable_animation_help: "Blocca sole, nuvole, stelle ed effetti atmosferici nel widget Tutto Ok.",
    style_default: "Default",
    style_aurora: "🌌 Aurora",
    style_gold: "✨ Gold",
    style_matrix: "🟢 Matrix",
    style_frosted: "🧊 Frosted",
    style_solid: "⬛ Solid",
    style_minimal: "◻ Minimal",
    style_stage:     "🎭 Stage",
    style_split:     "▌▐ Split",
    style_cinematic: "🎬 Cinematic",
    style_wallpanel: "📺 Wallpanel",
    date_position_above: "⬆ Sopra l'ora",
    date_position_below: "⬇ Sotto l'ora",
    cycle_interval: "Intervallo ciclo (secondi)",
    cycle_interval_help: "Secondi tra un avviso e l'altro quando ce ne sono più di uno attivi",
    show_widget_in_cycle: "Mostra meteo/ora nel ciclo",
    section_all_clear: "Card 'tutto ok'",
    section_layout: "Layout & Aspetto",
    section_cycling: "Ciclo & Animazione",
    section_snooze: "Snooze 💤",
    section_history: "Cronologia",
    section_automation: "Automazione",
    active_state_entity: "Entità stato attivo",
    active_state_entity_help: "Scrive on/off su un input_boolean quando questo avviso si attiva o si azzera",
    active_state_entity_warning: "⚠️ Funziona solo se la dashboard è sempre aperta nel browser (es. tablet fisso). Se la scheda viene chiusa, il booleano non viene aggiornato.",
    show_when_clear: "Mostra quando non ci sono avvisi",
    large_buttons: "Pulsanti grandi sempre visibili (💤 e 📋)",
    ha_theme: "Adatta al tema HA (compatibile con Mushroom e tutti i temi globali)",
    swipe_to_snooze: "Scorri a sinistra per silenziare 💤 (ideale per mobile)",
    vertical: "Layout verticale (icona sopra, testo sotto, centrato)",
    text_align_center: "Testo centrato (utile per layout Panel molto larghi)",
    card_height: "Altezza fissa card (px)",
    card_height_help: "Fissa l'altezza per evitare spostamenti del layout quando cambiano gli avvisi. Lascia vuoto per altezza automatica.",
    card_height_fill: "Riempi l'altezza fissa",
    card_height_fill_help: "Allarga il blocco dell'avviso a tutta l'altezza, così gli avvisi corti hanno la stessa dimensione di quelli lunghi.",
    font_scale: "Scala font (per display HD/4K)",
    font_scale_help: "Ingrandisce testo + icone + padding proporzionalmente. 1 = normale, 1.5 = 50% più grande, 2 = doppio. Usa per wall panel o TV grandi. Potresti dover aumentare grid_options.rows.",
    card_border: "Mostra bordo e nome card",
    card_border_help: "Aggiunge il bordo standard di Home Assistant attorno alla card. Quando non ci sono avvisi attivi, mostra un segnaposto con il nome della card invece di nasconderla completamente.",
    card_background: "Sfondo personalizzato / trasparenza",
    card_background_help: "Attiva per usare la variabile tema HA (--ha-card-background). Inserisci un valore CSS personalizzato per usare un colore fisso, es. rgba(0,0,0,0.5).",
    show_snooze_bar: "Mostra barra di riattivazione snooze 💤",
    show_dismiss_bar: "Mostra barra di ripristino ignorati 🔕",
    show_snooze_button: "Mostra pulsante snooze 💤",
    show_history_button: "Mostra pulsante cronologia 📋",
    show_counter: "Mostra contatore avvisi (1/3)",
    secondary_value_align: "Posizione valore secondario",
    secondary_value_align_below: "Sotto il titolo (predefinito)",
    secondary_value_align_right: "A destra del titolo",
    snooze_default_duration: "Comportamento snooze 💤",
    snooze_default_duration_help: "Menu durata: tap su 💤 apre il menu per scegliere quanto silenziare. Durata fissa: tap su 💤 silenzia subito senza menu.",
    snooze_option_menu: "Mostra menu durata (come prima)",
    snooze_duration: "Durata snooze per questo avviso 💤",
    snooze_duration_help: "Sovrascrive l'impostazione globale. Vuoto = usa il globale.",
    snooze_duration_menu: "Menu durata",
    snooze_duration_global: "Usa impostazione globale",
    sound_enabled: "Notifica sonora alla comparsa di un avviso",
    sound_enabled_help: "Suona un tono generato automaticamente quando un avviso diventa attivo. Il suono varia per categoria (Critico = doppio beep acuto, Allerta = beep medio, Info = beep morbido, OK = chime). Richiede che il browser consenta la riproduzione automatica.",
    sound_url: "URL audio personalizzato (globale)",
    sound_url_help: "URL di un file .mp3 o .wav da usare al posto del suono predefinito. Lascia vuoto per il suono generato.",
    alert_sound: "Suono abilitato per questo avviso",
    alert_sound_url: "URL audio personalizzato per questo avviso",
    alert_sound_url_help: "Sovrascrive l'URL globale. Lascia vuoto per usare quello globale.",
    tab_tts: "Sintesi vocale",
    hub_desc_tts: "Leggi gli avvisi ad alta voce",
    tts_how_works: "Come funziona",
    tts_how_standard: "Standard (Google Home, Sonos, Piper…): scegli il media player e il motore TTS. Il motore viene auto-rilevato se non impostato.",
    tts_how_alexa: "Alexa / notify / mobile: scegli il servizio notify corrispondente. Il card chiama direttamente notify.NOME senza bisogno di un motore TTS.",
    tts_how_peralert: "Ogni avviso può abilitare TTS con il toggle 🗣️ nel pannello di configurazione dell'avviso, e sovrascrivere speaker, motore o servizio notify.",
    tts_master_toggle: "Abilita sintesi vocale (TTS)",
    tts_master_toggle_help: "Interruttore master. Se disattivato, nessun avviso legge il messaggio ad alta voce, anche se il TTS è abilitato sul singolo avviso.",
    section_tts: "🗣️ Sintesi vocale (TTS)",
    tts_entity_global: "Speaker predefinito (media player)",
    tts_entity_global_help: "Media player usato di default per tutti gli avvisi TTS. Può essere sovrascritto per singolo avviso.",
    tts_engine_global: "Motore TTS (opzionale)",
    tts_engine_global_help: "Entità TTS da usare (es. tts.piper, tts.home_assistant_cloud). Se non impostato, viene rilevato automaticamente.",
    tts_notify_service: "Servizio notify alternativo (Alexa / mobile)",
    tts_notify_service_help: "Nome del servizio notify da usare al posto di tts.speak (es. alexa_media_echo_cucina). Quando impostato, i campi speaker e motore TTS vengono ignorati.",
    tts_notify_type: "Tipo notifica Alexa",
    tts_notify_type_tts: "tts (singolo dispositivo)",
    tts_notify_type_announce: "announce (gruppo / multiroom)",
    alert_tts: "Annuncio vocale TTS",
    alert_tts_help: "Quando l'avviso si attiva, il testo viene letto ad alta voce tramite il media player o il servizio notify configurato.",
    alert_tts_entity: "Speaker TTS (sovrascrive il globale)",
    alert_tts_engine: "Motore TTS (sovrascrive il globale)",
    alert_tts_notify_service: "Servizio notify (sovrascrive il globale)",
    alert_tts_notify_type: "Tipo notifica (sovrascrive il globale)",
    alert_tts_message: "Testo TTS personalizzato",
    alert_tts_message_help: "Testo alternativo da leggere. Se vuoto, usa il messaggio dell'avviso.",
    section_push_notify: "📱 Notifiche push",
    push_notify_master_toggle: "Abilita notifiche push mobile",
    push_notify_master_toggle_help: "Interruttore master. Se disattivato, nessun avviso invia una notifica push, anche se abilitato sul singolo avviso.",
    client_side_warning: "⚠️ Funziona solo se una dashboard HA è aperta nel browser (desktop, tablet fisso o app Companion in primo piano). Per alert critici 24/7 usa un'automazione HA server-side.",
    alert_push_notify: "Invia notifica push mobile",
    alert_push_notify_help: "Quando l'avviso si attiva, invia una notifica push tramite il servizio notify selezionato.",
    alert_push_notify_title: "Titolo notifica (Jinja2)",
    alert_push_notify_title_help: "Titolo inviato nella notifica push. Se vuoto, usa l'etichetta badge dell'avviso.",
    alert_push_notify_message: "Messaggio notifica (Jinja2)",
    alert_push_notify_message_help: "Messaggio inviato nella notifica push. Se vuoto, usa il messaggio dell'avviso.",
    alert_push_notify_data: "Payload data (YAML)",
    alert_push_notify_data_help: "Payload aggiuntivo passato al servizio notify sotto la chiave data — abilita azioni, suoni personalizzati, alert critici (bypass DND), tag, gruppi. Le stringhe supportano i placeholder {state}/{{ ... }}.",
    alert_push_notify_service: "Servizio notify",
    alert_camera_entity: "Camera nell'overlay",
    alert_camera_entity_help: "Quando l'avviso scatta, mostra questa camera nel banner overlay. Visibile solo nell'overlay, non nella card.",
    alert_camera_live: "📹 Live stream (al posto dello snapshot)",
    alert_camera_live_help: "Mostra il live stream della camera invece di un fotogramma statico. Richiede una camera con supporto streaming.",
    alert_camera_in_card: "Mostra come sfondo nell'avviso",
    alert_camera_in_card_help: "La camera appare come sfondo sfocato direttamente nello slide dell'avviso, visibile ad ogni rotazione — non solo nell'overlay.",
    test_mode: "Modalità test",
    test_mode_desc: "Mostra tutti gli avvisi come attivi, ignorando le condizioni. L'animazione di scorrimento è sospesa — apri un avviso nell'editor per vederlo subito sulla card.",
    test_mode_warning: "Ricordati di disattivare la modalità test prima di salvare!",
    history_max_events: "Cronologia — eventi massimi da conservare",
    history_max_events_help: "Registra automaticamente ogni avviso che si attiva. Tap su 📋 nella card per vedere la cronologia con data/ora. I dati sono salvati nel browser.",
    history: "Cronologia",
    history_clear: "Svuota",
    history_empty: "Nessun evento registrato",
    clear_message: "Messaggio quando nessun avviso attivo",
    clear_badge_label: "Etichetta badge (es. 'Tutto ok', lascia vuoto per default)",
    clear_icon_label: "Icona 'tutto ok' (emoji o mdi:)",
    clear_icon_color_label: "Colore icona 'tutto ok'",
    clear_icon_size_label: "Dimensione icona 'tutto ok'",
    clear_theme: "Tema per stato 'tutto ok'",
    alerts_list: "Lista avvisi configurati",
    add_alert: "Aggiungi avviso",
    add_from_template: "+ Aggiungi da template...",
    alert_entity: "Entità",
    alert_operator: "Condizione",
    alert_state: "Valore",
    alert_state_help: "es. 'on', '80' (numerico con > < >= <=). Supporta template: {{ states('input_number.x') }}",
    current_state: "Stato attuale",
    alert_message: "Messaggio da visualizzare",
    alert_name: "Nome / Etichetta",
    alert_name_placeholder: "es. Sensori movimento piano",
    alert_name_help: "Etichetta opzionale mostrata come prefisso al messaggio (es. 'Sensori movimento: corridoio attivo'). Utile con entity_filter per distinguere gruppi di alert.",
    alert_message_help: "Usa {state} valore live, {name} nome, {entity} ID entità, {device} nome dispositivo. Supporta anche template HA completi: {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Priorità",
    alert_theme: "Tema",
    alert_icon: "Icona",
    alert_icon_help: "Lascia vuoto per usare l'emoji del tema. Inserisci un'emoji personalizzata. Attiva 'Usa icona HA' per mostrare automaticamente l'icona MDI dell'entità (o sceglierne una con il selettore).",
    auto_icon_preview: "Icona automatica dall'entità",
    use_ha_icon: "Usa icona Home Assistant (mdi:)",
    use_entity_picture: "Usa immagine entità come icona",
    icon_image: "Immagine personalizzata (percorso o URL)",
    icon_image_help: "Percorso /local/ o URL completo. Es: /local/icone/casa.png",
    icon_color: "Colore icona",
    icon_color_help: "Colore CSS: es. #ff0000, red, var(--error-color). Lascia vuoto per il colore del tema.",
    accent_color: "Colore bordo personalizzato",
    accent_color_help: "Sovrascrive il colore del bordo e del badge del tema. Colore CSS: es. #ff0000, red. Lascia vuoto per il colore del tema.",
    icon_size: "Dimensione icona",
    icon_size_help: "Valore CSS: es. 1.2em, 24px. Lascia vuoto per il default del tema (1.6em).",
    on_change: "Attiva ad OGNI cambio di stato",
    on_change_help: "L'alert appare ogni volta che lo stato cambia (qualunque valore). Le condizioni aggiuntive AND/OR vengono comunque valutate. Usa questa opzione per eventi: contatori, timestamp, sensori senza stati fissi.",
    trigger_delay: "⏳ Ritardo attivazione (secondi)",
    trigger_delay_help: "L'alert compare solo se la condizione rimane vera per almeno N secondi (come il campo 'for:' nelle automazioni HA). Lascia vuoto per attivare immediatamente.",
    auto_dismiss_section: "Visibilità automatica",
    auto_dismiss_after: "Nascondi automaticamente dopo (secondi)",
    auto_dismiss_after_help: "L'alert scompare automaticamente dopo N secondi. Lascia vuoto per tenerlo sempre visibile.",
    show_badge: "Mostra badge",
    badge_label: "Testo badge personalizzato",
    badge_label_help: "Lascia vuoto per usare il testo di default del tema",
    delete: "Elimina",
    duplicate_alert: "Duplica avviso",
    disable_alert: "Disattiva avviso",
    enable_alert: "Attiva avviso",
    alert_disabled: "OFF",
    priority_1: "1 — Critico (rosso)",
    priority_2: "2 — Attenzione (arancione)",
    priority_3: "3 — Info (blu)",
    priority_4: "4 — Bassa priorità (grigio)",
    no_alerts: "Nessun avviso configurato. Clicca 'Aggiungi avviso' per iniziare.",
    alert_num: "Avviso",
    collapse: "Chiudi",
    expand: "Modifica",
    move_up: "Su",
    move_down: "Giù",
    version: "Versione",
    op_eq: "= uguale a",
    op_ne: "≠ diverso da",
    op_gt: "> maggiore di",
    op_lt: "< minore di",
    op_gte: "≥ magg. o uguale",
    op_lte: "≤ min. o uguale",
    op_contains: "⊃ contiene",
    op_not_contains: "⊅ non contiene",
    op_older:        "⏳ più vecchio di (sec)",
    op_newer:        "🆕 più nuovo di (sec)",
    cycle_animation: "Animazione transizione",
    anim_none:    "🚫 Nessuna — cambio istantaneo",
    anim_fold:    "🃏 Fold — piega 3D",
    anim_slide:   "➡️ Slide — scorrimento",
    anim_fade:    "🌫️ Fade — dissolvenza",
    anim_flip:    "🔄 Flip — capovolgimento",
    anim_zoom:    "🔍 Zoom — ingrandimento",
    anim_glitch:  "⚡ Glitch — effetto digitale",
    anim_bounce:  "🏀 Bounce — rimbalzo elastico",
    anim_swing:   "🎪 Swing — pendolo",
    anim_blur:    "💨 Blur — sfocatura",
    anim_split:   "✂️ Split — divisione verticale",
    anim_roll:    "🎲 Roll — rotolamento",
    anim_curtain: "🎭 Curtain — sipario",
    mode_entity: "🏷️ Singola entità",
    mode_filter: "🔎 Filtro multi-entità",
    mode_entity_help: "Monitora una singola entità specifica.",
    mode_filter_help: "Genera un avviso separato per ogni entità che corrisponde ai filtri impostati.",
    filter_section: "Filtri entità",
    entity_filter: "Filtro entità (testo)",
    entity_filter_help: "Cerca tutte le entità il cui ID o nome contiene questo testo. Supporta wildcard * (es. sensor.battery_*_level). Clicca sul conteggio per vedere la lista e usare 'Inverti selezione'. Usa {name}, {entity}, {state}, {device} nel messaggio.",
    entity_filter_count: "entità corrispondono",
    entity_filter_excluded: "escluse",
    entity_filter_zero: "Nessuna entità corrisponde",
    entity_filter_exclude_tip: "Clicca su un'entità per escluderla — clicca di nuovo per includerla",
    entity_filter_invert: "Inverti selezione",
    entity_filter_exclude_label: "Escludi queste entità",
    device_class: "Classe dispositivo (opzionale)",
    device_class_help: "es. smoke, battery, motion — crea un alert per ogni entità con questa device_class. Alternativo al filtro testo.",
    label_filter: "Filtro etichetta HA (opzionale)",
    label_filter_help: "Mostra alert solo per entità che hanno questa etichetta HA. Combinabile con filtro testo, device_class e area (logica AND).",
    label_filter_exclude: "Escludi etichette HA (opzionale)",
    label_filter_exclude_help: "Salta le entità che hanno una di queste etichette, anche se corrispondono agli altri filtri.",
    compact: "Layout compatto",
    compact_help: "Badge in alto accanto all'icona e messaggio su una riga intera: utile in colonne strette.",
    snooze_menu_dismiss: "Aggiungi «Rimuovi» al menu 💤",
    snooze_menu_dismiss_help: "Mostra una voce Rimuovi in fondo al menu snooze: nasconde l'avviso finché l'entità non cambia.",
    area_filter: "Filtro area HA (opzionale)",
    area_filter_help: "Mostra alert solo per entità nell'area selezionata. Controlla prima l'area dell'entità, poi quella del dispositivo.",
    alert_attribute: "Attributo (opzionale)",
    alert_attribute_help: "es. battery_level — lascia vuoto per usare lo stato entità. Supporta percorsi annidati: es. activity.0.forecast",
    secondary_entity: "Entità valore secondario (opzionale)",
    secondary_entity_help: "Mostra il valore live di questa entità come riga aggiuntiva sotto il messaggio. Es. un sensore con lista di zone aperte.",
    secondary_text: "Testo secondario statico (opzionale)",
    secondary_text_help: "Testo fisso mostrato sotto il messaggio. Supporta {state}, {name}, {entity}. Non richiede un'entità sensore.",
    show_filter_name: "Mostra nome entità (da entity_filter)",
    show_filter_state: "Mostra stato",
    battery_trim_name: "Rimuovi suffisso «Battery» dal nome",
    secondary_attribute: "Attributo valore secondario",
    show_secondary_name: "Mostra nome entità affianco al valore",
    conditions_section: "Condizioni aggiuntive",
    conditions_logic: "Logica",
    logic_and: "AND — tutte vere",
    logic_or: "OR — almeno una vera",
    add_condition: "Aggiungi condizione",
    condition_entity: "Entità condizione",
    condition_attribute: "Attributo condizione",
    tap_action_section: "Tap — azione al tocco",
    double_tap_action_section: "Doppio tap — azione al doppio tocco",
    hold_action_section: "Hold — azione lunga (500ms)",
    clear_tap_action_section: "Tap sulla card 'tutto ok' — azione al tocco",
    clear_double_tap_action_section: "Doppio tap sulla card 'tutto ok'",
    clear_hold_action_section: "Hold sulla card 'tutto ok' — azione lunga (500ms)",
    snooze_action_section: "Azione snooze 💤 — eseguita al tap sul tasto snooze",
    card_override_section: "Card personalizzata 🃏",
    card_override_help: "Sostituisce il tema con qualsiasi card HA nativa (tile, entity, button…). Usa 'this.entity_id' come placeholder per l'entità dell'alert. Lascia vuoto per usare il tema normale.",
    persistent: "Allarme persistente 🔒",
    persistent_help: "Rimane visibile anche quando il sensore torna alla normalità. Premi ✕ per rimuoverlo.",
    group_section: "Raggruppa alert 🗂️",
    group: "Abilita raggruppamento",
    group_min: "Minimo per raggruppare",
    group_min_help: "Numero minimo di entità attive prima di mostrare il riepilogo di gruppo (default: 3).",
    group_message: "Messaggio di gruppo",
    group_message_help: "Usa {count} per il numero di alert attivi e {names} per la lista dei nomi. Es. '{count} sensori attivi'. Supporta anche {{ states('sensor.x') }}.",
    group_secondary_text: "Testo secondario di gruppo",
    group_secondary_text_help: "Riga secondaria sotto il messaggio di gruppo. Usa {count} e {names}. Se non impostato mostra l'elenco dei nomi.",
    group_expanded_message: "Messaggio singolo (espanso)",
    group_expanded_message_help: "Messaggio per ogni entità quando il gruppo è espanso. Usa {state}, {name}, {entity}, {device}, {area}. Supporta anche {{ states('sensor.x') }}.",
    group_tap_action_section: "Tap sul gruppo — azione al tocco",
    group_hold_action_section: "Hold sul gruppo — azione pressione lunga",
    timer_theme_category: "Timer",
    message_placeholder_hint: "Segnaposto: {name} nome entità, {state} stato, {entity} ID entità, {device} nome dispositivo, {area} area",
    timer_placeholder_hint: "Usa {timer} nel messaggio per mostrare il countdown (es. 'Disabilitato per {timer}')",
    action_type: "Tipo azione",
    action_none: "Nessuna",
    action_call_service: "Chiama servizio",
    action_navigate: "Naviga a pagina",
    action_more_info: "Apri info entità",
    action_url: "Apri URL",
    action_service: "Servizio HA",
    action_target: "Entità target",
    action_service_data: "Dati extra (JSON opzionale)",
    action_navigate_path: "Percorso (es. /lovelace/home)",
    action_url_path: "URL da aprire",
    action_assist: "Assistente vocale",
    action_dismiss: "Chiudi definitivamente",
    action_undismiss: "Ripristina ignorati",
    action_dismiss_group: "Chiudi tutto il gruppo",
    action_pipeline_id: "Pipeline (vuoto = predefinita)",
    action_pipeline_id_help: "ID del pipeline vocale da usare. Lascia vuoto per usare quello predefinito.",
    action_start_listening: "Avvia ascolto",
    action_confirmation: "Chiedi conferma prima di eseguire",
    action_confirmation_help: "Mostra un dialogo \"Sei sicuro?\" prima di eseguire l'azione. Utile per operazioni distruttive come disarmare l'allarme o sbloccare porte.",
    action_confirmation_text: "Messaggio del dialogo (opzionale)",
    action_confirmation_placeholder: "Sei sicuro di voler eseguire questa azione?",
    delete_item: "Elimina",
    section_overlay: "Overlay Notifica 🔔",
    overlay_mode: "Mostra banner overlay quando scatta un avviso",
    overlay_mode_help: "Mostra un banner fisso in cima allo schermo quando un nuovo avviso si attiva — visibile da qualsiasi vista del dashboard.",
    overlay_position: "Posizione",
    overlay_pos_top: "In alto",
    overlay_pos_bottom: "In basso",
    overlay_pos_center: "Al centro",
    overlay_duration: "Durata (secondi, 0 = solo chiusura manuale)",
    overlay_duration_help: "Secondi prima che il banner scompaia automaticamente. 0 = rimane fino alla chiusura manuale.",
    overlay_scale: "Dimensione banner",
    overlay_scale_help: "Scala testo e icona per una migliore visibilità a distanza.",
    overlay_how_works: "Il banner appare solo quando la card non è visibile a schermo — su un'altra vista o fuori dalla finestra. Nessun banner ridondante quando l'avviso è già visibile.",
    overlay_min_priority: "Priorità minima per l'overlay",
    overlay_min_priority_help: "Mostra il banner overlay solo per avvisi con priorità ≤ a questo valore (1=Critico, 2=Attenzione, 3=Info, 4=Bassa). Lascia vuoto per mostrare tutti gli avvisi.",
    overlay_dismissible: "Permetti chiusura manuale",
    overlay_dismissible_help: "Se disattivato, il banner non si chiude mai da solo né col pulsante — rimane finché la condizione è attiva. Utile su dashboard pubbliche o utenti casuali.",
    overlay_rotation: "Ruota tra avvisi multipli",
    overlay_rotation_help: "Quando sono attivi più avvisi contemporaneamente, il banner alterna tra di essi con contatore 1/N — come fa la card.",
    overlay_rotation_interval: "Intervallo rotazione (secondi)",
    overlay_rotation_interval_help: "Secondi di visualizzazione di ogni avviso prima di passare al successivo.",
    overlay_layout: "Layout",
    overlay_layout_banner: "Banner (classico)",
    overlay_layout_toast: "Toast (notifica compatta)",
    overlay_layout_help: "Il Toast è una notifica scura e compatta con un contorno colorato, come quelle di telefono o computer. Rende al meglio in un angolo.",
    overlay_pos_top_left: "In alto a sinistra",
    overlay_pos_top_right: "In alto a destra",
    overlay_pos_bottom_left: "In basso a sinistra",
    overlay_pos_bottom_right: "In basso a destra",
    overlay_appearance: "Aspetto",
    overlay_width: "Larghezza",
    overlay_height: "Altezza minima",
    overlay_margin: "Distanza dal bordo dello schermo",
    overlay_padding: "Spaziatura interna",
    overlay_border_radius: "Raggio degli angoli",
    overlay_size_help: "Facoltativo. Un numero viene letto come pixel (410), oppure usa una misura CSS come 26rem o 90%. Lascia vuoto per il valore predefinito.",
    overlay_opacity: "Opacità dello sfondo (%)",
    overlay_opacity_help: "100 = pieno. Valori più bassi lasciano intravedere la dashboard.",
    overlay_ha_theme: "Usa i colori del tema di Home Assistant",
    overlay_ha_theme_help: "Il banner usa i colori di sfondo delle card e del testo del tuo tema al posto dello sfondo colorato.",
    overlay_stack: "Impila più notifiche",
    overlay_stack_help: "Mostra una notifica per ogni avviso attivo, una sotto l'altra, invece di una alla volta. Non disponibile insieme alla rotazione.",
    overlay_stack_max: "Numero massimo di notifiche a schermo",
    overlay_tap_action: "Il tocco esegue l'azione al tocco dell'avviso",
    overlay_tap_action_help: "Toccando il banner si esegue l'azione al tocco dell'avviso (navigazione, URL, info entità o chiamata a un servizio) e il banner si chiude.",
    overlay_alert_section: "Contenuto del banner overlay",
    overlay_source_name: "Nome della sorgente",
    overlay_source_name_help: "Mostrato al posto del badge, es. il nome dell'app o dell'integrazione. Sono supportati i template.",
    overlay_source_icon: "Icona della sorgente",
    overlay_source_icon_help: "Un'icona mdi: o un'emoji mostrata accanto al nome della sorgente.",
    overlay_source_logo: "Logo della sorgente (URL immagine)",
    overlay_source_logo_help: "Piccola immagine mostrata accanto al nome della sorgente, es. /local/logo.png. Usata al posto dell'icona della sorgente.",
    overlay_thumbnail: "Miniatura (URL immagine o template)",
    overlay_thumbnail_help: "Immagine mostrata a sinistra del banner al posto dell'icona: una locandina, una copertina, un'istantanea. Accetta un URL, un percorso /local/ o un template che ne restituisce uno.",
    overlay_thumbnail_width: "Larghezza miniatura",
    overlay_thumbnail_height: "Altezza miniatura",
    alert_overlay: "Mostra nell'overlay",
    alert_overlay_help: "Disattiva per escludere questo avviso dal banner overlay. Rimane visibile nella card normale.",
    disable_animation: "Disabilita animazioni 🎬",
    disable_animation_help: "Disattiva tutte le animazioni ambientali (pulsazione, lampeggio, oscillazione icone, effetti meteo) su tutti gli avvisi. Le transizioni del ciclo e lo scrolling del ticker non sono influenzati.",
    disable_animation_alert_help: "Disattiva le animazioni ambientali per questo singolo avviso (pulsazione, lampeggio, oscillazione icone). Sovrascrive l'impostazione globale.",
    visible_to_section: "👤 Visibilità utente",
    visible_to_label: "Visibile a",
    visible_to_all: "Tutti (default)",
    visible_to_admin: "Solo amministratori",
    visible_to_non_admin: "Solo utenti normali",
    visible_to_custom: "Utenti specifici...",
    visible_to_help: "Filtra questo avviso per tipo di utente HA. Con 'Utenti specifici' inserisci un nome o una lista separata da virgola.",
    visible_to_users_label: "Nomi utente (separati da virgola)",
    visible_to_loading: "Caricamento utenti...",
    time_range_section: "🕐 Orario di attivazione",
    time_range_from: "Dalle (HH:MM)",
    time_range_to: "Alle (HH:MM)",
    time_range_help: "Mostra l'avviso solo nell'intervallo orario indicato. Supporta la mezzanotte (es. 22:00–06:00). Lascia vuoto per nessun limite.",
    music_player_controls: "Controlli lettore musicale",
    music_player_controls_help: "Mostra play/pausa, precedente, successivo e muto con la copertina dell'album come sfondo. Funziona solo quando l'entità è un media_player.",
    music_player_color: "Colore accento",
    music_show_art: "Mostra copertina album",
    music_show_title: "Mostra titolo brano",
    music_show_artist: "Mostra artista",
    music_show_controls: "Mostra controlli di riproduzione",
    music_show_power: "Pulsante di spegnimento",
    music_show_player_picker: "Selettore lettore",
    music_compact_layout: "Layout compatto (metadati in alto a destra)",
    music_compact_show_badge: "Badge NOW PLAYING (layout compatto)",
  },
  en: {
    tab_general: "General",
    tab_alerts: "Alerts",
    tab_overlay: "Overlay",
    tab_allclear: "All Clear",
    back: "Back",
    all_clear_disabled_help: "Enable 'All Clear' to configure the no-alerts message.",
    tab_layout: "Layout",
    hub_desc_general: "Cycle, snooze & history",
    hub_desc_layout: "Theme, card height & visual appearance",
    hub_desc_overlay: "Global banner across all dashboards",
    hub_desc_alerts: "Manage alert conditions",
    hub_desc_allclear: "Message when no alerts are active",
    hub_star_github: "Star on GitHub",
    hub_report_issue: "Report an issue",
    hub_welcome: "Welcome! Configure your card by selecting a section below.",
    clear_display_mode_label: "Display mode",
    clear_mode_message: "💬 Custom message",
    clear_mode_clock: "🕐 Clock",
    clear_mode_weather: "🌤 Weather",
    clear_mode_weather_clock: "🌤🕐 Weather + Clock",
    clear_mode_forecast: "📅 Weekly forecast",
    clear_mode_weather_forecast: "🌤📅 Weather + Forecast (alternating)",
    weather_forecast_interval: "Alternation interval (seconds)",
    weather_forecast_interval_help: "Seconds between current weather and weekly forecast. Default: 5",
    clear_weather_entity_label: "Weather entity (weather.*)",
    clear_weather_sensors_title: "Custom sensors (optional)",
    clear_weather_temperature_entity: "Temperature (local sensor)",
    clear_weather_humidity_entity: "Humidity (local sensor)",
    clear_weather_temp_high_entity: "Today's high temperature (sensor)",
    clear_weather_temp_low_entity: "Today's low temperature (sensor)",
    clear_weather_aqi_entity: "Air quality / PM2.5 (sensor)",
    clear_weather_extra_title: "Extra values (any entity)",
    clear_weather_extra_add: "Add value",
    clear_weather_extra_entity: "Entity",
    clear_weather_extra_icon: "Icon (optional)",
    clear_weather_extra_name: "Label (optional)",
    clear_clock_show_date: "Show date",
    clear_clock_12h: "12-hour format (AM/PM)",
    clear_clock_show_seconds: "Show seconds",
    clear_forecast_show_date: "Show date in forecast",
    clear_forecast_show_rain: "Show rain in forecast",
    clear_clock_size: "Clock size",
    clear_clock_size_help: "1 = normal, 1.5 = 50% larger, 2 = double. Time only, not the date.",
    clear_clock_date_label: "Date position",
    clear_clock_style_label: "Clock style",
    clear_clock_colors_title: "Custom colors (optional)",
    clear_clock_color: "Clock digits color",
    clear_clock_date_color: "Date color",
    clear_clock_background: "Background color",
    clear_weather_style_label: "Weather badge style",
    clear_disable_animation: "Disable weather animations",
    clear_disable_animation_help: "Freeze sun, clouds, stars and weather effects in the All Clear widget.",
    style_default: "Default",
    style_aurora: "🌌 Aurora",
    style_gold: "✨ Gold",
    style_matrix: "🟢 Matrix",
    style_frosted: "🧊 Frosted",
    style_solid: "⬛ Solid",
    style_minimal: "◻ Minimal",
    style_stage:     "🎭 Stage",
    style_split:     "▌▐ Split",
    style_cinematic: "🎬 Cinematic",
    style_wallpanel: "📺 Wallpanel",
    date_position_above: "⬆ Above time",
    date_position_below: "⬇ Below time",
    cycle_interval: "Cycle interval (seconds)",
    cycle_interval_help: "Seconds between alerts when multiple are active",
    show_widget_in_cycle: "Show weather/time in cycle",
    section_all_clear: "All clear card",
    section_layout: "Layout & Appearance",
    section_cycling: "Cycling & Animation",
    section_snooze: "Snooze 💤",
    section_history: "History",
    section_automation: "Automation",
    active_state_entity: "Active state entity",
    active_state_entity_help: "Writes on/off to an input_boolean when this specific alert becomes active or clears",
    active_state_entity_warning: "⚠️ Only works while the browser tab with this dashboard is open (e.g. a fixed wall tablet). If the tab is closed, the boolean is not updated.",
    show_when_clear: "Show when no alerts are active",
    large_buttons: "Large always-visible buttons (💤 and 📋)",
    ha_theme: "Adapt to HA theme (compatible with Mushroom and all global themes)",
    swipe_to_snooze: "Swipe left to snooze 💤 (ideal for mobile)",
    vertical: "Vertical layout (icon on top, text below, centered)",
    text_align_center: "Center text (useful for wide Panel layout)",
    card_height: "Fixed card height (px)",
    card_height_help: "Locks the height to prevent layout shifts when alerts change. Leave empty for automatic height.",
    card_height_fill: "Fill the fixed height",
    card_height_fill_help: "Stretches the alert block to the full height, so short alerts are the same size as long ones.",
    font_scale: "Font scale (for HD/4K displays)",
    font_scale_help: "Zooms text + icons + padding proportionally. 1 = normal, 1.5 = 50% larger, 2 = double. Use for wall panels or large TVs. You may need to bump grid_options.rows.",
    card_border: "Show card border & name",
    card_border_help: "Adds the standard Home Assistant border around the card. When no alerts are active, shows a placeholder with the card name instead of hiding completely.",
    severity_border: "Show severity border",
    severity_border_help: "Draws a 1px colored border around each alert matching its severity (critical/warning/info/OK). Turn off to keep badge/icon color coding without the border. Width is themeable via --atc-severity-border-width.",
    card_background: "Custom background / transparency",
    card_background_help: "Enable to use the HA theme variable (--ha-card-background). Enter a custom CSS value to use a fixed color, e.g. rgba(0,0,0,0.5).",
    show_snooze_bar: "Show snooze reactivation bar 💤",
    show_dismiss_bar: "Show dismissed alerts bar 🔕",
    show_snooze_button: "Show snooze button 💤",
    show_history_button: "Show history button 📋",
    show_counter: "Show alert counter (1/3)",
    secondary_value_align: "Secondary value position",
    secondary_value_align_below: "Below title (default)",
    secondary_value_align_right: "Right of title",
    snooze_default_duration: "Snooze 💤 behaviour",
    snooze_default_duration_help: "Duration menu: tap on 💤 opens a menu to choose how long to snooze. Fixed duration: tap on 💤 snoozes immediately with no menu.",
    snooze_option_menu: "Show duration menu (as before)",
    snooze_duration: "Snooze duration for this alert 💤",
    snooze_duration_help: "Overrides the global setting. Empty = use global.",
    snooze_duration_menu: "Duration menu",
    snooze_duration_global: "Use global setting",
    sound_enabled: "Play a sound when an alert appears",
    sound_enabled_help: "Plays an auto-generated tone when an alert becomes active. Tone varies by category (Critical = double high beep, Warning = medium beep, Info = soft beep, OK = rising chime). Requires browser autoplay permission.",
    sound_url: "Custom audio URL (global)",
    sound_url_help: "URL of an .mp3 or .wav file to use instead of the generated sound. Leave empty for the generated tone.",
    alert_sound: "Sound enabled for this alert",
    alert_sound_url: "Custom audio URL for this alert",
    alert_sound_url_help: "Overrides the global URL. Leave empty to use the global one.",
    tab_tts: "Text-to-Speech",
    hub_desc_tts: "Read alerts aloud",
    tts_how_works: "How it works",
    tts_how_standard: "Standard (Google Home, Sonos, Piper…): choose a media player and a TTS engine. The engine is auto-detected if not set.",
    tts_how_alexa: "Alexa / notify / mobile: choose the matching notify service. The card calls notify.NAME directly — no TTS engine needed.",
    tts_how_peralert: "Each alert can enable TTS with the 🗣️ toggle in its configuration panel, and override the speaker, engine or notify service.",
    tts_master_toggle: "Enable Text-to-Speech (TTS)",
    tts_master_toggle_help: "Master switch. When off, no alert reads its message aloud, even if TTS is enabled on individual alerts.",
    section_tts: "🗣️ Text-to-Speech (TTS)",
    tts_entity_global: "Default TTS speaker (media player)",
    tts_entity_global_help: "Media player used as the default speaker for all TTS-enabled alerts. Can be overridden per alert.",
    tts_engine_global: "TTS engine (optional)",
    tts_engine_global_help: "TTS entity to use (e.g. tts.piper, tts.home_assistant_cloud). Auto-detected if not set.",
    tts_notify_service: "Notify service (Alexa / mobile)",
    tts_notify_service_help: "Notify service name to use instead of tts.speak (e.g. alexa_media_echo_kitchen). When set, speaker and engine fields are ignored.",
    tts_notify_type: "Alexa notification type",
    tts_notify_type_tts: "tts (single device)",
    tts_notify_type_announce: "announce (group / multiroom)",
    alert_tts: "TTS voice announcement",
    alert_tts_help: "When the alert becomes active, the message is read aloud via the configured media player or notify service.",
    alert_tts_entity: "TTS speaker (overrides global)",
    alert_tts_engine: "TTS engine (overrides global)",
    alert_tts_notify_service: "Notify service (overrides global)",
    alert_tts_notify_type: "Notification type (overrides global)",
    alert_tts_message: "Custom TTS text",
    alert_tts_message_help: "Alternative text to read aloud. If empty, uses the alert message.",
    section_push_notify: "📱 Push Notifications",
    push_notify_master_toggle: "Enable mobile push notifications",
    push_notify_master_toggle_help: "Master switch. When off, no alert sends a push notification, even if enabled per alert.",
    client_side_warning: "⚠️ Works only while an HA dashboard is open in a browser (desktop, wall tablet, or Companion app in the foreground). For 24/7 critical alerts, use a server-side HA automation.",
    alert_push_notify: "Send mobile push notification",
    alert_push_notify_help: "When this alert activates, sends a push notification via the selected notify service.",
    alert_push_notify_title: "Notification title (Jinja2)",
    alert_push_notify_title_help: "Title sent in the push notification. Leave empty to use the alert badge label.",
    alert_push_notify_message: "Notification message (Jinja2)",
    alert_push_notify_message_help: "Message sent in the push notification. Leave empty to use the alert message.",
    alert_push_notify_data: "Payload data (YAML)",
    alert_push_notify_data_help: "Extra payload passed through to the notify service under the data key — enables actions, custom sounds, critical alerts (bypass DND), tag, grouping. String values support {state}/{{ ... }} placeholders.",
    alert_push_notify_service: "Notify service",
    alert_camera_entity: "Camera in overlay",
    alert_camera_entity_help: "When the alert triggers, shows this camera in the overlay banner. Only visible in the overlay, not in the card.",
    alert_camera_live: "📹 Live stream (instead of snapshot)",
    alert_camera_live_help: "Shows a live stream instead of a static snapshot. Requires a camera with stream support.",
    alert_camera_in_card: "Show as background in the alert",
    alert_camera_in_card_help: "The camera appears as a blurred background inside the alert slide itself, visible on every rotation — not just in the overlay.",
    test_mode: "Test mode",
    test_mode_desc: "Shows all alerts as active, ignoring conditions. Cycling animation is paused — expand an alert in the editor to preview it instantly on the card.",
    test_mode_warning: "Remember to disable test mode before saving!",
    history_max_events: "History — max events to keep",
    history_max_events_help: "Automatically records every alert that becomes active. Tap 📋 on the card to view history with date/time. Data is stored in the browser.",
    history: "History",
    history_clear: "Clear",
    history_empty: "No events recorded yet",
    clear_message: "Message when no alerts active",
    clear_badge_label: "Badge label (e.g. 'All Good', leave empty for default)",
    clear_icon_label: "'All clear' icon (emoji or mdi:)",
    clear_icon_color_label: "'All clear' icon color",
    clear_icon_size_label: "'All clear' icon size",
    clear_theme: "Theme for 'all clear' state",
    alerts_list: "Configured alerts",
    add_alert: "Add alert",
    add_from_template: "+ Add from template...",
    alert_entity: "Entity",
    alert_operator: "Condition",
    alert_state: "Value",
    alert_state_help: "e.g. 'on', '80' (numeric with > < >= <=). Supports templates: {{ states('input_number.x') }}",
    current_state: "Current state",
    alert_message: "Message to display",
    alert_name: "Name / Label",
    alert_name_placeholder: "e.g. Motion sensors floor 1",
    alert_name_help: "Optional label shown as a prefix to the message (e.g. 'Motion sensors: hallway active'). Useful with entity_filter to distinguish alert groups.",
    alert_message_help: "Use {state} live value, {name} name, {entity} entity ID, {device} device name. Also supports full HA templates: {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Priority",
    alert_theme: "Theme",
    alert_icon: "Icon",
    alert_icon_help: "Leave empty to use the theme emoji. Enter a custom emoji. Enable 'Use HA icon' to automatically show the entity's MDI icon from HA (or pick one with the selector).",
    auto_icon_preview: "Auto icon from entity",
    use_ha_icon: "Use Home Assistant icon (mdi:)",
    use_entity_picture: "Use entity picture as icon",
    icon_image: "Custom image (path or URL)",
    icon_image_help: "/local/ path or full URL. E.g.: /local/icons/home.png",
    icon_color: "Icon color",
    icon_color_help: "CSS color: e.g. #ff0000, red, var(--error-color). Leave empty for theme default.",
    accent_color: "Custom accent color",
    accent_color_help: "Overrides the card border and badge color. CSS: e.g. #ff0000, red. Leave empty to use the theme color.",
    icon_size: "Icon size",
    icon_size_help: "CSS value: e.g. 1.2em, 24px. Leave empty for theme default (1.6em).",
    on_change: "Trigger on ANY state change",
    on_change_help: "Alert fires whenever the entity state changes (any value). Extra AND/OR conditions are still evaluated. Best for events: counters, timestamps, sensors with no fixed states.",
    trigger_delay: "⏳ Trigger delay (seconds)",
    trigger_delay_help: "Alert only appears if the condition stays true for at least N seconds (like HA automation 'for:' duration). Leave empty to trigger immediately.",
    auto_dismiss_section: "Auto-dismiss",
    auto_dismiss_after: "Auto-hide after (seconds)",
    auto_dismiss_after_help: "Alert auto-hides after N seconds. Leave empty to keep it always visible.",
    show_badge: "Show badge",
    badge_label: "Custom badge label",
    badge_label_help: "Leave empty to use the theme default label",
    delete: "Delete",
    duplicate_alert: "Duplicate alert",
    disable_alert: "Disable alert",
    enable_alert: "Enable alert",
    alert_disabled: "OFF",
    priority_1: "1 — Critical (red)",
    priority_2: "2 — Warning (orange)",
    priority_3: "3 — Info (blue)",
    priority_4: "4 — Low priority (gray)",
    no_alerts: "No alerts configured. Click 'Add alert' to get started.",
    alert_num: "Alert",
    collapse: "Close",
    expand: "Edit",
    move_up: "Up",
    move_down: "Down",
    version: "Version",
    op_eq: "= equals",
    op_ne: "≠ not equal",
    op_gt: "> greater than",
    op_lt: "< less than",
    op_gte: "≥ greater or equal",
    op_lte: "≤ less or equal",
    op_contains: "⊃ contains",
    op_not_contains: "⊅ doesn't contain",
    op_older:        "⏳ older than (sec)",
    op_newer:        "🆕 newer than (sec)",
    cycle_animation: "Transition animation",
    anim_none:    "🚫 None — instant swap",
    anim_fold:    "🃏 Fold — 3D page turn",
    anim_slide:   "➡️ Slide — horizontal push",
    anim_fade:    "🌫️ Fade — cross-dissolve",
    anim_flip:    "🔄 Flip — card flip",
    anim_zoom:    "🔍 Zoom — scale punch",
    anim_glitch:  "⚡ Glitch — digital noise",
    anim_bounce:  "🏀 Bounce — elastic spring",
    anim_swing:   "🎪 Swing — pendulum",
    anim_blur:    "💨 Blur — gaussian dissolve",
    anim_split:   "✂️ Split — vertical split",
    anim_roll:    "🎲 Roll — rotateY + slide",
    anim_curtain: "🎭 Curtain — theater open",
    mode_entity: "🏷️ Single entity",
    mode_filter: "🔎 Multi-entity filter",
    mode_entity_help: "Monitor one specific entity.",
    mode_filter_help: "Generates a separate alert for each entity that matches the active filters.",
    filter_section: "Entity filters",
    entity_filter: "Entity filter (text)",
    entity_filter_help: "Matches all entities whose ID or name contains this text. Supports wildcard * (e.g. sensor.battery_*_level). Click the count to preview the list and use 'Invert selection'. Use {name}, {entity}, {state}, {device} in the message.",
    entity_filter_count: "entities match",
    entity_filter_excluded: "excluded",
    entity_filter_zero: "No entities match",
    entity_filter_exclude_tip: "Click an entity to exclude it — click again to re-include it",
    entity_filter_invert: "Invert selection",
    entity_filter_exclude_label: "Exclude these entities",
    device_class: "Device class (optional)",
    device_class_help: "e.g. smoke, battery, motion — creates one alert per entity with this device_class. Alternative to the text filter.",
    label_filter: "HA Label filter (optional)",
    label_filter_help: "Only match entities that have this HA label. Combinable with text filter, device_class and area (AND logic).",
    label_filter_exclude: "Exclude HA labels (optional)",
    label_filter_exclude_help: "Skip entities that carry any of these labels, even if they match the other filters.",
    compact: "Compact layout",
    compact_help: "Badge on top next to the icon and the message on its own full-width row — handy in narrow columns.",
    snooze_menu_dismiss: "Add “Dismiss” to the 💤 menu",
    snooze_menu_dismiss_help: "Shows a Dismiss item at the bottom of the snooze menu: hides the alert until the entity changes.",
    area_filter: "HA Area filter (optional)",
    area_filter_help: "Only match entities in the selected area. Checks entity area first, then falls back to device area.",
    alert_attribute: "Attribute (optional)",
    alert_attribute_help: "e.g. battery_level — leave empty to use entity state. Supports nested paths: e.g. activity.0.forecast",
    secondary_entity: "Secondary value entity (optional)",
    secondary_entity_help: "Shows the live value of this entity as an extra line below the message. E.g. a sensor listing open zones or active alerts.",
    secondary_text: "Static secondary text (optional)",
    secondary_text_help: "Fixed text shown below the message. Supports {state}, {name}, {entity}. No sensor entity required.",
    show_filter_name: "Show entity name (from entity_filter)",
    show_filter_state: "Show state",
    battery_trim_name: "Strip «Battery» suffix from entity name",
    secondary_attribute: "Secondary value attribute",
    show_secondary_name: "Show entity name next to value",
    conditions_section: "Extra conditions",
    conditions_logic: "Logic",
    logic_and: "AND — all must match",
    logic_or: "OR — at least one must match",
    add_condition: "Add condition",
    condition_entity: "Condition entity",
    condition_attribute: "Condition attribute",
    tap_action_section: "Tap action",
    double_tap_action_section: "Double tap action",
    hold_action_section: "Hold action (500ms)",
    clear_tap_action_section: "Tap on 'all clear' card",
    clear_double_tap_action_section: "Double tap on 'all clear' card",
    clear_hold_action_section: "Hold on 'all clear' card (500ms)",
    snooze_action_section: "Snooze action 💤 — executed when the snooze button is tapped",
    card_override_section: "Custom card 🃏",
    card_override_help: "Replaces the theme with any native HA card (tile, entity, button…). Use 'this.entity_id' as a placeholder for the alert entity. Leave empty to use the normal theme.",
    persistent: "Persistent alarm 🔒",
    persistent_help: "Stays visible even after the sensor returns to normal. Press ✕ to dismiss.",
    group_section: "Group alerts 🗂️",
    group: "Enable grouping",
    group_min: "Minimum to group",
    group_min_help: "Minimum number of active entities before showing the group summary (default: 3).",
    group_message: "Group message",
    group_message_help: "Use {count} for the number of active alerts and {names} for the name list. E.g. '{count} sensors active'. Supports {{ states('sensor.x') }} templates.",
    group_secondary_text: "Group secondary text",
    group_secondary_text_help: "Secondary line below the group message. Supports {count} and {names}. If not set, shows the entity name list.",
    group_expanded_message: "Item message (expanded)",
    group_expanded_message_help: "Message for each entity when the group is expanded. Use {state}, {name}, {entity}, {device}, {area}. Supports {{ states('sensor.x') }} templates.",
    group_tap_action_section: "Group tap action",
    group_hold_action_section: "Group hold action",
    timer_theme_category: "Timer",
    message_placeholder_hint: "Placeholders: {name} entity name, {state} state, {entity} entity ID, {device} device name, {area} area",
    timer_placeholder_hint: "Use {timer} in the message to show the countdown (e.g. 'Disabled for {timer}')",
    action_type: "Action type",
    action_none: "None",
    action_call_service: "Call service",
    action_navigate: "Navigate to page",
    action_more_info: "More info",
    action_url: "Open URL",
    action_service: "HA service",
    action_target: "Target entity",
    action_service_data: "Extra data (optional JSON)",
    action_navigate_path: "Path (e.g. /lovelace/home)",
    action_url_path: "URL to open",
    action_assist: "Assist",
    action_dismiss: "Dismiss",
    action_undismiss: "Restore dismissed",
    action_dismiss_group: "Dismiss entire group",
    action_pipeline_id: "Pipeline (empty = preferred)",
    action_pipeline_id_help: "Voice pipeline ID to use. Leave empty to use the preferred pipeline.",
    action_start_listening: "Start listening",
    action_confirmation: "Ask for confirmation",
    action_confirmation_help: "Shows a \"Are you sure?\" prompt before executing the action. Useful for destructive operations like disarming an alarm or unlocking doors.",
    action_confirmation_text: "Confirmation message (optional)",
    action_confirmation_placeholder: "Are you sure you want to execute this action?",
    delete_item: "Delete",
    section_overlay: "Overlay Notification 🔔",
    overlay_mode: "Show overlay banner when an alert triggers",
    overlay_mode_help: "Displays a fixed banner at the top of the screen when a new alert becomes active — visible from any dashboard view.",
    overlay_position: "Position",
    overlay_pos_top: "Top",
    overlay_pos_bottom: "Bottom",
    overlay_pos_center: "Center",
    overlay_duration: "Duration (seconds, 0 = manual dismiss only)",
    overlay_duration_help: "Seconds before the banner auto-dismisses. Set to 0 to require manual close.",
    overlay_scale: "Banner size",
    overlay_scale_help: "Scale text and icon for better visibility from a distance.",
    overlay_how_works: "The banner appears only when the card is not visible on screen — on a different view or scrolled out of sight. No redundant banner when the alert is already visible.",
    overlay_min_priority: "Minimum priority for overlay",
    overlay_min_priority_help: "Only show the overlay banner for alerts with priority ≤ this value (1=Critical, 2=Warning, 3=Info, 4=Low). Leave empty to show all alerts.",
    overlay_dismissible: "Allow manual dismissal",
    overlay_dismissible_help: "When off, the banner never auto-hides and has no close button — stays until the condition clears. Useful on dashboards shared with casual users.",
    overlay_rotation: "Rotate between multiple alerts",
    overlay_rotation_help: "When several alerts are active at once, cycle the banner through them with a 1/N counter — like the card does.",
    overlay_rotation_interval: "Rotation interval (seconds)",
    overlay_rotation_interval_help: "Seconds each alert stays on screen before switching to the next.",
    overlay_layout: "Layout",
    overlay_layout_banner: "Banner (classic)",
    overlay_layout_toast: "Toast (compact notification)",
    overlay_layout_help: "Toast is a compact dark notification with a colored outline, like the ones on a phone or computer. It works best in a corner.",
    overlay_pos_top_left: "Top left",
    overlay_pos_top_right: "Top right",
    overlay_pos_bottom_left: "Bottom left",
    overlay_pos_bottom_right: "Bottom right",
    overlay_appearance: "Appearance",
    overlay_width: "Width",
    overlay_height: "Minimum height",
    overlay_margin: "Distance from the screen edge",
    overlay_padding: "Inner padding",
    overlay_border_radius: "Corner radius",
    overlay_size_help: "Optional. A number is read as pixels (410), or use a CSS size such as 26rem or 90%. Leave empty for the default.",
    overlay_opacity: "Background opacity (%)",
    overlay_opacity_help: "100 = solid. Lower values let the dashboard show through.",
    overlay_ha_theme: "Use Home Assistant theme colors",
    overlay_ha_theme_help: "The banner takes the card background and text colors of your theme instead of the colored background.",
    overlay_stack: "Stack multiple notifications",
    overlay_stack_help: "Shows one notification for each active alert, one under the other, instead of one at a time. Not available together with rotation.",
    overlay_stack_max: "Maximum notifications on screen",
    overlay_tap_action: "Tap runs the alert's tap action",
    overlay_tap_action_help: "Tapping the banner runs the alert's tap action (navigate, URL, more info or service call) and closes it.",
    overlay_alert_section: "Overlay banner content",
    overlay_source_name: "Source name",
    overlay_source_name_help: "Shown in place of the badge, e.g. the name of the app or integration. Templates are supported.",
    overlay_source_icon: "Source icon",
    overlay_source_icon_help: "An mdi: icon or an emoji shown next to the source name.",
    overlay_source_logo: "Source logo (image URL)",
    overlay_source_logo_help: "Small image shown next to the source name, e.g. /local/logo.png. Used instead of the source icon.",
    overlay_thumbnail: "Thumbnail (image URL or template)",
    overlay_thumbnail_help: "Picture shown on the left of the banner in place of the icon: a poster, a cover, a snapshot. Accepts a URL, a /local/ path or a template that returns one.",
    overlay_thumbnail_width: "Thumbnail width",
    overlay_thumbnail_height: "Thumbnail height",
    alert_overlay: "Show in overlay",
    alert_overlay_help: "Disable to exclude this alert from the overlay banner. It still appears in the normal card.",
    disable_animation: "Disable animations 🎬",
    disable_animation_help: "Disables all ambient looping animations (pulsing, flashing, icon swings, weather effects) for all alerts. Cycle transitions and ticker scrolling are not affected.",
    disable_animation_alert_help: "Disables ambient animations for this individual alert (pulsing, flashing, icon swings). Overrides the global setting.",
    visible_to_section: "👤 User Visibility",
    visible_to_label: "Visible to",
    visible_to_all: "Everyone (default)",
    visible_to_admin: "Admins only",
    visible_to_non_admin: "Non-admins only",
    visible_to_custom: "Specific users...",
    visible_to_help: "Filter this alert by HA user type. With 'Specific users' enter a name or comma-separated list of names.",
    visible_to_users_label: "User names (comma-separated)",
    visible_to_loading: "Loading users...",
    time_range_section: "🕐 Active time range",
    time_range_from: "From (HH:MM)",
    time_range_to: "To (HH:MM)",
    time_range_help: "Show this alert only within the specified time window. Supports midnight crossing (e.g. 22:00–06:00). Leave blank for no restriction.",
    music_player_controls: "Music player controls",
    music_player_controls_help: "Shows play/pause, previous, next and mute controls with album art as background. Only works when the entity is a media_player.",
    music_player_color: "Accent color",
    music_show_art: "Show album art",
    music_show_title: "Show track title",
    music_show_artist: "Show artist",
    music_show_controls: "Show playback controls",
    music_show_power: "Power button",
    music_show_player_picker: "Player selector",
    music_compact_layout: "Compact layout (metadata top-right)",
    music_compact_show_badge: "NOW PLAYING badge (compact layout)",
  },
  fr: {
    tab_general: "Général",
    tab_alerts: "Alertes",
    tab_overlay: "Overlay",
    tab_allclear: "Tout est OK",
    back: "Retour",
    all_clear_disabled_help: "Activez 'Tout est OK' pour configurer le message d'absence d'alerte.",
    tab_layout: "Mise en page",
    hub_desc_general: "Cycle, répétition et historique",
    hub_desc_layout: "Thème, hauteur de carte et apparence",
    hub_desc_overlay: "Bannière globale sur tous les tableaux de bord",
    hub_desc_alerts: "Gérer les conditions d'alerte",
    hub_desc_allclear: "Message quand aucune alerte n'est active",
    hub_star_github: "Étoile sur GitHub",
    hub_report_issue: "Signaler un problème",
    hub_welcome: "Bienvenue ! Configurez votre carte en sélectionnant une section ci-dessous.",
    clear_display_mode_label: "Mode d'affichage",
    clear_mode_message: "💬 Message personnalisé",
    clear_mode_clock: "🕐 Horloge",
    clear_mode_weather: "🌤 Météo",
    clear_mode_weather_clock: "🌤🕐 Météo + Horloge",
    clear_mode_forecast: "📅 Prévisions de la semaine",
    clear_mode_weather_forecast: "🌤📅 Météo + Prévisions (alternance)",
    weather_forecast_interval: "Intervalle d'alternance (secondes)",
    weather_forecast_interval_help: "Secondes entre la météo actuelle et les prévisions. Défaut: 5",
    clear_weather_entity_label: "Entité météo (weather.*)",
    clear_weather_sensors_title: "Capteurs personnalisés (optionnel)",
    clear_weather_temperature_entity: "Température (capteur local)",
    clear_weather_humidity_entity: "Humidité (capteur local)",
    clear_weather_temp_high_entity: "Température max du jour (capteur)",
    clear_weather_temp_low_entity: "Température min du jour (capteur)",
    clear_weather_aqi_entity: "Qualité de l'air / PM2.5 (capteur)",
    clear_weather_extra_title: "Valeurs supplémentaires (toute entité)",
    clear_weather_extra_add: "Ajouter une valeur",
    clear_weather_extra_entity: "Entité",
    clear_weather_extra_icon: "Icône (optionnel)",
    clear_weather_extra_name: "Libellé (optionnel)",
    clear_clock_show_date: "Afficher la date",
    clear_clock_12h: "Format 12 heures (AM/PM)",
    clear_clock_show_seconds: "Afficher les secondes",
    clear_forecast_show_date: "Afficher la date dans les prévisions",
    clear_forecast_show_rain: "Afficher la pluie dans les prévisions",
    clear_clock_size: "Taille de l'horloge",
    clear_clock_size_help: "1 = normal, 1.5 = 50 % plus grand, 2 = double. L'heure seulement, pas la date.",
    clear_clock_date_label: "Position de la date",
    clear_clock_style_label: "Style horloge",
    clear_clock_colors_title: "Couleurs personnalisées (optionnel)",
    clear_clock_color: "Couleur des chiffres",
    clear_clock_date_color: "Couleur de la date",
    clear_clock_background: "Couleur de fond",
    clear_weather_style_label: "Style badges météo",
    clear_disable_animation: "Désactiver les animations météo",
    clear_disable_animation_help: "Fige le soleil, les nuages, les étoiles et les effets atmosphériques dans le widget Tout est OK.",
    style_default: "Default",
    style_aurora: "🌌 Aurora",
    style_gold: "✨ Gold",
    style_matrix: "🟢 Matrix",
    style_frosted: "🧊 Frosted",
    style_solid: "⬛ Solid",
    style_minimal: "◻ Minimal",
    style_stage:     "🎭 Stage",
    style_split:     "▌▐ Split",
    style_cinematic: "🎬 Cinematic",
    style_wallpanel: "📺 Wallpanel",
    date_position_above: "⬆ Au-dessus de l'heure",
    date_position_below: "⬇ En-dessous de l'heure",
    cycle_interval: "Intervalle de cycle (secondes)",
    cycle_interval_help: "Secondes entre les alertes quand plusieurs sont actives",
    show_widget_in_cycle: "Afficher météo/heure dans le cycle",
    section_all_clear: "Carte 'tout va bien'",
    section_layout: "Disposition & Apparence",
    section_cycling: "Cycle & Animation",
    section_snooze: "Snooze 💤",
    section_history: "Historique",
    section_automation: "Automatisation",
    active_state_entity: "Entité état actif",
    active_state_entity_help: "Écrit on/off sur un input_boolean quand cette alerte s'active ou s'efface",
    active_state_entity_warning: "⚠️ Fonctionne uniquement si l'onglet du navigateur est toujours ouvert (ex. tablette fixée). Si l'onglet est fermé, le booléen n'est pas mis à jour.",
    show_when_clear: "Afficher quand aucune alerte n'est active",
    large_buttons: "Grands boutons toujours visibles (💤 et 📋)",
    ha_theme: "Adapter au thème HA (compatible Mushroom et tous les thèmes globaux)",
    swipe_to_snooze: "Glisser à gauche pour mettre en veille 💤 (idéal mobile)",
    vertical: "Disposition verticale (icône en haut, texte en bas, centré)",
    text_align_center: "Texte centré (utile pour la disposition Panel large)",
    card_height: "Hauteur fixe de la carte (px)",
    card_height_help: "Fixe la hauteur pour éviter les décalages de mise en page lors des changements d'alertes. Laisser vide pour hauteur automatique.",
    card_height_fill: "Remplir la hauteur fixe",
    card_height_fill_help: "Étire le bloc de l'alerte sur toute la hauteur, pour que les alertes courtes aient la même taille que les longues.",
    font_scale: "Échelle de police (écrans HD/4K)",
    font_scale_help: "Agrandit le texte + les icônes + le padding proportionnellement. 1 = normal, 1.5 = 50% plus grand, 2 = double. Utilisez pour tablettes murales ou grandes TV.",
    card_border: "Afficher la bordure et le nom",
    card_border_help: "Ajoute la bordure standard de Home Assistant autour de la carte. Quand aucune alerte n'est active, affiche un espace réservé avec le nom de la carte au lieu de la masquer complètement.",
    card_background: "Arrière-plan personnalisé / transparence",
    card_background_help: "Activer pour utiliser la variable du thème HA (--ha-card-background). Entrez une valeur CSS pour une couleur fixe, ex. rgba(0,0,0,0.5).",
    show_snooze_bar: "Afficher la barre de réactivation snooze 💤",
    show_dismiss_bar: "Afficher la barre des alertes ignorées 🔕",
    show_snooze_button: "Afficher le bouton snooze 💤",
    show_history_button: "Afficher le bouton historique 📋",
    show_counter: "Afficher le compteur d'alertes (1/3)",
    secondary_value_align: "Position de la valeur secondaire",
    secondary_value_align_below: "Sous le titre (défaut)",
    secondary_value_align_right: "À droite du titre",
    snooze_default_duration: "Comportement snooze 💤",
    snooze_default_duration_help: "Menu de durée: tap sur 💤 ouvre un menu pour choisir la durée. Durée fixe: tap sur 💤 met en veille immédiatement sans menu.",
    snooze_option_menu: "Afficher le menu de durée (comme avant)",
    snooze_duration: "Durée snooze pour cette alerte 💤",
    snooze_duration_help: "Remplace le réglage global. Vide = utiliser le global.",
    snooze_duration_menu: "Menu de durée",
    snooze_duration_global: "Utiliser le réglage global",
    sound_enabled: "Jouer un son à l'apparition d'une alerte",
    sound_enabled_help: "Joue un ton généré automatiquement quand une alerte devient active. Le ton varie par catégorie (Critique = double bip aigu, Avertissement = bip moyen, Info = bip doux, OK = carillon). Nécessite l'autorisation de lecture automatique du navigateur.",
    sound_url: "URL audio personnalisée (globale)",
    sound_url_help: "URL d'un fichier .mp3 ou .wav à utiliser à la place du son généré. Laisser vide pour le ton généré.",
    alert_sound: "Son activé pour cette alerte",
    alert_sound_url: "URL audio personnalisée pour cette alerte",
    alert_sound_url_help: "Remplace l'URL globale. Laisser vide pour utiliser celle globale.",
    tab_tts: "Synthèse vocale",
    hub_desc_tts: "Lire les alertes à voix haute",
    tts_how_works: "Comment ça fonctionne",
    tts_how_standard: "Standard (Google Home, Sonos, Piper…): choisissez un lecteur multimédia et un moteur TTS. Le moteur est auto-détecté si non défini.",
    tts_how_alexa: "Alexa / notify / mobile: choisissez le service notify correspondant. La carte appelle directement notify.NOM sans moteur TTS.",
    tts_how_peralert: "Chaque alerte peut activer le TTS via le toggle 🗣️ dans son panneau de configuration, et remplacer le haut-parleur, le moteur ou le service notify.",
    tts_master_toggle: "Activer la synthèse vocale (TTS)",
    tts_master_toggle_help: "Interrupteur principal. Si désactivé, aucune alerte ne lira son message à voix haute, même si le TTS est activé sur chaque alerte.",
    section_tts: "🗣️ Synthèse vocale (TTS)",
    tts_entity_global: "Haut-parleur TTS par défaut (media player)",
    tts_entity_global_help: "Lecteur multimédia utilisé par défaut pour toutes les alertes avec TTS activé. Peut être remplacé par alerte.",
    tts_engine_global: "Moteur TTS (optionnel)",
    tts_engine_global_help: "Entité TTS à utiliser (ex. tts.piper, tts.home_assistant_cloud). Détecté automatiquement si non défini.",
    tts_notify_service: "Service notify (Alexa / mobile)",
    tts_notify_service_help: "Nom du service notify à utiliser à la place de tts.speak (ex. alexa_media_echo_cuisine). Quand défini, les champs haut-parleur et moteur sont ignorés.",
    tts_notify_type: "Type de notification Alexa",
    tts_notify_type_tts: "tts (appareil individuel)",
    tts_notify_type_announce: "announce (groupe / multiroom)",
    alert_tts: "Annonce vocale TTS",
    alert_tts_help: "Quand l'alerte s'active, le texte est lu à voix haute via le lecteur multimédia ou le service notify configuré.",
    alert_tts_entity: "Haut-parleur TTS (remplace le global)",
    alert_tts_engine: "Moteur TTS (remplace le global)",
    alert_tts_notify_service: "Service notify (remplace le global)",
    alert_tts_notify_type: "Type de notification (remplace le global)",
    alert_tts_message: "Texte TTS personnalisé",
    alert_tts_message_help: "Texte alternatif à lire. Si vide, utilise le message de l'alerte.",
    section_push_notify: "📱 Notifications push",
    push_notify_master_toggle: "Activer les notifications push mobiles",
    push_notify_master_toggle_help: "Interrupteur principal. Si désactivé, aucune alerte n'envoie de notification push, même si activé sur chaque alerte.",
    client_side_warning: "⚠️ Fonctionne uniquement si un tableau de bord HA est ouvert dans un navigateur (bureau, tablette murale, app Companion au premier plan). Pour les alertes critiques 24/7, utilisez une automatisation HA côté serveur.",
    alert_push_notify: "Envoyer une notification push mobile",
    alert_push_notify_help: "Quand cette alerte se déclenche, envoie une notification push via le service notify sélectionné.",
    alert_push_notify_title: "Titre de la notification (Jinja2)",
    alert_push_notify_title_help: "Titre envoyé dans la notification push. Laisser vide pour utiliser le label badge de l'alerte.",
    alert_push_notify_message: "Message de la notification (Jinja2)",
    alert_push_notify_message_help: "Message envoyé dans la notification push. Laisser vide pour utiliser le message de l'alerte.",
    alert_push_notify_data: "Payload data (YAML)",
    alert_push_notify_data_help: "Extra payload passed through to the notify service under the data key — enables actions, custom sounds, critical alerts (bypass DND), tag, grouping. String values support {state}/{{ ... }} placeholders.",
    alert_push_notify_service: "Service notify",
    alert_camera_entity: "Caméra dans l'overlay",
    alert_camera_entity_help: "Quand l'alerte se déclenche, affiche cette caméra dans le banner overlay. Visible uniquement dans l'overlay, pas dans la carte.",
    alert_camera_live: "📹 Live stream (à la place du snapshot)",
    alert_camera_live_help: "Affiche un live stream au lieu d'un snapshot statique. Nécessite une caméra avec support streaming.",
    alert_camera_in_card: "Afficher comme fond dans l'alerte",
    alert_camera_in_card_help: "La caméra apparaît comme fond flouté dans la diapositive de l'alerte, visible à chaque rotation — pas seulement dans l'overlay.",
    test_mode: "Mode test",
    test_mode_desc: "Affiche toutes les alertes comme actives, en ignorant leurs conditions. L'animation de défilement est suspendue — ouvrez une alerte dans l'éditeur pour la voir immédiatement sur la carte.",
    test_mode_warning: "N'oubliez pas de désactiver le mode test avant de sauvegarder !",
    history_max_events: "Historique — événements maximum à conserver",
    history_max_events_help: "Enregistre automatiquement chaque alerte qui devient active. Tap sur 📋 dans la carte pour voir l'historique avec date/heure. Données sauvegardées dans le navigateur.",
    history: "Historique",
    history_clear: "Effacer",
    history_empty: "Aucun événement enregistré",
    clear_message: "Message quand aucune alerte active",
    clear_badge_label: "Étiquette badge (ex. 'Tout va bien', laisser vide par défaut)",
    clear_icon_label: "Icône 'tout va bien' (emoji ou mdi:)",
    clear_icon_color_label: "Couleur icône 'tout va bien'",
    clear_icon_size_label: "Taille icône 'tout va bien'",
    clear_theme: "Thème pour l'état 'tout va bien'",
    alerts_list: "Liste des alertes configurées",
    add_alert: "Ajouter une alerte",
    add_from_template: "+ Ajouter depuis un modèle...",
    alert_entity: "Entité",
    alert_operator: "Condition",
    alert_state: "Valeur",
    alert_state_help: "ex. 'on', '80' (numérique avec > < >= <=). Supporte les templates : {{ states('input_number.x') }}",
    current_state: "État actuel",
    alert_message: "Message à afficher",
    alert_name: "Nom / Étiquette",
    alert_name_placeholder: "ex. Capteurs de mouvement étage",
    alert_name_help: "Étiquette optionnelle affichée comme préfixe du message (ex. 'Capteurs mouvement: couloir actif'). Utile avec entity_filter pour distinguer des groupes d'alertes.",
    alert_message_help: "Utilisez {state} valeur live, {name} nom, {entity} ID entité, {device} nom appareil. Supporte aussi les templates HA complets : {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Priorité",
    alert_theme: "Thème",
    alert_icon: "Icône",
    alert_icon_help: "Laisser vide pour utiliser l'emoji du thème. Saisir un emoji personnalisé. Activer 'Utiliser icône HA' pour afficher automatiquement l'icône MDI de l'entité (ou en choisir une).",
    auto_icon_preview: "Icône automatique depuis l'entité",
    use_ha_icon: "Utiliser une icône Home Assistant (mdi:)",
    use_entity_picture: "Utiliser l'image de l'entité comme icône",
    icon_image: "Image personnalisée (chemin ou URL)",
    icon_image_help: "Chemin /local/ ou URL complète. Ex: /local/icons/home.png",
    icon_color: "Couleur de l'icône",
    icon_color_help: "Couleur CSS: ex. #ff0000, red, var(--error-color). Laisser vide pour la couleur du thème.",
    accent_color: "Couleur d'accentuation",
    accent_color_help: "Remplace la couleur de bordure et de badge du thème. CSS: ex. #ff0000, red. Laisser vide pour la couleur du thème.",
    icon_size: "Taille de l'icône",
    icon_size_help: "Valeur CSS : ex. 1.2em, 24px. Laisser vide pour le défaut du thème (1.6em).",
    on_change: "Déclencher à TOUT changement d'état",
    on_change_help: "L'alerte s'affiche à chaque changement d'état (quelle que soit la valeur). Les conditions AND/OR supplémentaires sont toujours évaluées. Idéal pour les événements : compteurs, horodatages, capteurs sans états fixes.",
    trigger_delay: "⏳ Délai d'activation (secondes)",
    trigger_delay_help: "L'alerte n'apparaît que si la condition reste vraie pendant au moins N secondes (comme le champ 'for:' dans les automations HA). Laisser vide pour déclencher immédiatement.",
    auto_dismiss_section: "Masquage automatique",
    auto_dismiss_after: "Masquer automatiquement après (secondes)",
    auto_dismiss_after_help: "L'alerte disparaît automatiquement après N secondes. Laisser vide pour la garder toujours visible.",
    show_badge: "Afficher le badge",
    badge_label: "Texte du badge personnalisé",
    badge_label_help: "Laisser vide pour utiliser le texte par défaut du thème",
    delete: "Supprimer",
    duplicate_alert: "Dupliquer l'alerte",
    disable_alert: "Désactiver l'alerte",
    enable_alert: "Activer l'alerte",
    alert_disabled: "OFF",
    priority_1: "1 — Critique (rouge)",
    priority_2: "2 — Attention (orange)",
    priority_3: "3 — Info (bleu)",
    priority_4: "4 — Basse priorité (gris)",
    no_alerts: "Aucune alerte configurée. Cliquez sur 'Ajouter une alerte' pour commencer.",
    alert_num: "Alerte",
    collapse: "Fermer",
    expand: "Modifier",
    move_up: "Haut",
    move_down: "Bas",
    version: "Version",
    op_eq: "= égal à",
    op_ne: "≠ différent de",
    op_gt: "> supérieur à",
    op_lt: "< inférieur à",
    op_gte: "≥ supérieur ou égal",
    op_lte: "≤ inférieur ou égal",
    op_contains: "⊃ contient",
    op_not_contains: "⊅ ne contient pas",
    op_older:        "⏳ plus vieux que (sec)",
    op_newer:        "🆕 plus récent que (sec)",
    cycle_animation: "Animation de transition",
    anim_none:    "🚫 Aucune — changement instantané",
    anim_fold:    "🃏 Fold — pliage 3D",
    anim_slide:   "➡️ Slide — défilement",
    anim_fade:    "🌫️ Fade — fondu",
    anim_flip:    "🔄 Flip — retournement",
    anim_zoom:    "🔍 Zoom — agrandissement",
    anim_glitch:  "⚡ Glitch — effet numérique",
    anim_bounce:  "🏀 Bounce — rebond élastique",
    anim_swing:   "🎪 Swing — pendule",
    anim_blur:    "💨 Blur — flou gaussien",
    anim_split:   "✂️ Split — division verticale",
    anim_roll:    "🎲 Roll — roulement",
    anim_curtain: "🎭 Curtain — rideau de théâtre",
    mode_entity: "🏷️ Entité unique",
    mode_filter: "🔎 Filtre multi-entités",
    mode_entity_help: "Surveille une seule entité spécifique.",
    mode_filter_help: "Génère une alerte distincte pour chaque entité correspondant aux filtres actifs.",
    filter_section: "Filtres d'entités",
    entity_filter: "Filtre entité (texte)",
    entity_filter_help: "Correspond à toutes les entités dont l'ID ou le nom contient ce texte. Supporte le wildcard * (ex. sensor.battery_*_level). Cliquez sur le compteur pour prévisualiser et utiliser 'Inverser la sélection'. Utilisez {name}, {entity}, {state}, {device} dans le message.",
    entity_filter_count: "entités correspondent",
    entity_filter_excluded: "exclues",
    entity_filter_zero: "Aucune entité ne correspond",
    entity_filter_exclude_tip: "Cliquez sur une entité pour l'exclure — cliquez à nouveau pour la réinclure",
    entity_filter_invert: "Inverser la sélection",
    entity_filter_exclude_label: "Exclure ces entités",
    device_class: "Classe d'appareil (optionnel)",
    device_class_help: "ex. smoke, battery, motion — crée une alerte par entité avec cette device_class. Alternatif au filtre texte.",
    label_filter: "Filtre étiquette HA (optionnel)",
    label_filter_help: "Ne correspond qu'aux entités ayant cette étiquette HA. Combinable avec le filtre texte, device_class et area (logique ET).",
    label_filter_exclude: "Exclure des étiquettes HA (optionnel)",
    label_filter_exclude_help: "Ignore les entités portant l'une de ces étiquettes, même si elles correspondent aux autres filtres.",
    compact: "Disposition compacte",
    compact_help: "Badge en haut à côté de l'icône et message sur une ligne entière — pratique dans les colonnes étroites.",
    snooze_menu_dismiss: "Ajouter « Effacer » au menu 💤",
    snooze_menu_dismiss_help: "Affiche une entrée Effacer en bas du menu snooze : masque l'alerte jusqu'au changement de l'entité.",
    area_filter: "Filtre zone HA (optionnel)",
    area_filter_help: "Ne correspond qu'aux entités dans la zone sélectionnée. Vérifie d'abord la zone de l'entité, puis celle du dispositif.",
    alert_attribute: "Attribut (optionnel)",
    alert_attribute_help: "ex. battery_level — laisser vide pour utiliser l'état de l'entité. Supporte les chemins imbriqués : ex. activity.0.forecast",
    secondary_entity: "Entité valeur secondaire (optionnel)",
    secondary_entity_help: "Affiche la valeur en direct de cette entité comme ligne supplémentaire sous le message. Ex. un capteur listant les zones ouvertes.",
    secondary_text: "Texte secondaire statique (optionnel)",
    secondary_text_help: "Texte fixe affiché sous le message. Supporte {state}, {name}, {entity}. Aucune entité capteur requise.",
    show_filter_name: "Afficher le nom de l'entité (depuis entity_filter)",
    show_filter_state: "Afficher l'état",
    battery_trim_name: "Supprimer le suffixe «Battery» du nom",
    secondary_attribute: "Attribut valeur secondaire",
    show_secondary_name: "Afficher le nom de l'entité à côté de la valeur",
    conditions_section: "Conditions supplémentaires",
    conditions_logic: "Logique",
    logic_and: "AND — toutes vraies",
    logic_or: "OR — au moins une vraie",
    add_condition: "Ajouter une condition",
    condition_entity: "Entité condition",
    condition_attribute: "Attribut condition",
    tap_action_section: "Action au tap",
    double_tap_action_section: "Action double tap",
    hold_action_section: "Action maintien (500ms)",
    clear_tap_action_section: "Tap sur la carte 'tout va bien'",
    clear_double_tap_action_section: "Double tap sur la carte 'tout va bien'",
    clear_hold_action_section: "Maintien sur la carte 'tout va bien' (500ms)",
    snooze_action_section: "Action snooze 💤 — exécutée au tap sur le bouton snooze",
    card_override_section: "Carte personnalisée 🃏",
    card_override_help: "Remplace le thème par n'importe quelle carte HA native (tile, entity, button…). Utilisez 'this.entity_id' comme placeholder pour l'entité de l'alerte. Laisser vide pour utiliser le thème normal.",
    persistent: "Alarme persistante 🔒",
    persistent_help: "Reste visible même après le retour à la normale du capteur. Appuyer sur ✕ pour fermer.",
    group_section: "Grouper les alertes 🗂️",
    group: "Activer le regroupement",
    group_min: "Minimum pour grouper",
    group_min_help: "Nombre minimal d'entités actives avant d'afficher le résumé de groupe (défaut : 3).",
    group_message: "Message de groupe",
    group_message_help: "Utilisez {count} pour le nombre d'alertes actives et {names} pour la liste des noms. Ex. '{count} capteurs actifs'. Supporte {{ states('sensor.x') }}.",
    group_secondary_text: "Texte secondaire du groupe",
    group_secondary_text_help: "Ligne secondaire sous le message du groupe. Supporte {count} et {names}. Si non défini, affiche la liste des noms.",
    group_expanded_message: "Message unitaire (développé)",
    group_expanded_message_help: "Message affiché pour chaque entité en vue développée. Utilisez {state}, {name}, {entity}, {device}, {area}. Supporte {{ states('sensor.x') }}.",
    group_tap_action_section: "Action tap sur le groupe",
    group_hold_action_section: "Action appui long sur le groupe",
    timer_theme_category: "Timer",
    message_placeholder_hint: "Variables : {name} nom entité, {state} état, {entity} ID entité, {device} nom appareil, {area} zone",
    timer_placeholder_hint: "Utilisez {timer} dans le message pour afficher le compte à rebours (ex. 'Désactivé pour {timer}')",
    action_type: "Type d'action",
    action_none: "Aucune",
    action_call_service: "Appeler un service",
    action_navigate: "Naviguer vers une page",
    action_more_info: "Plus d'infos",
    action_url: "Ouvrir une URL",
    action_service: "Service HA",
    action_target: "Entité cible",
    action_service_data: "Données extra (JSON optionnel)",
    action_navigate_path: "Chemin (ex. /lovelace/home)",
    action_url_path: "URL à ouvrir",
    action_assist: "Assistant vocal",
    action_dismiss: "Ignorer définitivement",
    action_undismiss: "Restaurer ignorées",
    action_dismiss_group: "Effacer tout le groupe",
    action_pipeline_id: "Pipeline (vide = préféré)",
    action_pipeline_id_help: "ID du pipeline vocal à utiliser. Laisser vide pour utiliser le pipeline préféré.",
    action_start_listening: "Démarrer l'écoute",
    action_confirmation: "Demander confirmation",
    action_confirmation_help: "Affiche une boîte de dialogue \"Êtes-vous sûr?\" avant d'exécuter l'action. Utile pour les opérations destructives comme désarmer une alarme ou déverrouiller des portes.",
    action_confirmation_text: "Message de confirmation (facultatif)",
    action_confirmation_placeholder: "Êtes-vous sûr de vouloir exécuter cette action?",
    delete_item: "Supprimer",
    section_overlay: "Notification Overlay 🔔",
    overlay_mode: "Afficher un banner overlay lorsqu'une alerte se déclenche",
    overlay_mode_help: "Affiche un banner fixe en haut de l'écran lorsqu'une nouvelle alerte devient active — visible depuis n'importe quelle vue du tableau de bord.",
    overlay_position: "Position",
    overlay_pos_top: "En haut",
    overlay_pos_bottom: "En bas",
    overlay_pos_center: "Au centre",
    overlay_duration: "Durée (secondes, 0 = fermeture manuelle)",
    overlay_duration_help: "Secondes avant la disparition automatique du banner. 0 = reste jusqu'à la fermeture manuelle.",
    overlay_scale: "Taille du banner",
    overlay_scale_help: "Mise à l'échelle du texte et de l'icône pour une meilleure visibilité à distance.",
    overlay_how_works: "Le banner apparaît uniquement quand la carte n'est pas visible à l'écran — sur une autre vue ou hors de la fenêtre. Pas de banner redondant quand l'alerte est déjà visible.",
    overlay_min_priority: "Priorité minimale pour l'overlay",
    overlay_min_priority_help: "Affiche le banner overlay uniquement pour les alertes avec une priorité ≤ à cette valeur (1=Critique, 2=Avertissement, 3=Info, 4=Faible). Laisser vide pour afficher toutes les alertes.",
    overlay_dismissible: "Autoriser la fermeture manuelle",
    overlay_dismissible_help: "Si désactivé, le banner ne se ferme jamais tout seul ni par bouton — reste jusqu'à résolution. Utile pour tableaux de bord partagés.",
    overlay_rotation: "Alterner entre plusieurs alertes",
    overlay_rotation_help: "Quand plusieurs alertes sont actives, le banner les parcourt avec un compteur 1/N — comme le fait la carte.",
    overlay_rotation_interval: "Intervalle de rotation (secondes)",
    overlay_rotation_interval_help: "Secondes d'affichage de chaque alerte avant la suivante.",
    overlay_layout: "Disposition",
    overlay_layout_banner: "Banner (classique)",
    overlay_layout_toast: "Toast (notification compacte)",
    overlay_layout_help: "Le Toast est une notification sombre et compacte avec un contour coloré, comme celles d'un téléphone ou d'un ordinateur. Il rend mieux dans un coin.",
    overlay_pos_top_left: "En haut à gauche",
    overlay_pos_top_right: "En haut à droite",
    overlay_pos_bottom_left: "En bas à gauche",
    overlay_pos_bottom_right: "En bas à droite",
    overlay_appearance: "Apparence",
    overlay_width: "Largeur",
    overlay_height: "Hauteur minimale",
    overlay_margin: "Distance du bord de l'écran",
    overlay_padding: "Marge intérieure",
    overlay_border_radius: "Rayon des coins",
    overlay_size_help: "Facultatif. Un nombre est lu en pixels (410), ou utilisez une taille CSS comme 26rem ou 90%. Laisser vide pour la valeur par défaut.",
    overlay_opacity: "Opacité du fond (%)",
    overlay_opacity_help: "100 = opaque. Des valeurs plus basses laissent voir le tableau de bord par transparence.",
    overlay_ha_theme: "Utiliser les couleurs du thème Home Assistant",
    overlay_ha_theme_help: "Le banner reprend les couleurs de fond des cartes et de texte de votre thème au lieu du fond coloré.",
    overlay_stack: "Empiler plusieurs notifications",
    overlay_stack_help: "Affiche une notification par alerte active, l'une sous l'autre, au lieu d'une seule à la fois. Non disponible avec l'alternance.",
    overlay_stack_max: "Nombre maximal de notifications à l'écran",
    overlay_tap_action: "Le tap exécute l'action au tap de l'alerte",
    overlay_tap_action_help: "Un tap sur le banner exécute l'action au tap de l'alerte (navigation, URL, plus d'infos ou appel de service) et le ferme.",
    overlay_alert_section: "Contenu du banner overlay",
    overlay_source_name: "Nom de la source",
    overlay_source_name_help: "Affiché à la place du badge, ex. le nom de l'application ou de l'intégration. Les templates sont pris en charge.",
    overlay_source_icon: "Icône de la source",
    overlay_source_icon_help: "Une icône mdi: ou un emoji affiché à côté du nom de la source.",
    overlay_source_logo: "Logo de la source (URL de l'image)",
    overlay_source_logo_help: "Petite image affichée à côté du nom de la source, ex. /local/logo.png. Utilisée à la place de l'icône de la source.",
    overlay_thumbnail: "Miniature (URL de l'image ou template)",
    overlay_thumbnail_help: "Image affichée à gauche du banner à la place de l'icône : une affiche, une pochette, une capture. Accepte une URL, un chemin /local/ ou un template qui en renvoie un.",
    overlay_thumbnail_width: "Largeur de la miniature",
    overlay_thumbnail_height: "Hauteur de la miniature",
    alert_overlay: "Afficher dans l'overlay",
    alert_overlay_help: "Désactiver pour exclure cette alerte du banner overlay. Elle reste visible dans la carte normale.",
    disable_animation: "Désactiver les animations 🎬",
    disable_animation_help: "Désactive toutes les animations ambiantes en boucle (pulsation, clignotement, oscillation des icônes, effets météo) pour toutes les alertes. Les transitions de cycle et le défilement du ticker ne sont pas affectés.",
    disable_animation_alert_help: "Désactive les animations ambiantes pour cette alerte individuelle (pulsation, clignotement, oscillation des icônes). Remplace le paramètre global.",
    visible_to_section: "👤 Visibilité utilisateur",
    visible_to_label: "Visible pour",
    visible_to_all: "Tout le monde (défaut)",
    visible_to_admin: "Administrateurs uniquement",
    visible_to_non_admin: "Utilisateurs non-admin",
    visible_to_custom: "Utilisateurs spécifiques...",
    visible_to_help: "Filtre cette alerte par type d'utilisateur HA. Avec 'Utilisateurs spécifiques', entrez un nom ou une liste séparée par des virgules.",
    visible_to_users_label: "Noms d'utilisateurs (séparés par virgule)",
    visible_to_loading: "Chargement des utilisateurs...",
    time_range_section: "🕐 Plage horaire d'activation",
    time_range_from: "De (HH:MM)",
    time_range_to: "À (HH:MM)",
    time_range_help: "Affiche cette alerte uniquement dans la plage horaire indiquée. Gère le passage minuit (ex. 22:00–06:00). Laisser vide pour aucune restriction.",
    music_player_controls: "Contrôles du lecteur musical",
    music_player_controls_help: "Affiche lecture/pause, précédent, suivant et sourdine avec la pochette d'album en fond. Fonctionne uniquement quand l'entité est un media_player.",
    music_player_color: "Couleur d'accentuation",
    music_show_art: "Afficher la pochette d'album",
    music_show_title: "Afficher le titre de la piste",
    music_show_artist: "Afficher l'artiste",
    music_show_controls: "Afficher les commandes de lecture",
    music_show_power: "Bouton d'alimentation",
    music_show_player_picker: "Sélecteur de lecteur",
    music_compact_layout: "Mise en page compacte (métadonnées en haut à droite)",
    music_compact_show_badge: "Badge EN COURS (mise en page compacte)",
  },
  de: {
    tab_general: "Allgemein",
    tab_alerts: "Warnungen",
    tab_overlay: "Overlay",
    tab_allclear: "Alles OK",
    back: "Zurück",
    all_clear_disabled_help: "Aktiviere 'Alles OK', um die Meldung bei keinen Warnungen zu konfigurieren.",
    tab_layout: "Layout",
    hub_desc_general: "Zyklus, Schlummern und Verlauf",
    hub_desc_layout: "Thema, Kartenhöhe und visuelles Aussehen",
    hub_desc_overlay: "Globales Banner auf allen Dashboards",
    hub_desc_alerts: "Warnbedingungen verwalten",
    hub_desc_allclear: "Nachricht wenn keine Warnungen aktiv sind",
    hub_star_github: "Auf GitHub bewerten",
    hub_report_issue: "Problem melden",
    hub_welcome: "Willkommen! Konfiguriere deine Karte, indem du einen Bereich auswählst.",
    clear_display_mode_label: "Anzeigemodus",
    clear_mode_message: "💬 Benutzerdefinierte Nachricht",
    clear_mode_clock: "🕐 Uhr",
    clear_mode_weather: "🌤 Wetter",
    clear_mode_weather_clock: "🌤🕐 Wetter + Uhr",
    clear_mode_forecast: "📅 Wochenvorhersage",
    clear_mode_weather_forecast: "🌤📅 Wetter + Vorhersage (wechselnd)",
    weather_forecast_interval: "Wechselintervall (Sekunden)",
    weather_forecast_interval_help: "Sekunden zwischen aktuellem Wetter und Vorhersage. Standard: 5",
    clear_weather_entity_label: "Wetter-Entität (weather.*)",
    clear_weather_sensors_title: "Benutzerdefinierte Sensoren (optional)",
    clear_weather_temperature_entity: "Temperatur (lokaler Sensor)",
    clear_weather_humidity_entity: "Luftfeuchtigkeit (lokaler Sensor)",
    clear_weather_temp_high_entity: "Heutige Höchsttemperatur (Sensor)",
    clear_weather_temp_low_entity: "Heutige Tiefsttemperatur (Sensor)",
    clear_weather_aqi_entity: "Luftqualität / PM2.5 (Sensor)",
    clear_weather_extra_title: "Zusätzliche Werte (beliebige Entität)",
    clear_weather_extra_add: "Wert hinzufügen",
    clear_weather_extra_entity: "Entität",
    clear_weather_extra_icon: "Symbol (optional)",
    clear_weather_extra_name: "Bezeichnung (optional)",
    clear_clock_show_date: "Datum anzeigen",
    clear_clock_12h: "12-Stunden-Format (AM/PM)",
    clear_clock_show_seconds: "Sekunden anzeigen",
    clear_forecast_show_date: "Datum in der Vorhersage anzeigen",
    clear_forecast_show_rain: "Regen in der Vorhersage anzeigen",
    clear_clock_size: "Uhrgröße",
    clear_clock_size_help: "1 = normal, 1.5 = 50 % größer, 2 = doppelt. Nur die Uhrzeit, nicht das Datum.",
    clear_clock_date_label: "Datumsposition",
    clear_clock_style_label: "Uhr-Stil",
    clear_clock_colors_title: "Benutzerdefinierte Farben (optional)",
    clear_clock_color: "Farbe der Ziffern",
    clear_clock_date_color: "Farbe des Datums",
    clear_clock_background: "Hintergrundfarbe",
    clear_weather_style_label: "Wetter-Badge-Stil",
    clear_disable_animation: "Wetteranimationen deaktivieren",
    clear_disable_animation_help: "Sonne, Wolken, Sterne und Wettereffekte im Alles-OK-Widget einfrieren.",
    style_default: "Default",
    style_aurora: "🌌 Aurora",
    style_gold: "✨ Gold",
    style_matrix: "🟢 Matrix",
    style_frosted: "🧊 Frosted",
    style_solid: "⬛ Solid",
    style_minimal: "◻ Minimal",
    style_stage:     "🎭 Stage",
    style_split:     "▌▐ Split",
    style_cinematic: "🎬 Cinematic",
    style_wallpanel: "📺 Wallpanel",
    date_position_above: "⬆ Über der Uhrzeit",
    date_position_below: "⬇ Unter der Uhrzeit",
    cycle_interval: "Zyklusintervall (Sekunden)",
    cycle_interval_help: "Sekunden zwischen Warnungen wenn mehrere aktiv sind",
    show_widget_in_cycle: "Wetter/Uhrzeit im Zyklus anzeigen",
    section_all_clear: "Karte 'Alles in Ordnung'",
    section_layout: "Layout & Aussehen",
    section_cycling: "Zyklus & Animation",
    section_snooze: "Schlummern 💤",
    section_history: "Verlauf",
    section_automation: "Automatisierung",
    active_state_entity: "Aktiver Status-Entität",
    active_state_entity_help: "Schreibt on/off in einen input_boolean, wenn dieser Alarm aktiv wird oder sich leert",
    active_state_entity_warning: "⚠️ Funktioniert nur, wenn der Browser-Tab mit diesem Dashboard geöffnet ist (z.B. festes Wandtablet). Wenn der Tab geschlossen wird, wird der Boolean nicht aktualisiert.",
    show_when_clear: "Anzeigen wenn keine Warnung aktiv",
    large_buttons: "Große, immer sichtbare Schaltflächen (💤 und 📋)",
    ha_theme: "An HA-Theme anpassen (kompatibel mit Mushroom und allen globalen Themes)",
    swipe_to_snooze: "Nach links wischen zum Schlummern 💤 (ideal für Mobilgeräte)",
    vertical: "Vertikales Layout (Symbol oben, Text unten, zentriert)",
    text_align_center: "Text zentrieren (nützlich für breites Panel-Layout)",
    card_height: "Feste Kartenhöhe (px)",
    card_height_help: "Sperrt die Höhe, um Layoutverschiebungen beim Wechsel von Alerts zu verhindern. Leer lassen für automatische Höhe.",
    card_height_fill: "Feste Höhe ausfüllen",
    card_height_fill_help: "Streckt den Alert-Block auf die volle Höhe, damit kurze Alerts genauso groß sind wie lange.",
    font_scale: "Schriftskalierung (HD/4K-Displays)",
    font_scale_help: "Vergrößert Text + Icons + Abstände proportional. 1 = normal, 1.5 = 50% größer, 2 = doppelt. Für Wandtablets oder große Fernseher.",
    card_border: "Rahmen und Namen anzeigen",
    card_border_help: "Fügt den Standard-Home-Assistant-Rahmen um die Karte hinzu. Wenn keine Alerts aktiv sind, wird ein Platzhalter mit dem Kartennamen angezeigt, anstatt die Karte vollständig auszublenden.",
    card_background: "Benutzerdefinierter Hintergrund / Transparenz",
    card_background_help: "Aktivieren, um die HA-Themenvariable (--ha-card-background) zu verwenden. CSS-Wert für feste Farbe eingeben, z.B. rgba(0,0,0,0.5).",
    show_snooze_bar: "Schlummern-Reaktivierungsleiste anzeigen 💤",
    show_dismiss_bar: "Ignorierte Warnungsleiste anzeigen 🔕",
    show_snooze_button: "Schlummern-Schaltfläche anzeigen 💤",
    show_history_button: "Verlauf-Schaltfläche anzeigen 📋",
    show_counter: "Alarmzähler anzeigen (1/3)",
    secondary_value_align: "Position des Sekundärwerts",
    secondary_value_align_below: "Unter dem Titel (Standard)",
    secondary_value_align_right: "Rechts vom Titel",
    snooze_default_duration: "Schlummern 💤 Verhalten",
    snooze_default_duration_help: "Dauermenü: Tap auf 💤 öffnet ein Menü zur Auswahl der Dauer. Feste Dauer: Tap auf 💤 schlummert sofort ohne Menü.",
    snooze_option_menu: "Dauermenü anzeigen (wie bisher)",
    snooze_duration: "Schlummerdauer für diese Warnung 💤",
    snooze_duration_help: "Überschreibt die globale Einstellung. Leer = global verwenden.",
    snooze_duration_menu: "Dauermenü",
    snooze_duration_global: "Globale Einstellung verwenden",
    sound_enabled: "Ton bei Erscheinen einer Warnung abspielen",
    sound_enabled_help: "Spielt einen automatisch generierten Ton ab, wenn eine Warnung aktiv wird. Der Ton variiert je nach Kategorie (Kritisch = doppelter hoher Piepton, Warnung = mittlerer Piepton, Info = sanfter Piepton, OK = aufsteigendes Chime). Erfordert Autoplay-Berechtigung im Browser.",
    sound_url: "Benutzerdefinierte Audio-URL (global)",
    sound_url_help: "URL einer .mp3- oder .wav-Datei anstelle des generierten Tons. Leer lassen für den generierten Ton.",
    alert_sound: "Ton für diese Warnung aktiviert",
    alert_sound_url: "Benutzerdefinierte Audio-URL für diese Warnung",
    alert_sound_url_help: "Überschreibt die globale URL. Leer lassen, um die globale zu verwenden.",
    tab_tts: "Text-to-Speech",
    hub_desc_tts: "Warnungen laut vorlesen",
    tts_how_works: "So funktioniert es",
    tts_how_standard: "Standard (Google Home, Sonos, Piper…): Mediaplayer und TTS-Engine wählen. Engine wird automatisch erkannt, wenn nicht angegeben.",
    tts_how_alexa: "Alexa / notify / Mobil: den passenden Notify-Dienst wählen. Die Karte ruft direkt notify.NAME auf — keine TTS-Engine nötig.",
    tts_how_peralert: "Jede Warnung kann TTS mit dem 🗣️ Schalter im Konfigurationsbereich aktivieren und Lautsprecher, Engine oder Notify-Dienst überschreiben.",
    tts_master_toggle: "Text-to-Speech (TTS) aktivieren",
    tts_master_toggle_help: "Hauptschalter. Wenn deaktiviert, liest keine Warnung ihre Nachricht vor, auch wenn TTS für einzelne Warnungen aktiviert ist.",
    section_tts: "🗣️ Text-to-Speech (TTS)",
    tts_entity_global: "Standard-TTS-Lautsprecher (Media Player)",
    tts_entity_global_help: "Mediaplayer, der als Standard-Lautsprecher für alle TTS-Warnungen verwendet wird. Kann pro Warnung überschrieben werden.",
    tts_engine_global: "TTS-Engine (optional)",
    tts_engine_global_help: "TTS-Entität (z.B. tts.piper, tts.home_assistant_cloud). Wird automatisch erkannt, wenn nicht angegeben.",
    tts_notify_service: "Notify-Dienst (Alexa / Mobil)",
    tts_notify_service_help: "Name des Notify-Dienstes statt tts.speak (z.B. alexa_media_echo_kueche). Wenn gesetzt, werden Lautsprecher und Engine ignoriert.",
    tts_notify_type: "Alexa-Benachrichtigungstyp",
    tts_notify_type_tts: "tts (Einzelgerät)",
    tts_notify_type_announce: "announce (Gruppe / Multiroom)",
    alert_tts: "TTS-Sprachansage",
    alert_tts_help: "Wenn die Warnung aktiv wird, wird der Text über den konfigurierten Mediaplayer oder Notify-Dienst vorgelesen.",
    alert_tts_entity: "TTS-Lautsprecher (überschreibt global)",
    alert_tts_engine: "TTS-Engine (überschreibt global)",
    alert_tts_notify_service: "Notify-Dienst (überschreibt global)",
    alert_tts_notify_type: "Benachrichtigungstyp (überschreibt global)",
    alert_tts_message: "Benutzerdefinierter TTS-Text",
    alert_tts_message_help: "Alternativer Text zum Vorlesen. Wenn leer, wird der Warnungstext verwendet.",
    section_push_notify: "📱 Push-Benachrichtigungen",
    push_notify_master_toggle: "Mobile Push-Benachrichtigungen aktivieren",
    push_notify_master_toggle_help: "Hauptschalter. Wenn deaktiviert, sendet keine Warnung eine Push-Benachrichtigung, auch wenn für einzelne Warnungen aktiviert.",
    client_side_warning: "⚠️ Funktioniert nur, wenn ein HA-Dashboard in einem Browser geöffnet ist (Desktop, Wandtablet oder Companion-App im Vordergrund). Für kritische 24/7-Alarme eine serverseitige HA-Automatisierung verwenden.",
    alert_push_notify: "Mobile Push-Benachrichtigung senden",
    alert_push_notify_help: "Wenn diese Warnung aktiv wird, sendet eine Push-Benachrichtigung über den ausgewählten Notify-Dienst.",
    alert_push_notify_title: "Benachrichtigungstitel (Jinja2)",
    alert_push_notify_title_help: "Titel in der Push-Benachrichtigung. Leer lassen für das Standard-Badge-Label der Warnung.",
    alert_push_notify_message: "Benachrichtigungsnachricht (Jinja2)",
    alert_push_notify_message_help: "Nachricht in der Push-Benachrichtigung. Leer lassen für die Warnungsnachricht.",
    alert_push_notify_data: "Payload data (YAML)",
    alert_push_notify_data_help: "Extra payload passed through to the notify service under the data key — enables actions, custom sounds, critical alerts (bypass DND), tag, grouping. String values support {state}/{{ ... }} placeholders.",
    alert_push_notify_service: "Notify-Dienst",
    alert_camera_entity: "Kamera im Overlay",
    alert_camera_entity_help: "Wenn die Warnung ausgelöst wird, zeigt diese Kamera im Overlay-Banner. Nur im Overlay sichtbar, nicht in der Karte.",
    alert_camera_live: "📹 Live-Stream (statt Snapshot)",
    alert_camera_live_help: "Zeigt einen Live-Stream statt eines statischen Snapshots. Benötigt eine Kamera mit Stream-Unterstützung.",
    alert_camera_in_card: "Als Hintergrund in der Warnung anzeigen",
    alert_camera_in_card_help: "Die Kamera erscheint als unscharfer Hintergrund in der Warn-Folie, sichtbar bei jeder Rotation — nicht nur im Overlay.",
    test_mode: "Testmodus",
    test_mode_desc: "Zeigt alle Warnungen als aktiv an, unabhängig von ihren Bedingungen. Die Scroll-Animation ist angehalten — öffne eine Warnung im Editor, um sie sofort auf der Karte anzuzeigen.",
    test_mode_warning: "Denk daran, den Testmodus vor dem Speichern zu deaktivieren!",
    history_max_events: "Verlauf — maximale Ereignisse",
    history_max_events_help: "Zeichnet automatisch jede aktiv werdende Warnung auf. Tap auf 📋 in der Karte zum Anzeigen mit Datum/Uhrzeit. Daten werden im Browser gespeichert.",
    history: "Verlauf",
    history_clear: "Leeren",
    history_empty: "Noch keine Ereignisse aufgezeichnet",
    clear_message: "Nachricht wenn keine Warnungen aktiv",
    clear_badge_label: "Badge-Beschriftung (z.B. 'Alles OK', leer für Standard)",
    clear_icon_label: "'Alles OK'-Symbol (Emoji oder mdi:)",
    clear_icon_color_label: "Symbolfarbe 'Alles OK'",
    clear_icon_size_label: "Symbolgröße 'Alles OK'",
    clear_theme: "Thema für 'Alles in Ordnung'",
    alerts_list: "Konfigurierte Warnungen",
    add_alert: "Warnung hinzufügen",
    add_from_template: "+ Aus Vorlage hinzufügen...",
    alert_entity: "Entität",
    alert_operator: "Bedingung",
    alert_state: "Wert",
    alert_state_help: "z.B. 'on', '80' (numerisch mit > < >= <=). Unterstützt Templates: {{ states('input_number.x') }}",
    current_state: "Aktueller Zustand",
    alert_message: "Anzuzeigende Nachricht",
    alert_name: "Name / Bezeichnung",
    alert_name_placeholder: "z.B. Bewegungssensoren EG",
    alert_name_help: "Optionale Bezeichnung als Präfix der Nachricht (z.B. 'Bewegungssensoren: Flur aktiv'). Nützlich mit entity_filter zur Unterscheidung von Warngruppen.",
    alert_message_help: "Verwende {state} Live-Wert, {name} Name, {entity} Entitäts-ID, {device} Gerätename. Unterstützt auch vollständige HA-Templates: {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Priorität",
    alert_theme: "Thema",
    alert_icon: "Symbol",
    alert_icon_help: "Leer lassen für Theme-Emoji. Eigenes Emoji eingeben. 'HA-Symbol verwenden' aktivieren, um automatisch das MDI-Symbol der Entität anzuzeigen (oder eines auswählen).",
    auto_icon_preview: "Automatisches Symbol von Entität",
    use_ha_icon: "Home Assistant Symbol verwenden (mdi:)",
    use_entity_picture: "Entitätsbild als Symbol verwenden",
    icon_image: "Benutzerdefiniertes Bild (Pfad oder URL)",
    icon_image_help: "/local/-Pfad oder vollständige URL. Z.B.: /local/icons/home.png",
    icon_color: "Symbolfarbe",
    icon_color_help: "CSS-Farbe: z.B. #ff0000, red, var(--error-color). Leer lassen für Themafarbe.",
    accent_color: "Akzentfarbe",
    accent_color_help: "Überschreibt die Rahmen- und Badge-Farbe des Themas. CSS: z.B. #ff0000, red. Leer lassen für Themafarbe.",
    icon_size: "Symbolgröße",
    icon_size_help: "CSS-Wert: z.B. 1.2em, 24px. Leer lassen für Thema-Standard (1.6em).",
    on_change: "Bei JEDER Statusänderung auslösen",
    on_change_help: "Warnung erscheint bei jeder Statusänderung (beliebiger Wert). Zusätzliche AND/OR-Bedingungen werden trotzdem ausgewertet. Ideal für Ereignisse: Zähler, Zeitstempel, Sensoren ohne feste Zustände.",
    trigger_delay: "⏳ Aktivierungsverzögerung (Sekunden)",
    trigger_delay_help: "Warnung erscheint nur, wenn die Bedingung mindestens N Sekunden lang wahr bleibt (wie das 'for:'-Feld in HA-Automatisierungen). Leer lassen für sofortige Auslösung.",
    auto_dismiss_section: "Automatisches Ausblenden",
    auto_dismiss_after: "Automatisch ausblenden nach (Sekunden)",
    auto_dismiss_after_help: "Warnung wird automatisch nach N Sekunden ausgeblendet. Leer lassen, um sie immer anzuzeigen.",
    show_badge: "Badge anzeigen",
    badge_label: "Benutzerdefinierter Badge-Text",
    badge_label_help: "Leer lassen für den Standard-Text des Themas",
    delete: "Löschen",
    duplicate_alert: "Alarm duplizieren",
    disable_alert: "Alarm deaktivieren",
    enable_alert: "Alarm aktivieren",
    alert_disabled: "AUS",
    priority_1: "1 — Kritisch (rot)",
    priority_2: "2 — Warnung (orange)",
    priority_3: "3 — Info (blau)",
    priority_4: "4 — Niedrige Priorität (grau)",
    no_alerts: "Keine Warnungen konfiguriert. Klicken Sie auf 'Warnung hinzufügen'.",
    alert_num: "Warnung",
    collapse: "Schließen",
    expand: "Bearbeiten",
    move_up: "Hoch",
    move_down: "Runter",
    version: "Version",
    op_eq: "= gleich",
    op_ne: "≠ ungleich",
    op_gt: "> größer als",
    op_lt: "< kleiner als",
    op_gte: "≥ größer oder gleich",
    op_lte: "≤ kleiner oder gleich",
    op_contains: "⊃ enthält",
    op_not_contains: "⊅ enthält nicht",
    op_older:        "⏳ älter als (Sek.)",
    op_newer:        "🆕 neuer als (Sek.)",
    cycle_animation: "Übergangsanimation",
    anim_none:    "🚫 Keine — sofortiger Wechsel",
    anim_fold:    "🃏 Fold — 3D-Seitenumbruch",
    anim_slide:   "➡️ Slide — seitlich schieben",
    anim_fade:    "🌫️ Fade — Überblenden",
    anim_flip:    "🔄 Flip — Kartenumdrehen",
    anim_zoom:    "🔍 Zoom — Größenwechsel",
    anim_glitch:  "⚡ Glitch — digitaler Effekt",
    anim_bounce:  "🏀 Bounce — elastischer Sprung",
    anim_swing:   "🎪 Swing — Pendel",
    anim_blur:    "💨 Blur — Weichzeichner",
    anim_split:   "✂️ Split — vertikale Teilung",
    anim_roll:    "🎲 Roll — Rollen",
    anim_curtain: "🎭 Curtain — Theatervorhang",
    mode_entity: "🏷️ Einzelne Entität",
    mode_filter: "🔎 Multi-Entitäts-Filter",
    mode_entity_help: "Überwacht eine einzelne bestimmte Entität.",
    mode_filter_help: "Erzeugt eine separate Warnung für jede Entität, die den aktiven Filtern entspricht.",
    filter_section: "Entitätsfilter",
    entity_filter: "Entitätsfilter (Text)",
    entity_filter_help: "Findet alle Entitäten, deren ID oder Name diesen Text enthält. Unterstützt Wildcard * (z.B. sensor.battery_*_level). Klicke auf die Anzahl für die Vorschau und 'Auswahl umkehren'. Verwende {name}, {entity}, {state}, {device} in der Nachricht.",
    entity_filter_count: "Entitäten gefunden",
    entity_filter_excluded: "ausgeschlossen",
    entity_filter_zero: "Keine Entitäten gefunden",
    entity_filter_exclude_tip: "Entität anklicken zum Ausschließen — erneut klicken zum Einschließen",
    entity_filter_invert: "Auswahl umkehren",
    entity_filter_exclude_label: "Diese Entitäten ausschließen",
    device_class: "Geräteklasse (optional)",
    device_class_help: "z.B. smoke, battery, motion — erstellt eine Warnung pro Entität mit dieser device_class. Alternativ zum Textfilter.",
    label_filter: "HA-Bezeichnungsfilter (optional)",
    label_filter_help: "Nur Entitäten mit dieser HA-Bezeichnung werden einbezogen. Kombinierbar mit Textfilter, device_class und Bereich (UND-Logik).",
    label_filter_exclude: "HA-Bezeichnungen ausschließen (optional)",
    label_filter_exclude_help: "Überspringt Entitäten mit einer dieser Bezeichnungen, auch wenn sie die anderen Filter erfüllen.",
    compact: "Kompaktes Layout",
    compact_help: "Badge oben neben dem Symbol, Meldung in einer eigenen vollen Zeile — praktisch in schmalen Spalten.",
    snooze_menu_dismiss: "„Verwerfen“ zum 💤-Menü hinzufügen",
    snooze_menu_dismiss_help: "Zeigt unten im Schlummer-Menü einen Eintrag Verwerfen: blendet die Warnung aus, bis sich die Entität ändert.",
    area_filter: "HA-Bereichsfilter (optional)",
    area_filter_help: "Nur Entitäten im gewählten Bereich werden einbezogen. Prüft zuerst den Bereich der Entität, dann den des Geräts.",
    alert_attribute: "Attribut (optional)",
    alert_attribute_help: "z.B. battery_level — leer lassen für Entity-Zustand. Unterstützt verschachtelte Pfade: z.B. activity.0.forecast",
    secondary_entity: "Sekundärwert-Entität (optional)",
    secondary_entity_help: "Zeigt den Live-Wert dieser Entität als zusätzliche Zeile unter der Nachricht. Z.B. ein Sensor mit einer Liste offener Zonen.",
    secondary_text: "Statischer Sekundärtext (optional)",
    secondary_text_help: "Fester Text unter der Nachricht. Unterstützt {state}, {name}, {entity}. Kein Sensor-Entity erforderlich.",
    show_filter_name: "Entity-Name anzeigen (aus entity_filter)",
    show_filter_state: "Zustand anzeigen",
    battery_trim_name: "«Battery»-Suffix aus dem Namen entfernen",
    secondary_attribute: "Sekundärwert-Attribut",
    show_secondary_name: "Entity-Name neben dem Wert anzeigen",
    conditions_section: "Zusätzliche Bedingungen",
    conditions_logic: "Logik",
    logic_and: "AND — alle erfüllt",
    logic_or: "OR — mindestens eine erfüllt",
    add_condition: "Bedingung hinzufügen",
    condition_entity: "Bedingungs-Entität",
    condition_attribute: "Bedingungs-Attribut",
    tap_action_section: "Tap-Aktion",
    double_tap_action_section: "Doppeltipp-Aktion",
    hold_action_section: "Halten-Aktion (500ms)",
    clear_tap_action_section: "Tap auf 'Alles in Ordnung'-Karte",
    clear_double_tap_action_section: "Doppeltipp auf 'Alles in Ordnung'-Karte",
    clear_hold_action_section: "Halten auf 'Alles in Ordnung'-Karte (500ms)",
    snooze_action_section: "Schlummern-Aktion 💤 — wird beim Tap auf den Schlummern-Button ausgeführt",
    card_override_section: "Benutzerdefinierte Karte 🃏",
    card_override_help: "Ersetzt das Thema durch eine beliebige native HA-Karte (tile, entity, button…). Verwende 'this.entity_id' als Platzhalter für die Alert-Entität. Leer lassen für das normale Thema.",
    persistent: "Dauerhafter Alarm 🔒",
    persistent_help: "Bleibt sichtbar, auch wenn der Sensor wieder normal ist. ✕ drücken zum Schließen.",
    group_section: "Alarme gruppieren 🗂️",
    group: "Gruppierung aktivieren",
    group_min: "Minimum zum Gruppieren",
    group_min_help: "Mindestanzahl aktiver Entitäten, bevor die Gruppenübersicht angezeigt wird (Standard: 3).",
    group_message: "Gruppennachricht",
    group_message_help: "Verwende {count} für die Anzahl aktiver Alarme und {names} für die Namensliste. Z.B. '{count} Sensoren aktiv'. Unterstützt {{ states('sensor.x') }}.",
    group_secondary_text: "Sekundärer Gruppentext",
    group_secondary_text_help: "Sekundärzeile unter der Gruppennachricht. Unterstützt {count} und {names}. Wenn nicht gesetzt, wird die Namensliste angezeigt.",
    group_expanded_message: "Einzelnachricht (erweitert)",
    group_expanded_message_help: "Nachricht für jede Entität in der erweiterten Ansicht. Verwende {state}, {name}, {entity}, {device}, {area}. Unterstützt {{ states('sensor.x') }}.",
    group_tap_action_section: "Gruppen-Tap-Aktion",
    group_hold_action_section: "Gruppen-Halte-Aktion",
    timer_theme_category: "Timer",
    message_placeholder_hint: "Platzhalter: {name} Entitätsname, {state} Zustand, {entity} Entitäts-ID, {device} Gerätename, {area} Bereich",
    timer_placeholder_hint: "Verwende {timer} in der Nachricht für den Countdown (z.B. 'Deaktiviert für {timer}')",
    action_type: "Aktionstyp",
    action_none: "Keine",
    action_call_service: "Dienst aufrufen",
    action_navigate: "Zur Seite navigieren",
    action_more_info: "Mehr Infos",
    action_url: "URL öffnen",
    action_service: "HA-Dienst",
    action_target: "Ziel-Entität",
    action_service_data: "Zusatzdaten (optionales JSON)",
    action_navigate_path: "Pfad (z.B. /lovelace/home)",
    action_url_path: "Zu öffnende URL",
    action_assist: "Assistent",
    action_dismiss: "Dauerhaft schließen",
    action_undismiss: "Ignorierte wiederherstellen",
    action_dismiss_group: "Ganze Gruppe verwerfen",
    action_pipeline_id: "Pipeline (leer = bevorzugt)",
    action_pipeline_id_help: "ID der Sprach-Pipeline. Leer lassen für die bevorzugte Pipeline.",
    action_start_listening: "Zuhören starten",
    action_confirmation: "Bestätigung anfordern",
    action_confirmation_help: "Zeigt einen \"Sind Sie sicher?\"-Dialog vor der Ausführung der Aktion an. Nützlich für destruktive Vorgänge wie Alarm deaktivieren oder Türen entsperren.",
    action_confirmation_text: "Bestätigungsnachricht (optional)",
    action_confirmation_placeholder: "Möchten Sie diese Aktion wirklich ausführen?",
    delete_item: "Löschen",
    section_overlay: "Overlay-Benachrichtigung 🔔",
    overlay_mode: "Overlay-Banner anzeigen wenn ein Alert ausgelöst wird",
    overlay_mode_help: "Zeigt ein fixiertes Banner oben auf dem Bildschirm an, wenn ein neuer Alert aktiv wird — sichtbar aus jeder Dashboard-Ansicht.",
    overlay_position: "Position",
    overlay_pos_top: "Oben",
    overlay_pos_bottom: "Unten",
    overlay_pos_center: "Mitte",
    overlay_duration: "Dauer (Sekunden, 0 = manuelles Schließen)",
    overlay_duration_help: "Sekunden bis das Banner automatisch verschwindet. 0 = bleibt bis zum manuellen Schließen.",
    overlay_scale: "Bannergröße",
    overlay_scale_help: "Text und Symbol skalieren für bessere Sichtbarkeit aus der Ferne.",
    overlay_how_works: "Das Banner erscheint nur, wenn die Karte nicht auf dem Bildschirm sichtbar ist — in einer anderen Ansicht oder außerhalb des Sichtbereichs. Kein redundantes Banner, wenn der Alert bereits sichtbar ist.",
    overlay_min_priority: "Mindestpriorität für Overlay",
    overlay_min_priority_help: "Zeige den Overlay-Banner nur für Alarme mit Priorität ≤ diesem Wert (1=Kritisch, 2=Warnung, 3=Info, 4=Niedrig). Leer lassen für alle Alarme.",
    overlay_dismissible: "Manuelles Schließen erlauben",
    overlay_dismissible_help: "Wenn aus, verschwindet das Banner weder automatisch noch per Knopf — bleibt bis zur Auflösung. Nützlich für geteilte Dashboards.",
    overlay_rotation: "Zwischen mehreren Alerts rotieren",
    overlay_rotation_help: "Wenn mehrere Alerts gleichzeitig aktiv sind, wechselt das Banner zwischen ihnen mit 1/N-Zähler — wie die Karte.",
    overlay_rotation_interval: "Rotationsintervall (Sekunden)",
    overlay_rotation_interval_help: "Sekunden, die jeder Alert angezeigt wird, bevor zum nächsten gewechselt wird.",
    overlay_layout: "Layout",
    overlay_layout_banner: "Banner (klassisch)",
    overlay_layout_toast: "Toast (kompakte Benachrichtigung)",
    overlay_layout_help: "Der Toast ist eine kompakte, dunkle Benachrichtigung mit farbigem Rahmen, wie auf einem Smartphone oder Computer. Er wirkt am besten in einer Ecke.",
    overlay_pos_top_left: "Oben links",
    overlay_pos_top_right: "Oben rechts",
    overlay_pos_bottom_left: "Unten links",
    overlay_pos_bottom_right: "Unten rechts",
    overlay_appearance: "Darstellung",
    overlay_width: "Breite",
    overlay_height: "Mindesthöhe",
    overlay_margin: "Abstand zum Bildschirmrand",
    overlay_padding: "Innenabstand",
    overlay_border_radius: "Eckenradius",
    overlay_size_help: "Optional. Eine Zahl wird als Pixel gelesen (410), oder eine CSS-Größe wie 26rem oder 90% verwenden. Leer lassen für den Standardwert.",
    overlay_opacity: "Deckkraft des Hintergrunds (%)",
    overlay_opacity_help: "100 = deckend. Bei niedrigeren Werten scheint das Dashboard durch.",
    overlay_ha_theme: "Farben des Home Assistant-Themes verwenden",
    overlay_ha_theme_help: "Das Banner übernimmt die Kartenhintergrund- und Textfarben deines Themes anstelle des farbigen Hintergrunds.",
    overlay_stack: "Mehrere Benachrichtigungen stapeln",
    overlay_stack_help: "Zeigt für jeden aktiven Alert eine Benachrichtigung untereinander an, statt nur eine nach der anderen. Nicht zusammen mit der Rotation verfügbar.",
    overlay_stack_max: "Maximale Anzahl Benachrichtigungen auf dem Bildschirm",
    overlay_tap_action: "Tap führt die Tap-Aktion des Alerts aus",
    overlay_tap_action_help: "Ein Tap auf das Banner führt die Tap-Aktion des Alerts aus (Navigation, URL, Mehr Infos oder Dienstaufruf) und schließt es.",
    overlay_alert_section: "Inhalt des Overlay-Banners",
    overlay_source_name: "Name der Quelle",
    overlay_source_name_help: "Wird anstelle des Badges angezeigt, z.B. der Name der App oder Integration. Templates werden unterstützt.",
    overlay_source_icon: "Icon der Quelle",
    overlay_source_icon_help: "Ein mdi:-Icon oder ein Emoji, das neben dem Namen der Quelle angezeigt wird.",
    overlay_source_logo: "Logo der Quelle (Bild-URL)",
    overlay_source_logo_help: "Kleines Bild neben dem Namen der Quelle, z.B. /local/logo.png. Wird anstelle des Icons der Quelle verwendet.",
    overlay_thumbnail: "Vorschaubild (Bild-URL oder Template)",
    overlay_thumbnail_help: "Bild, das links im Banner anstelle des Icons angezeigt wird: ein Poster, ein Cover, ein Schnappschuss. Akzeptiert eine URL, einen /local/-Pfad oder ein Template, das eines davon zurückgibt.",
    overlay_thumbnail_width: "Breite des Vorschaubilds",
    overlay_thumbnail_height: "Höhe des Vorschaubilds",
    alert_overlay: "Im Overlay anzeigen",
    alert_overlay_help: "Deaktivieren, um diesen Alarm vom Overlay-Banner auszuschließen. Er bleibt in der normalen Karte sichtbar.",
    disable_animation: "Animationen deaktivieren 🎬",
    disable_animation_help: "Deaktiviert alle Umgebungsanimationen (Pulsieren, Blinken, Icon-Schwingen, Wettereffekte) für alle Alarme. Zyklusübergänge und Ticker-Scrolling werden nicht beeinflusst.",
    disable_animation_alert_help: "Deaktiviert Umgebungsanimationen für diesen einzelnen Alarm (Pulsieren, Blinken, Icon-Schwingen). Überschreibt die globale Einstellung.",
    visible_to_section: "👤 Benutzersichtbarkeit",
    visible_to_label: "Sichtbar für",
    visible_to_all: "Alle (Standard)",
    visible_to_admin: "Nur Administratoren",
    visible_to_non_admin: "Nur Nicht-Admins",
    visible_to_custom: "Bestimmte Benutzer...",
    visible_to_help: "Filtert diese Benachrichtigung nach HA-Benutzertyp. Mit 'Bestimmte Benutzer' einen Namen oder kommagetrennte Liste eingeben.",
    visible_to_users_label: "Benutzernamen (kommagetrennt)",
    visible_to_loading: "Benutzer werden geladen...",
    time_range_section: "🕐 Aktivierungszeitbereich",
    time_range_from: "Von (HH:MM)",
    time_range_to: "Bis (HH:MM)",
    time_range_help: "Zeigt diese Benachrichtigung nur im angegebenen Zeitfenster. Unterstützt Mitternachtsübergang (z.B. 22:00–06:00). Leer lassen für keine Einschränkung.",
    music_player_controls: "Musikplayer-Steuerung",
    music_player_controls_help: "Zeigt Play/Pause, Vorheriges, Nächstes und Stumm mit Albumcover als Hintergrund. Funktioniert nur wenn die Entität ein media_player ist.",
    music_player_color: "Akzentfarbe",
    music_show_art: "Albumcover anzeigen",
    music_show_title: "Titel anzeigen",
    music_show_artist: "Interpret anzeigen",
    music_show_controls: "Wiedergabesteuerung anzeigen",
    music_show_power: "Ausschalttaste",
    music_show_player_picker: "Player-Auswahl",
    music_compact_layout: "Kompaktes Layout (Metadaten oben rechts)",
    music_compact_show_badge: "NOW PLAYING-Badge (Kompaktlayout)",
  },
  nl: {
    tab_general: "Algemeen",
    tab_alerts: "Meldingen",
    tab_overlay: "Overlay",
    tab_allclear: "Alles Oké",
    back: "Terug",
    all_clear_disabled_help: "Schakel 'Alles Oké' in om de melding bij geen actieve alarmen in te stellen.",
    tab_layout: "Lay-out",
    hub_desc_general: "Cyclus, sluimer en geschiedenis",
    hub_desc_layout: "Thema, kaardhoogte en visueel uiterlijk",
    hub_desc_overlay: "Globale banner op alle dashboards",
    hub_desc_alerts: "Beheer meldingsvoorwaarden",
    hub_desc_allclear: "Bericht wanneer er geen meldingen actief zijn",
    hub_star_github: "Ster op GitHub",
    hub_report_issue: "Probleem melden",
    hub_welcome: "Welkom! Configureer je kaart door een sectie hieronder te selecteren.",
    clear_display_mode_label: "Weergavemodus",
    clear_mode_message: "💬 Aangepast bericht",
    clear_mode_clock: "🕐 Klok",
    clear_mode_weather: "🌤 Weer",
    clear_mode_weather_clock: "🌤🕐 Weer + Klok",
    clear_mode_forecast: "📅 Weekvoorspelling",
    clear_mode_weather_forecast: "🌤📅 Weer + Voorspelling (afwisselend)",
    weather_forecast_interval: "Wisselinterval (seconden)",
    weather_forecast_interval_help: "Seconden tussen huidig weer en weekverwachting. Standaard: 5",
    clear_weather_entity_label: "Weerentiteit (weather.*)",
    clear_weather_sensors_title: "Aangepaste sensoren (optioneel)",
    clear_weather_temperature_entity: "Temperatuur (lokale sensor)",
    clear_weather_humidity_entity: "Luchtvochtigheid (lokale sensor)",
    clear_weather_temp_high_entity: "Hoogste temperatuur vandaag (sensor)",
    clear_weather_temp_low_entity: "Laagste temperatuur vandaag (sensor)",
    clear_weather_aqi_entity: "Luchtkwaliteit / PM2.5 (sensor)",
    clear_weather_extra_title: "Extra waarden (elke entiteit)",
    clear_weather_extra_add: "Waarde toevoegen",
    clear_weather_extra_entity: "Entiteit",
    clear_weather_extra_icon: "Pictogram (optioneel)",
    clear_weather_extra_name: "Label (optioneel)",
    clear_clock_show_date: "Datum weergeven",
    clear_clock_12h: "12-uursformaat (AM/PM)",
    clear_clock_show_seconds: "Seconden tonen",
    clear_forecast_show_date: "Datum tonen in de voorspelling",
    clear_forecast_show_rain: "Regen tonen in de voorspelling",
    clear_clock_size: "Klokgrootte",
    clear_clock_size_help: "1 = normaal, 1.5 = 50% groter, 2 = dubbel. Alleen de tijd, niet de datum.",
    clear_clock_date_label: "Datumpositie",
    clear_clock_style_label: "Klokstijl",
    clear_clock_colors_title: "Aangepaste kleuren (optioneel)",
    clear_clock_color: "Kleur van de cijfers",
    clear_clock_date_color: "Kleur van de datum",
    clear_clock_background: "Achtergrondkleur",
    clear_weather_style_label: "Weer badge stijl",
    clear_disable_animation: "Weeranimaties uitschakelen",
    clear_disable_animation_help: "Bevriest zon, wolken, sterren en weereffecten in de Alles OK-widget.",
    style_default: "Default",
    style_aurora: "🌌 Aurora",
    style_gold: "✨ Gold",
    style_matrix: "🟢 Matrix",
    style_frosted: "🧊 Frosted",
    style_solid: "⬛ Solid",
    style_minimal: "◻ Minimal",
    style_stage:     "🎭 Stage",
    style_split:     "▌▐ Split",
    style_cinematic: "🎬 Cinematic",
    style_wallpanel: "📺 Wallpanel",
    date_position_above: "⬆ Boven de tijd",
    date_position_below: "⬇ Onder de tijd",
    cycle_interval: "Cyclusinterval (seconden)",
    cycle_interval_help: "Seconden tussen meldingen wanneer meerdere actief zijn",
    show_widget_in_cycle: "Weer/tijd weergeven in cyclus",
    section_all_clear: "Kaart 'alles in orde'",
    section_layout: "Lay-out & Uiterlijk",
    section_cycling: "Cyclus & Animatie",
    section_snooze: "Sluimer 💤",
    section_history: "Geschiedenis",
    section_automation: "Automatisering",
    active_state_entity: "Actieve status entiteit",
    active_state_entity_help: "Schrijft on/off naar een input_boolean wanneer deze melding actief wordt of verdwijnt",
    active_state_entity_warning: "⚠️ Werkt alleen als het browsertabblad met dit dashboard open is (bijv. vaste tablet). Als het tabblad gesloten is, wordt de boolean niet bijgewerkt.",
    show_when_clear: "Tonen wanneer geen meldingen actief zijn",
    large_buttons: "Grote, altijd zichtbare knoppen (💤 en 📋)",
    ha_theme: "Aanpassen aan HA-thema (compatibel met Mushroom en alle globale thema's)",
    swipe_to_snooze: "Veeg naar links om te sluimeren 💤 (ideaal voor mobiel)",
    vertical: "Verticale lay-out (icoon boven, tekst onder, gecentreerd)",
    text_align_center: "Tekst centreren (handig voor breed Panel-layout)",
    card_height: "Vaste kaarthoogte (px)",
    card_height_help: "Vergrendelt de hoogte om lay-outverschuivingen bij wisselende meldingen te voorkomen. Leeg laten voor automatische hoogte.",
    card_height_fill: "Vaste hoogte vullen",
    card_height_fill_help: "Rekt het meldingsblok uit over de volledige hoogte, zodat korte meldingen even groot zijn als lange.",
    font_scale: "Font scale (for HD/4K displays)",
    font_scale_help: "Zooms text + icons + padding proportionally. 1 = normal, 1.5 = 50% larger, 2 = double. Use for wall panels or large TVs. You may need to bump grid_options.rows.",
    card_border: "Toon rand en naam",
    card_border_help: "Voegt de standaard Home Assistant rand toe rond de kaart. Wanneer er geen meldingen actief zijn, wordt een tijdelijke aanduiding met de kaartnaam weergegeven in plaats van de kaart volledig te verbergen.",
    card_background: "Aangepaste achtergrond / transparantie",
    card_background_help: "Inschakelen om de HA-themavariabele (--ha-card-background) te gebruiken. Voer een CSS-waarde in voor een vaste kleur, bijv. rgba(0,0,0,0.5).",
    show_snooze_bar: "Sluimer-reactiveringsbalk weergeven 💤",
    show_dismiss_bar: "Genegeerde meldingenbalk weergeven 🔕",
    show_snooze_button: "Sluimerknop weergeven 💤",
    show_history_button: "Geschiedenisknop weergeven 📋",
    show_counter: "Meldingsteller weergeven (1/3)",
    secondary_value_align: "Positie secundaire waarde",
    secondary_value_align_below: "Onder de titel (standaard)",
    secondary_value_align_right: "Rechts van de titel",
    snooze_default_duration: "Sluimer 💤 gedrag",
    snooze_default_duration_help: "Duurmenu: tik op 💤 opent een menu om de duur te kiezen. Vaste duur: tik op 💤 sluimert direct zonder menu.",
    snooze_option_menu: "Duurmenu tonen (zoals voorheen)",
    snooze_duration: "Sluimerduur voor deze melding 💤",
    snooze_duration_help: "Overschrijft de globale instelling. Leeg = globaal gebruiken.",
    snooze_duration_menu: "Duurmenu",
    snooze_duration_global: "Globale instelling gebruiken",
    sound_enabled: "Geluid afspelen bij het verschijnen van een melding",
    sound_enabled_help: "Speelt een automatisch gegenereerde toon af wanneer een melding actief wordt. De toon varieert per categorie (Kritiek = dubbele hoge piep, Waarschuwing = middelhoge piep, Info = zachte piep, OK = klim-chime). Vereist autoplay-toestemming in de browser.",
    sound_url: "Aangepaste audio-URL (globaal)",
    sound_url_help: "URL van een .mp3- of .wav-bestand in plaats van de gegenereerde toon. Leeg laten voor de gegenereerde toon.",
    alert_sound: "Geluid ingeschakeld voor deze melding",
    alert_sound_url: "Aangepaste audio-URL voor deze melding",
    alert_sound_url_help: "Overschrijft de globale URL. Leeg laten om de globale te gebruiken.",
    tab_tts: "Tekst-naar-spraak",
    hub_desc_tts: "Meldingen hardop voorlezen",
    tts_how_works: "Hoe het werkt",
    tts_how_standard: "Standaard (Google Home, Sonos, Piper…): kies een mediaspeler en een TTS-engine. De engine wordt automatisch gedetecteerd als niet ingesteld.",
    tts_how_alexa: "Alexa / notify / mobiel: kies de bijbehorende notify-service. De kaart roept notify.NAAM rechtstreeks aan — geen TTS-engine nodig.",
    tts_how_peralert: "Elke melding kan TTS inschakelen via de 🗣️ schakelaar in het configuratiepaneel en luidspreker, engine of notify-service overschrijven.",
    tts_master_toggle: "Tekst-naar-spraak (TTS) inschakelen",
    tts_master_toggle_help: "Hoofdschakelaar. Als uitgeschakeld, leest geen melding haar bericht hardop voor, ook als TTS is ingeschakeld op afzonderlijke meldingen.",
    section_tts: "🗣️ Tekst-naar-spraak (TTS)",
    tts_entity_global: "Standaard TTS-luidspreker (media player)",
    tts_entity_global_help: "Mediaspeler die als standaardluidspreker wordt gebruikt voor alle TTS-meldingen. Kan per melding worden overschreven.",
    tts_engine_global: "TTS-engine (optioneel)",
    tts_engine_global_help: "TTS-entiteit (bijv. tts.piper, tts.home_assistant_cloud). Automatisch gedetecteerd als niet ingesteld.",
    tts_notify_service: "Notify-service (Alexa / mobiel)",
    tts_notify_service_help: "Naam van de notify-service in plaats van tts.speak (bijv. alexa_media_echo_keuken). Als ingesteld, worden luidspreker en engine genegeerd.",
    tts_notify_type: "Alexa meldingstype",
    tts_notify_type_tts: "tts (enkel apparaat)",
    tts_notify_type_announce: "announce (groep / multiroom)",
    alert_tts: "TTS-spraakmelding",
    alert_tts_help: "Wanneer de melding actief wordt, wordt de tekst hardop gelezen via de geconfigureerde mediaspeler of notify-service.",
    alert_tts_entity: "TTS-luidspreker (overschrijft globaal)",
    alert_tts_engine: "TTS-engine (overschrijft globaal)",
    alert_tts_notify_service: "Notify-service (overschrijft globaal)",
    alert_tts_notify_type: "Meldingstype (overschrijft globaal)",
    alert_tts_message: "Aangepaste TTS-tekst",
    alert_tts_message_help: "Alternatieve tekst om voor te lezen. Als leeg, wordt de meldingstekst gebruikt.",
    section_push_notify: "📱 Push-meldingen",
    push_notify_master_toggle: "Mobiele push-meldingen inschakelen",
    push_notify_master_toggle_help: "Hoofdschakelaar. Als uitgeschakeld, stuurt geen melding een push-notificatie, ook als het per melding is ingeschakeld.",
    client_side_warning: "⚠️ Werkt alleen als een HA-dashboard open is in een browser (desktop, vaste tablet, of Companion-app op de voorgrond). Voor kritieke 24/7 meldingen gebruik een server-side HA-automatisering.",
    alert_push_notify: "Mobiele push-melding versturen",
    alert_push_notify_help: "Wanneer deze melding activeert, stuurt een push-melding via de geselecteerde notify-service.",
    alert_push_notify_title: "Meldingstitel (Jinja2)",
    alert_push_notify_title_help: "Titel in de push-melding. Leeg laten voor het standaard badge-label van de melding.",
    alert_push_notify_message: "Meldingsbericht (Jinja2)",
    alert_push_notify_message_help: "Bericht in de push-melding. Leeg laten voor het meldingsbericht.",
    alert_push_notify_data: "Payload data (YAML)",
    alert_push_notify_data_help: "Extra payload passed through to the notify service under the data key — enables actions, custom sounds, critical alerts (bypass DND), tag, grouping. String values support {state}/{{ ... }} placeholders.",
    alert_push_notify_service: "Notify-service",
    alert_camera_entity: "Camera in overlay",
    alert_camera_entity_help: "Wanneer de melding activeert, toont deze camera in de overlay banner. Alleen zichtbaar in de overlay, niet in de kaart.",
    alert_camera_live: "📹 Live stream (in plaats van snapshot)",
    alert_camera_live_help: "Toont een live stream in plaats van een statische snapshot. Vereist een camera met streamondersteuning.",
    alert_camera_in_card: "Tonen als achtergrond in de melding",
    alert_camera_in_card_help: "De camera verschijnt als wazige achtergrond in de meldingsdia, zichtbaar bij elke rotatie — niet alleen in de overlay.",
    test_mode:"Testmodus",
    test_mode_desc: "Toont alle meldingen als actief, ongeacht hun voorwaarden. De scroll-animatie is gepauzeerd — open een melding in de editor om deze direct op de kaart te zien.",
    test_mode_warning: "Vergeet niet de testmodus uit te schakelen voor het opslaan!",
    history_max_events: "Geschiedenis — maximale gebeurtenissen",
    history_max_events_help: "Registreert automatisch elke melding die actief wordt. Tik op 📋 op de kaart voor de geschiedenis met datum/tijd. Gegevens worden opgeslagen in de browser.",
    history: "Geschiedenis",
    history_clear: "Wissen",
    history_empty: "Nog geen gebeurtenissen opgeslagen",
    clear_message: "Bericht wanneer geen meldingen actief",
    clear_badge_label: "Badge-label (bijv. 'Alles OK', leeg voor standaard)",
    clear_icon_label: "'Alles OK'-pictogram (emoji of mdi:)",
    clear_icon_color_label: "Pictogramkleur 'Alles OK'",
    clear_icon_size_label: "Pictogramgrootte 'Alles OK'",
    clear_theme: "Thema voor 'alles in orde'",
    alerts_list: "Geconfigureerde meldingen",
    add_alert: "Melding toevoegen",
    add_from_template: "+ Toevoegen vanuit sjabloon...",
    alert_entity: "Entiteit",
    alert_operator: "Conditie",
    alert_state: "Waarde",
    alert_state_help: "bijv. 'on', '80' (numeriek met > < >= <=). Ondersteunt templates: {{ states('input_number.x') }}",
    current_state: "Huidige toestand",
    alert_message: "Te tonen bericht",
    alert_name: "Naam / Label",
    alert_name_placeholder: "bijv. Bewegingssensoren verdieping",
    alert_name_help: "Optioneel label als prefix van het bericht (bijv. 'Bewegingssensoren: gang actief'). Handig met entity_filter om alertgroepen te onderscheiden.",
    alert_message_help: "Gebruik {state} live waarde, {name} naam, {entity} entiteits-ID, {device} apparaatnaam. Ondersteunt ook volledige HA-templates: {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Prioriteit",
    alert_theme: "Thema",
    alert_icon: "Pictogram",
    alert_icon_help: "Leeg laten voor thema-emoji. Eigen emoji invoeren. 'HA-pictogram gebruiken' inschakelen om automatisch het MDI-pictogram van de entiteit te tonen (of er een kiezen).",
    auto_icon_preview: "Automatisch pictogram van entiteit",
    use_ha_icon: "Home Assistant pictogram gebruiken (mdi:)",
    use_entity_picture: "Entiteitsafbeelding als pictogram gebruiken",
    icon_image: "Aangepaste afbeelding (pad of URL)",
    icon_image_help: "/local/-pad of volledige URL. Bijv.: /local/icons/home.png",
    icon_color: "Pictogramkleur",
    icon_color_help: "CSS-kleur: bijv. #ff0000, red, var(--error-color). Leeg laten voor themakleur.",
    accent_color: "Accentkleur",
    accent_color_help: "Overschrijft de rand- en badgekleur van het thema. CSS: bijv. #ff0000, red. Leeg laten voor themakleur.",
    icon_size: "Pictogramgrootte",
    icon_size_help: "CSS-waarde: bijv. 1.2em, 24px. Leeg laten voor thema-standaard (1.6em).",
    on_change: "Activeren bij ELKE statuswijziging",
    on_change_help: "Melding verschijnt bij elke statuswijziging (willekeurige waarde). Extra AND/OR-voorwaarden worden nog steeds geëvalueerd. Ideaal voor gebeurtenissen: tellers, tijdstempels, sensoren zonder vaste toestanden.",
    trigger_delay: "⏳ Activeringsvertraging (seconden)",
    trigger_delay_help: "Melding verschijnt alleen als de voorwaarde minstens N seconden waar blijft (zoals het 'for:'-veld in HA-automatiseringen). Leeg laten om direct te activeren.",
    auto_dismiss_section: "Automatisch verbergen",
    auto_dismiss_after: "Automatisch verbergen na (seconden)",
    auto_dismiss_after_help: "Melding verdwijnt automatisch na N seconden. Leeg laten om altijd zichtbaar te blijven.",
    show_badge: "Badge weergeven",
    badge_label: "Aangepaste badge-tekst",
    badge_label_help: "Leeg laten voor de standaardtekst van het thema",
    delete: "Verwijderen",
    duplicate_alert: "Melding dupliceren",
    disable_alert: "Melding uitschakelen",
    enable_alert: "Melding inschakelen",
    alert_disabled: "UIT",
    priority_1: "1 — Kritiek (rood)",
    priority_2: "2 — Waarschuwing (oranje)",
    priority_3: "3 — Info (blauw)",
    priority_4: "4 — Lage prioriteit (grijs)",
    no_alerts: "Geen meldingen geconfigureerd. Klik op 'Melding toevoegen' om te beginnen.",
    alert_num: "Melding",
    collapse: "Sluiten",
    expand: "Bewerken",
    move_up: "Omhoog",
    move_down: "Omlaag",
    version: "Versie",
    op_eq: "= gelijk aan",
    op_ne: "≠ niet gelijk aan",
    op_gt: "> groter dan",
    op_lt: "< kleiner dan",
    op_gte: "≥ groter of gelijk",
    op_lte: "≤ kleiner of gelijk",
    op_contains: "⊃ bevat",
    op_not_contains: "⊅ bevat niet",
    op_older:        "⏳ ouder dan (sec)",
    op_newer:        "🆕 nieuwer dan (sec)",
    cycle_animation: "Overgangsanimatie",
    anim_none:    "🚫 Geen — direct wisselen",
    anim_fold:    "🃏 Fold — 3D-paginavouw",
    anim_slide:   "➡️ Slide — horizontaal schuiven",
    anim_fade:    "🌫️ Fade — vervagen",
    anim_flip:    "🔄 Flip — kaartomdraaien",
    anim_zoom:    "🔍 Zoom — schaal",
    anim_glitch:  "⚡ Glitch — digitaal effect",
    anim_bounce:  "🏀 Bounce — elastisch stuiten",
    anim_swing:   "🎪 Swing — slinger",
    anim_blur:    "💨 Blur — wazig",
    anim_split:   "✂️ Split — verticale splitsing",
    anim_roll:    "🎲 Roll — rollen",
    anim_curtain: "🎭 Curtain — theatergordijn",
    mode_entity: "🏷️ Enkele entiteit",
    mode_filter: "🔎 Multi-entiteitsfilter",
    mode_entity_help: "Bewaakt één specifieke entiteit.",
    mode_filter_help: "Genereert een aparte melding voor elke entiteit die overeenkomt met de actieve filters.",
    filter_section: "Entiteitsfilters",
    entity_filter: "Entiteitsfilter (tekst)",
    entity_filter_help: "Vindt alle entiteiten waarvan het ID of de naam deze tekst bevat. Ondersteunt wildcard * (bijv. sensor.battery_*_level). Klik op het aantal voor de voorvertoning en 'Selectie omdraaien'. Gebruik {name}, {entity}, {state}, {device} in het bericht.",
    entity_filter_count: "entiteiten gevonden",
    entity_filter_excluded: "uitgesloten",
    entity_filter_zero: "Geen entiteiten gevonden",
    entity_filter_exclude_tip: "Klik op een entiteit om het uit te sluiten — klik opnieuw om het in te sluiten",
    entity_filter_invert: "Selectie omdraaien",
    entity_filter_exclude_label: "Deze entiteiten uitsluiten",
    device_class: "Apparaatklasse (optioneel)",
    device_class_help: "bijv. smoke, battery, motion — maakt één melding per entiteit met deze device_class. Alternatief voor het tekstfilter.",
    label_filter: "HA-labelfilter (optioneel)",
    label_filter_help: "Alleen entiteiten met dit HA-label worden meegenomen. Combineerbaar met tekstfilter, device_class en gebied (EN-logica).",
    label_filter_exclude: "HA-labels uitsluiten (optioneel)",
    label_filter_exclude_help: "Slaat entiteiten met een van deze labels over, ook als ze aan de andere filters voldoen.",
    compact: "Compacte indeling",
    compact_help: "Badge bovenaan naast het pictogram en het bericht op een eigen volle regel — handig in smalle kolommen.",
    snooze_menu_dismiss: "“Negeren” toevoegen aan het 💤-menu",
    snooze_menu_dismiss_help: "Toont onderaan het sluimermenu een item Negeren: verbergt de melding tot de entiteit verandert.",
    area_filter: "HA-gebiedfilter (optioneel)",
    area_filter_help: "Alleen entiteiten in het geselecteerde gebied worden meegenomen. Controleert eerst het gebied van de entiteit, dan dat van het apparaat.",
    alert_attribute: "Attribuut (optioneel)",
    alert_attribute_help: "bijv. battery_level — leeg laten voor entiteitstoestand. Ondersteunt geneste paden: bijv. activity.0.forecast",
    secondary_entity: "Secundaire waarde-entiteit (optioneel)",
    secondary_entity_help: "Toont de live waarde van deze entiteit als extra regel onder het bericht. Bijv. een sensor met een lijst van open zones.",
    secondary_text: "Statische secundaire tekst (optioneel)",
    secondary_text_help: "Vaste tekst onder het bericht. Ondersteunt {state}, {name}, {entity}. Geen sensor-entiteit vereist.",
    show_filter_name: "Entiteitsnaam weergeven (uit entity_filter)",
    show_filter_state: "Status weergeven",
    battery_trim_name: "«Battery»-achtervoegsel uit naam verwijderen",
    secondary_attribute: "Secundaire waarde-attribuut",
    show_secondary_name: "Entiteitsnaam naast waarde weergeven",
    conditions_section: "Extra voorwaarden",
    conditions_logic: "Logica",
    logic_and: "AND — alle moeten kloppen",
    logic_or: "OR — minimaal één moet kloppen",
    add_condition: "Voorwaarde toevoegen",
    condition_entity: "Voorwaarde-entiteit",
    condition_attribute: "Voorwaarde-attribuut",
    tap_action_section: "Tik-actie",
    double_tap_action_section: "Dubbel tik-actie",
    hold_action_section: "Houd-actie (500ms)",
    clear_tap_action_section: "Tikken op 'alles in orde'-kaart",
    clear_double_tap_action_section: "Dubbel tikken op 'alles in orde'-kaart",
    clear_hold_action_section: "Vasthouden op 'alles in orde'-kaart (500ms)",
    snooze_action_section: "Sluimer-actie 💤 — uitgevoerd bij tik op de sluimer-knop",
    card_override_section: "Aangepaste kaart 🃏",
    card_override_help: "Vervangt het thema door een willekeurige native HA-kaart (tile, entity, button…). Gebruik 'this.entity_id' als plaatshouder voor de alert-entiteit. Leeg laten voor het normale thema.",
    persistent: "Aanhoudend alarm 🔒",
    persistent_help: "Blijft zichtbaar zelfs na herstel van de sensor. Druk op ✕ om te verwijderen.",
    group_section: "Meldingen groeperen 🗂️",
    group: "Groepering inschakelen",
    group_min: "Minimum om te groeperen",
    group_min_help: "Minimaal aantal actieve entiteiten voordat de groepsamenvatting wordt weergegeven (standaard: 3).",
    group_message: "Groepsbericht",
    group_message_help: "Gebruik {count} voor het aantal actieve meldingen en {names} voor de namenlijst. Bijv. '{count} sensoren actief'. Ondersteunt {{ states('sensor.x') }}.",
    group_secondary_text: "Secundaire groepstekst",
    group_secondary_text_help: "Secundaire regel onder het groepsbericht. Ondersteunt {count} en {names}. Indien niet ingesteld, wordt de namenlijst weergegeven.",
    group_expanded_message: "Individueel bericht (uitgevouwen)",
    group_expanded_message_help: "Bericht voor elke entiteit in uitgevouwen weergave. Gebruik {state}, {name}, {entity}, {device}, {area}. Ondersteunt {{ states('sensor.x') }}.",
    group_tap_action_section: "Groepstik-actie",
    group_hold_action_section: "Groeps-houd-actie",
    timer_theme_category: "Timer",
    message_placeholder_hint: "Plaatshouders: {name} entiteitsnaam, {state} toestand, {entity} entiteits-ID, {device} apparaatnaam, {area} ruimte",
    timer_placeholder_hint: "Gebruik {timer} in het bericht voor de countdown (bijv. 'Uitgeschakeld voor {timer}')",
    action_type: "Actietype",
    action_none: "Geen",
    action_call_service: "Dienst aanroepen",
    action_navigate: "Navigeer naar pagina",
    action_more_info: "Meer info",
    action_url: "URL openen",
    action_service: "HA-dienst",
    action_target: "Doelentiteit",
    action_service_data: "Extra gegevens (optionele JSON)",
    action_navigate_path: "Pad (bijv. /lovelace/home)",
    action_url_path: "Te openen URL",
    action_assist: "Assistent",
    action_dismiss: "Definitief sluiten",
    action_undismiss: "Genegeerde herstellen",
    action_dismiss_group: "Hele groep negeren",
    action_pipeline_id: "Pipeline (leeg = voorkeur)",
    action_pipeline_id_help: "ID van de spraakpipeline. Leeg laten voor de standaard pipeline.",
    action_start_listening: "Begin met luisteren",
    action_confirmation: "Vraag bevestiging",
    action_confirmation_help: "Toont een \"Weet je het zeker?\"-dialoogvenster voor het uitvoeren van de actie. Nuttig voor destructieve bewerkingen zoals het uitschakelen van een alarm of het ontgrendelen van deuren.",
    action_confirmation_text: "Bevestigingsbericht (optioneel)",
    action_confirmation_placeholder: "Weet je zeker dat je deze actie wilt uitvoeren?",
    delete_item: "Verwijderen",
    section_overlay: "Overlay-melding 🔔",
    overlay_mode: "Toon overlay-banner wanneer een melding activeert",
    overlay_mode_help: "Toont een vast banner bovenaan het scherm wanneer een nieuwe melding actief wordt — zichtbaar vanuit elke dashboardweergave.",
    overlay_position: "Positie",
    overlay_pos_top: "Bovenaan",
    overlay_pos_bottom: "Onderaan",
    overlay_pos_center: "Midden",
    overlay_duration: "Duur (seconden, 0 = handmatig sluiten)",
    overlay_duration_help: "Seconden voordat het banner automatisch verdwijnt. 0 = blijft tot handmatig sluiten.",
    overlay_scale: "Bannergrootte",
    overlay_scale_help: "Tekst en icoon schalen voor betere zichtbaarheid op afstand.",
    overlay_how_works: "Het banner verschijnt alleen wanneer de kaart niet zichtbaar is op het scherm — op een andere weergave of buiten het zichtbare gebied. Geen redundant banner als de melding al zichtbaar is.",
    overlay_min_priority: "Minimale prioriteit voor overlay",
    overlay_min_priority_help: "Toon de overlay-banner alleen voor meldingen met prioriteit ≤ deze waarde (1=Kritiek, 2=Waarschuwing, 3=Info, 4=Laag). Leeg laten voor alle meldingen.",
    overlay_dismissible: "Handmatig sluiten toestaan",
    overlay_dismissible_help: "Als uit, verdwijnt het banner nooit automatisch of met de knop — blijft tot de voorwaarde opgelost is. Nuttig voor gedeelde dashboards.",
    overlay_rotation: "Wissel tussen meerdere meldingen",
    overlay_rotation_help: "Wanneer meerdere meldingen tegelijk actief zijn, laat het banner ze afwisselend zien met 1/N-teller — zoals de kaart.",
    overlay_rotation_interval: "Rotatie-interval (seconden)",
    overlay_rotation_interval_help: "Seconden dat elke melding getoond wordt voordat naar de volgende wordt overgeschakeld.",
    overlay_layout: "Indeling",
    overlay_layout_banner: "Banner (klassiek)",
    overlay_layout_toast: "Toast (compacte melding)",
    overlay_layout_help: "De Toast is een compacte, donkere melding met een gekleurde rand, zoals op een telefoon of computer. Hij komt het best tot zijn recht in een hoek.",
    overlay_pos_top_left: "Linksboven",
    overlay_pos_top_right: "Rechtsboven",
    overlay_pos_bottom_left: "Linksonder",
    overlay_pos_bottom_right: "Rechtsonder",
    overlay_appearance: "Weergave",
    overlay_width: "Breedte",
    overlay_height: "Minimale hoogte",
    overlay_margin: "Afstand tot de schermrand",
    overlay_padding: "Binnenmarge",
    overlay_border_radius: "Hoekradius",
    overlay_size_help: "Optioneel. Een getal wordt gelezen als pixels (410), of gebruik een CSS-maat zoals 26rem of 90%. Leeg laten voor de standaardwaarde.",
    overlay_opacity: "Dekking van de achtergrond (%)",
    overlay_opacity_help: "100 = volledig dekkend. Bij lagere waarden schijnt het dashboard erdoorheen.",
    overlay_ha_theme: "Kleuren van het Home Assistant-thema gebruiken",
    overlay_ha_theme_help: "De banner neemt de kaartachtergrond- en tekstkleuren van je thema over in plaats van de gekleurde achtergrond.",
    overlay_stack: "Meerdere meldingen stapelen",
    overlay_stack_help: "Toont voor elke actieve melding een notificatie, onder elkaar, in plaats van één tegelijk. Niet beschikbaar in combinatie met wisselen.",
    overlay_stack_max: "Maximaal aantal notificaties op het scherm",
    overlay_tap_action: "Tikken voert de tik-actie van de melding uit",
    overlay_tap_action_help: "Tikken op de banner voert de tik-actie van de melding uit (navigeren, URL, meer info of dienst aanroepen) en sluit hem.",
    overlay_alert_section: "Inhoud van de overlay-banner",
    overlay_source_name: "Naam van de bron",
    overlay_source_name_help: "Wordt getoond in plaats van de badge, bijv. de naam van de app of integratie. Templates worden ondersteund.",
    overlay_source_icon: "Pictogram van de bron",
    overlay_source_icon_help: "Een mdi:-pictogram of een emoji naast de naam van de bron.",
    overlay_source_logo: "Logo van de bron (afbeeldings-URL)",
    overlay_source_logo_help: "Kleine afbeelding naast de naam van de bron, bijv. /local/logo.png. Wordt gebruikt in plaats van het pictogram van de bron.",
    overlay_thumbnail: "Miniatuur (afbeeldings-URL of template)",
    overlay_thumbnail_help: "Afbeelding links in de banner in plaats van het pictogram: een poster, een cover, een snapshot. Accepteert een URL, een /local/-pad of een template dat er een teruggeeft.",
    overlay_thumbnail_width: "Breedte miniatuur",
    overlay_thumbnail_height: "Hoogte miniatuur",
    alert_overlay: "Tonen in overlay",
    alert_overlay_help: "Schakel uit om deze melding uit te sluiten van de overlay-banner. Ze blijft zichtbaar in de normale kaart.",
    disable_animation: "Animaties uitschakelen 🎬",
    disable_animation_help: "Schakelt alle omgevingsanimaties uit (pulseren, knipperen, pictogramzwaaien, weereffecten) voor alle meldingen. Cyclustransities en ticker-scrollen worden niet beïnvloed.",
    disable_animation_alert_help: "Schakelt omgevingsanimaties uit voor deze individuele melding (pulseren, knipperen, pictogramzwaaien). Overschrijft de globale instelling.",
    visible_to_section: "👤 Gebruikerszichtbaarheid",
    visible_to_label: "Zichtbaar voor",
    visible_to_all: "Iedereen (standaard)",
    visible_to_admin: "Alleen beheerders",
    visible_to_non_admin: "Alleen niet-beheerders",
    visible_to_custom: "Specifieke gebruikers...",
    visible_to_help: "Filtert deze melding op HA-gebruikerstype. Met 'Specifieke gebruikers' voer een naam of kommagescheiden lijst in.",
    visible_to_users_label: "Gebruikersnamen (kommagescheiden)",
    visible_to_loading: "Gebruikers laden...",
    time_range_section: "🕐 Actief tijdvenster",
    time_range_from: "Van (HH:MM)",
    time_range_to: "Tot (HH:MM)",
    time_range_help: "Toon deze melding alleen binnen het opgegeven tijdvenster. Ondersteunt middernachtovergang (bv. 22:00–06:00). Leeg laten voor geen beperking.",
    music_player_controls: "Muziekspelerbesturingen",
    music_player_controls_help: "Toont afspelen/pauzeren, vorige, volgende en dempen met albumhoes als achtergrond. Werkt alleen wanneer de entiteit een media_player is.",
    music_player_color: "Accentkleur",
    music_show_art: "Albumhoes tonen",
    music_show_title: "Nummertitel tonen",
    music_show_artist: "Artiest tonen",
    music_show_controls: "Afspeelknoppen tonen",
    music_show_power: "Uitknop",
    music_show_player_picker: "Spelerkeuze",
    music_compact_layout: "Compact layout (metadata rechtsboven)",
    music_compact_show_badge: "NOW PLAYING-badge (compact layout)",
  },
  vi: {
    tab_general: "Chung",
    tab_alerts: "Báo động",
    tab_overlay: "Overlay",
    tab_allclear: "Tất cả ổn",
    back: "Quay lại",
    all_clear_disabled_help: "Bật 'Tất cả ổn' để cấu hình thông báo khi không có báo động.",
    tab_layout: "Bố cục",
    hub_desc_general: "Chu kỳ, báo lại và lịch sử",
    hub_desc_layout: "Chủ đề, chiều cao thẻ và giao diện",
    hub_desc_overlay: "Banner toàn cục trên tất cả dashboard",
    hub_desc_alerts: "Quản lý điều kiện báo động",
    hub_desc_allclear: "Thông báo khi không có báo động nào",
    hub_star_github: "Gắn sao trên GitHub",
    hub_report_issue: "Báo cáo sự cố",
    hub_welcome: "Chào mừng! Cấu hình thẻ của bạn bằng cách chọn một mục bên dưới.",
    clear_display_mode_label: "Chế độ hiển thị",
    clear_mode_message: "💬 Tin nhắn tùy chỉnh",
    clear_mode_clock: "🕐 Đồng hồ",
    clear_mode_weather: "🌤 Thời tiết",
    clear_mode_weather_clock: "🌤🕐 Thời tiết + Đồng hồ",
    clear_mode_forecast: "📅 Dự báo tuần",
    clear_mode_weather_forecast: "🌤📅 Thời tiết + Dự báo (xen kẽ)",
    weather_forecast_interval: "Khoảng thời gian xen kẽ (giây)",
    weather_forecast_interval_help: "Giây giữa thời tiết hiện tại và dự báo tuần. Mặc định: 5",
    clear_weather_entity_label: "Thực thể thời tiết (weather.*)",
    clear_weather_sensors_title: "Cảm biến tùy chỉnh (tùy chọn)",
    clear_weather_temperature_entity: "Nhiệt độ (cảm biến cục bộ)",
    clear_weather_humidity_entity: "Độ ẩm (cảm biến cục bộ)",
    clear_weather_temp_high_entity: "Nhiệt độ cao nhất hôm nay (cảm biến)",
    clear_weather_temp_low_entity: "Nhiệt độ thấp nhất hôm nay (cảm biến)",
    clear_weather_aqi_entity: "Chất lượng không khí / PM2.5 (cảm biến)",
    clear_weather_extra_title: "Giá trị bổ sung (thực thể bất kỳ)",
    clear_weather_extra_add: "Thêm giá trị",
    clear_weather_extra_entity: "Thực thể",
    clear_weather_extra_icon: "Biểu tượng (tùy chọn)",
    clear_weather_extra_name: "Nhãn (tùy chọn)",
    clear_clock_show_date: "Hiển thị ngày",
    clear_clock_12h: "Định dạng 12 giờ (AM/PM)",
    clear_clock_show_seconds: "Hiển thị giây",
    clear_forecast_show_date: "Hiển thị ngày trong dự báo",
    clear_forecast_show_rain: "Hiển thị mưa trong dự báo",
    clear_clock_size: "Kích thước đồng hồ",
    clear_clock_size_help: "1 = bình thường, 1.5 = lớn hơn 50%, 2 = gấp đôi. Chỉ giờ, không gồm ngày.",
    clear_clock_date_label: "Vị trí ngày",
    clear_clock_style_label: "Kiểu đồng hồ",
    clear_clock_colors_title: "Màu tùy chỉnh (tùy chọn)",
    clear_clock_color: "Màu chữ số",
    clear_clock_date_color: "Màu ngày tháng",
    clear_clock_background: "Màu nền",
    clear_weather_style_label: "Kiểu badge thời tiết",
    clear_disable_animation: "Tắt hiệu ứng thời tiết",
    clear_disable_animation_help: "Dừng mặt trời, mây, sao và các hiệu ứng khí quyển trong widget Tất cả Ổn.",
    style_default: "Default",
    style_aurora: "🌌 Aurora",
    style_gold: "✨ Gold",
    style_matrix: "🟢 Matrix",
    style_frosted: "🧊 Frosted",
    style_solid: "⬛ Solid",
    style_minimal: "◻ Minimal",
    style_stage:     "🎭 Stage",
    style_split:     "▌▐ Split",
    style_cinematic: "🎬 Cinematic",
    style_wallpanel: "📺 Wallpanel",
    date_position_above: "⬆ Trên giờ",
    date_position_below: "⬇ Dưới giờ",
    cycle_interval: "Chu kỳ chuyển đổi (giây)",
    cycle_interval_help: "Số giây giữa các báo động khi có nhiều báo động đang hoạt động",
    show_widget_in_cycle: "Hiển thị thời tiết/giờ trong chu kỳ",
    section_all_clear: "Thẻ 'mọi thứ ổn'",
    section_layout: "Bố cục & Giao diện",
    section_cycling: "Chu kỳ & Hoạt ảnh",
    section_snooze: "Tạm hoãn 💤",
    section_history: "Lịch sử",
    section_automation: "Tự động hóa",
    active_state_entity: "Thực thể trạng thái hoạt động",
    active_state_entity_help: "Ghi on/off vào input_boolean khi cảnh báo hoạt động hoặc xóa",
    active_state_entity_warning: "⚠️ Chỉ hoạt động khi tab trình duyệt với dashboard này đang mở (vd. máy tính bảng cố định). Nếu tab bị đóng, boolean sẽ không được cập nhật.",
    show_when_clear: "Hiển thị khi không có báo động",
    large_buttons: "Nút lớn luôn hiển thị (💤 và 📋)",
    ha_theme: "Thích ứng với chủ đề HA (tương thích Mushroom và tất cả chủ đề toàn cục)",
    swipe_to_snooze: "Vuốt sang trái để tạm hoãn 💤 (lý tưởng cho di động)",
    vertical: "Bố cục dọc (biểu tượng trên, văn bản dưới, căn giữa)",
    text_align_center: "Căn giữa văn bản (hữu ích cho layout Panel rộng)",
    card_height: "Chiều cao cố định (px)",
    card_height_help: "Khóa chiều cao để ngăn dịch chuyển bố cục khi cảnh báo thay đổi. Để trống để chiều cao tự động.",
    card_height_fill: "Lấp đầy chiều cao cố định",
    card_height_fill_help: "Kéo giãn khối cảnh báo hết chiều cao để cảnh báo ngắn có cùng kích thước với cảnh báo dài.",
    font_scale: "Font scale (for HD/4K displays)",
    font_scale_help: "Zooms text + icons + padding proportionally. 1 = normal, 1.5 = 50% larger, 2 = double. Use for wall panels or large TVs. You may need to bump grid_options.rows.",
    card_border: "Hiển thị viền và tên card",
    card_border_help: "Thêm viền chuẩn Home Assistant xung quanh card. Khi không có cảnh báo nào hoạt động, hiển thị placeholder với tên card thay vì ẩn hoàn toàn.",
    card_background: "Nền tùy chỉnh / độ trong suốt",
    card_background_help: "Bật để dùng biến theme HA (--ha-card-background). Nhập giá trị CSS cho màu cố định, ví dụ rgba(0,0,0,0.5).",
    show_snooze_bar: "Hiển thị thanh kích hoạt lại tạm hoãn 💤",
    show_dismiss_bar: "Hiển thị thanh cảnh báo đã bỏ qua 🔕",
    show_snooze_button: "Hiển thị nút tạm hoãn 💤",
    show_history_button: "Hiển thị nút lịch sử 📋",
    show_counter: "Hiển thị bộ đếm cảnh báo (1/3)",
    secondary_value_align: "Vị trí giá trị phụ",
    secondary_value_align_below: "Dưới tiêu đề (mặc định)",
    secondary_value_align_right: "Bên phải tiêu đề",
    snooze_default_duration: "Hành vi tạm hoãn 💤",
    snooze_default_duration_help: "Menu thời gian: nhấn 💤 mở menu chọn thời lượng. Thời lượng cố định: nhấn 💤 tạm hoãn ngay không cần menu.",
    snooze_option_menu: "Hiển thị menu thời lượng (như trước)",
    snooze_duration: "Thời lượng tạm hoãn cho báo động này 💤",
    snooze_duration_help: "Ghi đè cài đặt toàn cục. Trống = dùng cài đặt toàn cục.",
    snooze_duration_menu: "Menu thời lượng",
    snooze_duration_global: "Dùng cài đặt toàn cục",
    sound_enabled: "Phát âm thanh khi xuất hiện báo động",
    sound_enabled_help: "Phát tông tự động khi báo động kích hoạt. Tông thay đổi theo danh mục (Nghiêm trọng = hai tiếng bíp cao, Cảnh báo = tiếng bíp vừa, Thông tin = tiếng bíp nhẹ, OK = chime tăng dần). Yêu cầu trình duyệt cho phép tự động phát.",
    sound_url: "URL âm thanh tùy chỉnh (toàn cục)",
    sound_url_help: "URL của tệp .mp3 hoặc .wav thay thế âm thanh được tạo. Để trống để dùng tông tự động.",
    alert_sound: "Âm thanh bật cho báo động này",
    alert_sound_url: "URL âm thanh tùy chỉnh cho báo động này",
    alert_sound_url_help: "Ghi đè URL toàn cục. Để trống để dùng URL toàn cục.",
    tab_tts: "Văn bản thành giọng nói",
    hub_desc_tts: "Đọc to các báo động",
    tts_how_works: "Cách hoạt động",
    tts_how_standard: "Chuẩn (Google Home, Sonos, Piper…): chọn media player và bộ máy TTS. Bộ máy được tự động phát hiện nếu không đặt.",
    tts_how_alexa: "Alexa / notify / di động: chọn dịch vụ notify tương ứng. Card gọi trực tiếp notify.TÊN — không cần bộ máy TTS.",
    tts_how_peralert: "Mỗi báo động có thể bật TTS bằng nút 🗣️ trong bảng cấu hình và ghi đè loa, bộ máy hoặc dịch vụ notify.",
    tts_master_toggle: "Bật chuyển văn bản thành giọng nói (TTS)",
    tts_master_toggle_help: "Công tắc chính. Khi tắt, không có báo động nào đọc to tin nhắn, ngay cả khi TTS được bật cho từng báo động.",
    section_tts: "🗣️ Chuyển văn bản thành giọng nói (TTS)",
    tts_entity_global: "Loa TTS mặc định (media player)",
    tts_entity_global_help: "Media player dùng làm loa mặc định cho tất cả báo động có TTS. Có thể ghi đè cho từng báo động.",
    tts_engine_global: "Bộ máy TTS (tùy chọn)",
    tts_engine_global_help: "Thực thể TTS (vd. tts.piper, tts.home_assistant_cloud). Tự động phát hiện nếu không đặt.",
    tts_notify_service: "Dịch vụ notify (Alexa / di động)",
    tts_notify_service_help: "Tên dịch vụ notify thay cho tts.speak (vd. alexa_media_echo_bep). Khi đặt, loa và bộ máy TTS bị bỏ qua.",
    tts_notify_type: "Loại thông báo Alexa",
    tts_notify_type_tts: "tts (thiết bị đơn)",
    tts_notify_type_announce: "announce (nhóm / multiroom)",
    alert_tts: "Thông báo giọng nói TTS",
    alert_tts_help: "Khi báo động kích hoạt, văn bản được đọc to qua media player hoặc dịch vụ notify được cấu hình.",
    alert_tts_entity: "Loa TTS (ghi đè toàn cục)",
    alert_tts_engine: "Bộ máy TTS (ghi đè toàn cục)",
    alert_tts_notify_service: "Dịch vụ notify (ghi đè toàn cục)",
    alert_tts_notify_type: "Loại thông báo (ghi đè toàn cục)",
    alert_tts_message: "Văn bản TTS tùy chỉnh",
    alert_tts_message_help: "Văn bản thay thế để đọc. Nếu trống, dùng thông điệp báo động.",
    section_push_notify: "📱 Thông báo đẩy",
    push_notify_master_toggle: "Bật thông báo đẩy di động",
    push_notify_master_toggle_help: "Công tắc chính. Khi tắt, không có báo động nào gửi thông báo đẩy, ngay cả khi được bật cho từng báo động.",
    client_side_warning: "⚠️ Chỉ hoạt động khi một bảng điều khiển HA đang mở trong trình duyệt (máy tính, máy tính bảng cố định, hoặc ứng dụng Companion ở nền trước). Đối với cảnh báo quan trọng 24/7, sử dụng tự động hóa HA phía máy chủ.",
    alert_push_notify: "Gửi thông báo đẩy di động",
    alert_push_notify_help: "Khi báo động này kích hoạt, gửi thông báo đẩy qua dịch vụ notify đã chọn.",
    alert_push_notify_title: "Tiêu đề thông báo (Jinja2)",
    alert_push_notify_title_help: "Tiêu đề gửi trong thông báo đẩy. Để trống để dùng nhãn huy hiệu của báo động.",
    alert_push_notify_message: "Nội dung thông báo (Jinja2)",
    alert_push_notify_message_help: "Nội dung gửi trong thông báo đẩy. Để trống để dùng thông điệp báo động.",
    alert_push_notify_data: "Payload data (YAML)",
    alert_push_notify_data_help: "Extra payload passed through to the notify service under the data key — enables actions, custom sounds, critical alerts (bypass DND), tag, grouping. String values support {state}/{{ ... }} placeholders.",
    alert_push_notify_service: "Dịch vụ notify",
    alert_camera_entity: "Camera trong overlay",
    alert_camera_entity_help: "Khi báo động kích hoạt, hiển thị camera này trong banner overlay. Chỉ hiện trong overlay, không trong card.",
    alert_camera_live: "📹 Live stream (thay vì snapshot)",
    alert_camera_live_help: "Hiển thị live stream thay vì ảnh tĩnh. Yêu cầu camera hỗ trợ streaming.",
    alert_camera_in_card: "Hiển thị làm nền trong thông báo",
    alert_camera_in_card_help: "Camera hiển thị như nền mờ trong slide thông báo, thấy mỗi lần xoay — không chỉ trong overlay.",
    test_mode: "Chế độ thử",
    test_mode_desc: "Hiển thị tất cả báo động như đang hoạt động, bỏ qua điều kiện. Hoạt ảnh cuộn bị tạm dừng — mở một báo động trong trình chỉnh sửa để xem ngay trên thẻ.",
    test_mode_warning: "Nhớ tắt chế độ thử trước khi lưu!",
    history_max_events: "Lịch sử — số sự kiện tối đa lưu trữ",
    history_max_events_help: "Tự động ghi lại mỗi báo động được kích hoạt. Nhấn 📋 trên thẻ để xem lịch sử với ngày/giờ. Dữ liệu được lưu trong trình duyệt.",
    history: "Lịch sử",
    history_clear: "Xóa",
    history_empty: "Chưa có sự kiện nào",
    clear_message: "Thông báo khi không có báo động",
    clear_badge_label: "Nhãn badge (ví dụ: 'Ổn rồi', để trống để dùng mặc định)",
    clear_icon_label: "Biểu tượng 'mọi thứ ổn' (emoji hoặc mdi:)",
    clear_icon_color_label: "Màu biểu tượng 'mọi thứ ổn'",
    clear_icon_size_label: "Kích thước biểu tượng 'mọi thứ ổn'",
    clear_theme: "Giao diện trạng thái 'mọi thứ ổn'",
    alerts_list: "Danh sách báo động đã cài đặt",
    add_alert: "Thêm báo động",
    add_from_template: "+ Thêm từ mẫu...",
    alert_entity: "Thực thể (Entity)",
    alert_operator: "Điều kiện",
    alert_state: "Giá trị",
    alert_state_help: "vd. 'on', '80' (số với > < >= <=). Hỗ trợ template: {{ states('input_number.x') }}",
    current_state: "Trạng thái hiện tại",
    alert_message: "Thông báo hiển thị",
    alert_name: "Tên / Nhãn",
    alert_name_placeholder: "vd. Cảm biến chuyển động tầng 1",
    alert_name_help: "Nhãn tùy chọn hiển thị làm tiền tố thông báo (vd. 'Cảm biến chuyển động: hành lang hoạt động'). Hữu ích với entity_filter để phân biệt nhóm cảnh báo.",
    alert_message_help: "Dùng {state} giá trị live, {name} tên, {entity} ID thực thể, {device} tên thiết bị. Cũng hỗ trợ template HA đầy đủ: {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Mức ưu tiên",
    alert_theme: "Giao diện",
    alert_icon: "Biểu tượng",
    alert_icon_help: "Để trống để dùng emoji chủ đề. Nhập emoji tùy chỉnh. Bật 'Dùng biểu tượng HA' để tự động hiển thị biểu tượng MDI của thực thể (hoặc chọn một biểu tượng).",
    auto_icon_preview: "Biểu tượng tự động từ thực thể",
    use_ha_icon: "Dùng biểu tượng Home Assistant (mdi:)",
    use_entity_picture: "Dùng ảnh thực thể làm biểu tượng",
    icon_image: "Ảnh tùy chỉnh (đường dẫn hoặc URL)",
    icon_image_help: "Đường dẫn /local/ hoặc URL đầy đủ. VD: /local/icons/home.png",
    icon_color: "Màu biểu tượng",
    icon_color_help: "Màu CSS: ví dụ #ff0000, red, var(--error-color). Để trống để dùng màu theme.",
    accent_color: "Màu nhấn tùy chỉnh",
    accent_color_help: "Ghi đè màu viền và badge của theme. CSS: ví dụ #ff0000, red. Để trống để dùng màu theme.",
    icon_size: "Kích thước biểu tượng",
    icon_size_help: "Giá trị CSS: ví dụ 1.2em, 24px. Để trống để dùng mặc định (1.6em).",
    on_change: "Kích hoạt khi BẤT KỲ thay đổi trạng thái",
    on_change_help: "Báo động hiện khi trạng thái thay đổi (bất kỳ giá trị). Điều kiện AND/OR bổ sung vẫn được đánh giá. Phù hợp cho sự kiện: bộ đếm, dấu thời gian, cảm biến không có trạng thái cố định.",
    trigger_delay: "⏳ Độ trễ kích hoạt (giây)",
    trigger_delay_help: "Báo động chỉ hiện nếu điều kiện duy trì đúng trong ít nhất N giây (như trường 'for:' trong tự động hóa HA). Để trống để kích hoạt ngay lập tức.",
    auto_dismiss_section: "Tự ẩn",
    auto_dismiss_after: "Tự ẩn sau (giây)",
    auto_dismiss_after_help: "Báo động tự ẩn sau N giây. Để trống để giữ luôn hiển thị.",
    show_badge: "Hiển thị badge",
    badge_label: "Nhãn badge tùy chỉnh",
    badge_label_help: "Để trống để dùng nhãn mặc định của giao diện",
    delete: "Xóa",
    duplicate_alert: "Nhân bản cảnh báo",
    disable_alert: "Tắt cảnh báo",
    enable_alert: "Bật cảnh báo",
    alert_disabled: "TẮT",
    priority_1: "1 — Nghiêm trọng (đỏ)",
    priority_2: "2 — Cảnh báo (cam)",
    priority_3: "3 — Thông tin (xanh)",
    priority_4: "4 — Ưu tiên thấp (xám)",
    no_alerts: "Chưa có báo động nào. Nhấn 'Thêm báo động' để bắt đầu.",
    alert_num: "Báo động",
    collapse: "Đóng",
    expand: "Chỉnh sửa",
    move_up: "Lên",
    move_down: "Xuống",
    version: "Phiên bản",
    op_eq: "= bằng",
    op_ne: "≠ không bằng",
    op_gt: "> lớn hơn",
    op_lt: "< nhỏ hơn",
    op_gte: "≥ lớn hơn hoặc bằng",
    op_lte: "≤ nhỏ hơn hoặc bằng",
    op_contains: "⊃ chứa",
    op_not_contains: "⊅ không chứa",
    op_older:        "⏳ cũ hơn (giây)",
    op_newer:        "🆕 mới hơn (giây)",
    cycle_animation: "Hiệu ứng chuyển đổi",
    anim_none:    "🚫 Không — chuyển tức thì",
    anim_fold:    "🃏 Fold — lật trang 3D",
    anim_slide:   "➡️ Slide — trượt ngang",
    anim_fade:    "🌫️ Fade — mờ dần",
    anim_flip:    "🔄 Flip — lật thẻ",
    anim_zoom:    "🔍 Zoom — phóng to",
    anim_glitch:  "⚡ Glitch — hiệu ứng kỹ thuật số",
    anim_bounce:  "🏀 Bounce — nảy đàn hồi",
    anim_swing:   "🎪 Swing — con lắc",
    anim_blur:    "💨 Blur — làm mờ",
    anim_split:   "✂️ Split — chia dọc",
    anim_roll:    "🎲 Roll — cuộn",
    anim_curtain: "🎭 Curtain — màn sân khấu",
    mode_entity: "🏷️ Thực thể đơn",
    mode_filter: "🔎 Bộ lọc đa thực thể",
    mode_entity_help: "Theo dõi một thực thể cụ thể.",
    mode_filter_help: "Tạo một cảnh báo riêng cho mỗi thực thể khớp với bộ lọc đang hoạt động.",
    filter_section: "Bộ lọc thực thể",
    entity_filter: "Bộ lọc thực thể (văn bản)",
    entity_filter_help: "Tìm tất cả thực thể có ID hoặc tên chứa văn bản này. Hỗ trợ wildcard * (vd. sensor.battery_*_level). Nhấn số kết quả để xem danh sách và dùng 'Đảo ngược lựa chọn'. Dùng {name}, {entity}, {state}, {device} trong thông báo.",
    entity_filter_count: "thực thể phù hợp",
    entity_filter_excluded: "đã loại trừ",
    entity_filter_zero: "Không tìm thấy thực thể nào",
    entity_filter_exclude_tip: "Nhấn vào thực thể để loại trừ — nhấn lại để đưa vào",
    entity_filter_invert: "Đảo ngược lựa chọn",
    entity_filter_exclude_label: "Loại trừ các thực thể này",
    device_class: "Lớp thiết bị (tùy chọn)",
    device_class_help: "vd. smoke, battery, motion — tạo một cảnh báo cho mỗi thực thể có device_class này. Thay thế cho bộ lọc văn bản.",
    label_filter: "Bộ lọc nhãn HA (tùy chọn)",
    label_filter_help: "Chỉ khớp các thực thể có nhãn HA này. Kết hợp được với bộ lọc văn bản, device_class và khu vực (logic VÀ).",
    label_filter_exclude: "Loại trừ nhãn HA (tùy chọn)",
    label_filter_exclude_help: "Bỏ qua các thực thể có một trong các nhãn này, kể cả khi khớp các bộ lọc khác.",
    compact: "Bố cục gọn",
    compact_help: "Huy hiệu ở trên cạnh biểu tượng và thông báo nằm trên một dòng riêng — tiện cho cột hẹp.",
    snooze_menu_dismiss: "Thêm “Bỏ qua” vào menu 💤",
    snooze_menu_dismiss_help: "Hiện mục Bỏ qua ở cuối menu tạm hoãn: ẩn cảnh báo cho đến khi thực thể thay đổi.",
    area_filter: "Bộ lọc khu vực HA (tùy chọn)",
    area_filter_help: "Chỉ khớp các thực thể trong khu vực được chọn. Kiểm tra khu vực thực thể trước, sau đó khu vực thiết bị.",
    alert_attribute: "Thuộc tính (tùy chọn)",
    alert_attribute_help: "vd. battery_level — để trống để dùng trạng thái thực thể. Hỗ trợ đường dẫn lồng nhau: vd. activity.0.forecast",
    secondary_entity: "Thực thể giá trị phụ (tùy chọn)",
    secondary_entity_help: "Hiển thị giá trị trực tiếp của thực thể này làm dòng bổ sung bên dưới thông báo.",
    secondary_text: "Văn bản phụ tĩnh (tùy chọn)",
    secondary_text_help: "Văn bản cố định hiển thị bên dưới thông báo. Hỗ trợ {state}, {name}, {entity}. Không cần thực thể cảm biến.",
    show_filter_name: "Hiển thị tên thực thể (từ entity_filter)",
    show_filter_state: "Hiển thị trạng thái",
    battery_trim_name: "Xóa hậu tố «Battery» khỏi tên",
    secondary_attribute: "Thuộc tính giá trị phụ",
    show_secondary_name: "Hiển thị tên thực thể bên cạnh giá trị",
    conditions_section: "Điều kiện bổ sung",
    conditions_logic: "Logic",
    logic_and: "AND — tất cả phải khớp",
    logic_or: "OR — ít nhất một khớp",
    add_condition: "Thêm điều kiện",
    condition_entity: "Thực thể điều kiện",
    condition_attribute: "Thuộc tính điều kiện",
    tap_action_section: "Hành động nhấn",
    double_tap_action_section: "Hành động nhấn đôi",
    hold_action_section: "Hành động giữ (500ms)",
    clear_tap_action_section: "Nhấn vào thẻ 'mọi thứ ổn'",
    clear_double_tap_action_section: "Nhấn đôi vào thẻ 'mọi thứ ổn'",
    clear_hold_action_section: "Giữ thẻ 'mọi thứ ổn' (500ms)",
    snooze_action_section: "Hành động tạm hoãn 💤 — thực hiện khi nhấn nút tạm hoãn",
    card_override_section: "Thẻ tùy chỉnh 🃏",
    card_override_help: "Thay thế giao diện bằng bất kỳ thẻ HA gốc nào (tile, entity, button…). Dùng 'this.entity_id' làm giá trị thay thế cho thực thể cảnh báo. Để trống để dùng giao diện thông thường.",
    persistent: "Báo động liên tục 🔒",
    persistent_help: "Vẫn hiển thị dù cảm biến trở về bình thường. Nhấn ✕ để xóa bỏ.",
    group_section: "Nhóm cảnh báo 🗂️",
    group: "Bật nhóm",
    group_min: "Tối thiểu để nhóm",
    group_min_help: "Số lượng thực thể hoạt động tối thiểu trước khi hiển thị tóm tắt nhóm (mặc định: 3).",
    group_message: "Tin nhắn nhóm",
    group_message_help: "Dùng {count} cho số cảnh báo đang hoạt động và {names} cho danh sách tên. Ví dụ: '{count} cảm biến đang hoạt động'. Hỗ trợ {{ states('sensor.x') }}.",
    group_secondary_text: "Văn bản phụ của nhóm",
    group_secondary_text_help: "Dòng phụ bên dưới tin nhắn nhóm. Hỗ trợ {count} và {names}. Nếu không đặt, hiển thị danh sách tên.",
    group_expanded_message: "Tin nhắn đơn (đã mở rộng)",
    group_expanded_message_help: "Tin nhắn cho từng thực thể khi nhóm được mở rộng. Dùng {state}, {name}, {entity}, {device}, {area}. Hỗ trợ {{ states('sensor.x') }}.",
    group_tap_action_section: "Hành động nhấn vào nhóm",
    group_hold_action_section: "Hành động nhấn giữ vào nhóm",
    timer_theme_category: "Hẹn giờ",
    message_placeholder_hint: "Biến: {name} tên thực thể, {state} trạng thái, {entity} ID thực thể, {device} tên thiết bị, {area} khu vực",
    timer_placeholder_hint: "Dùng {timer} trong thông báo để hiển thị đếm ngược (vd. 'Đã tắt trong {timer}')",
    action_type: "Loại hành động",
    action_none: "Không có",
    action_call_service: "Gọi dịch vụ",
    action_navigate: "Điều hướng đến trang",
    action_more_info: "Xem thêm thông tin",
    action_url: "Mở URL",
    action_service: "Dịch vụ HA",
    action_target: "Thực thể đích",
    action_service_data: "Dữ liệu thêm (JSON tùy chọn)",
    action_navigate_path: "Đường dẫn (vd. /lovelace/home)",
    action_url_path: "URL cần mở",
    action_assist: "Trợ lý giọng nói",
    action_dismiss: "Bỏ qua vĩnh viễn",
    action_undismiss: "Khôi phục bỏ qua",
    action_dismiss_group: "Bỏ qua toàn bộ nhóm",
    action_pipeline_id: "Pipeline (trống = mặc định)",
    action_pipeline_id_help: "ID pipeline giọng nói. Để trống để dùng pipeline mặc định.",
    action_start_listening: "Bắt đầu nghe",
    action_confirmation: "Yêu cầu xác nhận",
    action_confirmation_help: "Hiển thị hộp thoại \"Bạn có chắc không?\" trước khi thực hiện hành động. Hữu ích cho các thao tác phá hoại như tắt báo động hoặc mở khóa cửa.",
    action_confirmation_text: "Thông báo xác nhận (tùy chọn)",
    action_confirmation_placeholder: "Bạn có chắc muốn thực hiện hành động này?",
    delete_item: "Xóa",
    section_overlay: "Thông báo Overlay 🔔",
    overlay_mode: "Hiển thị banner overlay khi có báo động mới",
    overlay_mode_help: "Hiển thị banner cố định ở đầu màn hình khi một báo động mới kích hoạt — hiển thị từ bất kỳ chế độ xem nào của dashboard.",
    overlay_position: "Vị trí",
    overlay_pos_top: "Trên cùng",
    overlay_pos_bottom: "Dưới cùng",
    overlay_pos_center: "Giữa màn hình",
    overlay_duration: "Thời lượng (giây, 0 = chỉ đóng thủ công)",
    overlay_duration_help: "Số giây trước khi banner tự động đóng. 0 = giữ đến khi đóng thủ công.",
    overlay_scale: "Kích thước banner",
    overlay_scale_help: "Phóng to văn bản và biểu tượng để dễ nhìn hơn từ xa.",
    overlay_how_works: "Banner chỉ xuất hiện khi thẻ không hiển thị trên màn hình — trên chế độ xem khác hoặc ngoài vùng hiển thị. Không hiển thị banner dư thừa khi cảnh báo đã hiển thị.",
    overlay_min_priority: "Độ ưu tiên tối thiểu cho overlay",
    overlay_min_priority_help: "Chỉ hiển thị banner overlay cho các cảnh báo có độ ưu tiên ≤ giá trị này (1=Nghiêm trọng, 2=Cảnh báo, 3=Thông tin, 4=Thấp). Để trống để hiển thị tất cả.",
    overlay_dismissible: "Cho phép đóng thủ công",
    overlay_dismissible_help: "Khi tắt, banner không bao giờ tự ẩn và không có nút đóng — ở lại cho đến khi điều kiện giải quyết. Hữu ích cho dashboard chia sẻ.",
    overlay_rotation: "Xoay giữa nhiều báo động",
    overlay_rotation_help: "Khi nhiều báo động cùng hoạt động, banner luân phiên giữa chúng với bộ đếm 1/N — như card làm.",
    overlay_rotation_interval: "Khoảng thời gian xoay (giây)",
    overlay_rotation_interval_help: "Số giây mỗi báo động hiển thị trước khi chuyển sang báo động tiếp theo.",
    overlay_layout: "Bố cục",
    overlay_layout_banner: "Banner (cổ điển)",
    overlay_layout_toast: "Toast (thông báo thu gọn)",
    overlay_layout_help: "Toast là thông báo nhỏ gọn, nền tối với viền màu, giống thông báo trên điện thoại hoặc máy tính. Hiển thị đẹp nhất ở góc màn hình.",
    overlay_pos_top_left: "Trên cùng bên trái",
    overlay_pos_top_right: "Trên cùng bên phải",
    overlay_pos_bottom_left: "Dưới cùng bên trái",
    overlay_pos_bottom_right: "Dưới cùng bên phải",
    overlay_appearance: "Giao diện",
    overlay_width: "Chiều rộng",
    overlay_height: "Chiều cao tối thiểu",
    overlay_margin: "Khoảng cách đến mép màn hình",
    overlay_padding: "Khoảng đệm bên trong",
    overlay_border_radius: "Bán kính bo góc",
    overlay_size_help: "Tùy chọn. Một con số được hiểu là pixel (410), hoặc dùng kích thước CSS như 26rem hay 90%. Để trống để dùng mặc định.",
    overlay_opacity: "Độ mờ đục của nền (%)",
    overlay_opacity_help: "100 = đặc hoàn toàn. Giá trị thấp hơn cho phép nhìn xuyên thấy dashboard.",
    overlay_ha_theme: "Dùng màu của chủ đề Home Assistant",
    overlay_ha_theme_help: "Banner lấy màu nền thẻ và màu chữ của chủ đề thay cho nền màu.",
    overlay_stack: "Xếp chồng nhiều thông báo",
    overlay_stack_help: "Hiển thị một thông báo cho mỗi báo động đang hoạt động, xếp lần lượt từ trên xuống, thay vì từng cái một. Không dùng được cùng với chế độ xoay.",
    overlay_stack_max: "Số thông báo tối đa trên màn hình",
    overlay_tap_action: "Nhấn để chạy hành động nhấn của báo động",
    overlay_tap_action_help: "Nhấn vào banner sẽ chạy hành động nhấn của báo động (điều hướng, URL, xem thêm thông tin hoặc gọi dịch vụ) rồi đóng banner.",
    overlay_alert_section: "Nội dung banner overlay",
    overlay_source_name: "Tên nguồn",
    overlay_source_name_help: "Hiển thị thay cho badge, vd. tên ứng dụng hoặc tích hợp. Hỗ trợ template.",
    overlay_source_icon: "Biểu tượng nguồn",
    overlay_source_icon_help: "Một biểu tượng mdi: hoặc emoji hiển thị cạnh tên nguồn.",
    overlay_source_logo: "Logo nguồn (URL hình ảnh)",
    overlay_source_logo_help: "Hình nhỏ hiển thị cạnh tên nguồn, vd. /local/logo.png. Được dùng thay cho biểu tượng nguồn.",
    overlay_thumbnail: "Ảnh thu nhỏ (URL hình ảnh hoặc template)",
    overlay_thumbnail_help: "Hình hiển thị bên trái banner thay cho biểu tượng: poster, ảnh bìa, ảnh chụp nhanh. Chấp nhận URL, đường dẫn /local/ hoặc template trả về một trong hai.",
    overlay_thumbnail_width: "Chiều rộng ảnh thu nhỏ",
    overlay_thumbnail_height: "Chiều cao ảnh thu nhỏ",
    alert_overlay: "Hiển thị trong overlay",
    alert_overlay_help: "Tắt để loại trừ cảnh báo này khỏi banner overlay. Nó vẫn hiển thị trong thẻ thông thường.",
    disable_animation: "Tắt hoạt ảnh 🎬",
    disable_animation_help: "Tắt tất cả hoạt ảnh vòng lặp (nhấp nháy, nhấp nháy biểu tượng, hiệu ứng thời tiết) cho tất cả cảnh báo. Chuyển đổi chu kỳ và cuộn ticker không bị ảnh hưởng.",
    disable_animation_alert_help: "Tắt hoạt ảnh môi trường cho cảnh báo riêng lẻ này (nhấp nháy, nhấp nháy biểu tượng). Ghi đè cài đặt toàn cục.",
    visible_to_section: "👤 Hiển thị theo người dùng",
    visible_to_label: "Hiển thị cho",
    visible_to_all: "Tất cả (mặc định)",
    visible_to_admin: "Chỉ quản trị viên",
    visible_to_non_admin: "Chỉ người dùng thường",
    visible_to_custom: "Người dùng cụ thể...",
    visible_to_help: "Lọc cảnh báo này theo loại người dùng HA. Với 'Người dùng cụ thể', nhập tên hoặc danh sách cách nhau bằng dấu phẩy.",
    visible_to_users_label: "Tên người dùng (cách nhau bằng dấu phẩy)",
    visible_to_loading: "Đang tải người dùng...",
    time_range_section: "🕐 Khung giờ kích hoạt",
    time_range_from: "Từ (HH:MM)",
    time_range_to: "Đến (HH:MM)",
    time_range_help: "Chỉ hiển thị cảnh báo này trong khung giờ được chỉ định. Hỗ trợ vượt nửa đêm (vd. 22:00–06:00). Để trống để không giới hạn.",
    music_player_controls: "Điều khiển trình phát nhạc",
    music_player_controls_help: "Hiển thị phát/tạm dừng, trước, tiếp theo và tắt tiếng với ảnh bìa album làm nền. Chỉ hoạt động khi thực thể là media_player.",
    music_player_color: "Màu nhấn",
    music_show_art: "Hiển thị ảnh bïa",
    music_show_title: "Hiển thị tiêu đề",
    music_show_artist: "Hiển thị nghệ sĩ",
    music_show_controls: "Hiển thị điều khiển phát",
    music_show_power: "Nút tắt nguồn",
    music_show_player_picker: "Bộ chọn trình phát",
    music_compact_layout: "Bố cục thu gọn (siêu dữ liệu góc trên bên phải)",
    music_compact_show_badge: "Huy hiệu NOW PLAYING (bố cục thu gọn)",
  },
  ru: {
    tab_general: "Основное",
    tab_alerts: "Оповещения",
    tab_overlay: "Оверлей",
    tab_allclear: "Всё в порядке",
    back: "Назад",
    all_clear_disabled_help: "Включите «Всё в порядке», чтобы настроить сообщение при отсутствии оповещений.",
    tab_layout: "Макет",
    hub_desc_general: "Цикл, отложить и история",
    hub_desc_layout: "Тема, высота карточки и внешний вид",
    hub_desc_overlay: "Глобальный баннер на всех панелях",
    hub_desc_alerts: "Управление условиями оповещений",
    hub_desc_allclear: "Сообщение при отсутствии оповещений",
    hub_star_github: "Поставить звезду на GitHub",
    hub_report_issue: "Сообщить о проблеме",
    hub_welcome: "Добро пожаловать! Настройте карточку, выбрав раздел ниже.",
    clear_display_mode_label: "Режим отображения",
    clear_mode_message: "💬 Пользовательское сообщение",
    clear_mode_clock: "🕐 Часы",
    clear_mode_weather: "🌤 Погода",
    clear_mode_weather_clock: "🌤🕐 Погода + Часы",
    clear_mode_forecast: "📅 Прогноз на неделю",
    clear_mode_weather_forecast: "🌤📅 Погода + Прогноз (чередование)",
    weather_forecast_interval: "Интервал чередования (секунды)",
    weather_forecast_interval_help: "Секунды между текущей погодой и прогнозом. По умолч.: 5",
    clear_weather_entity_label: "Объект погоды (weather.*)",
    clear_weather_sensors_title: "Пользовательские датчики (необязательно)",
    clear_weather_temperature_entity: "Температура (локальный датчик)",
    clear_weather_humidity_entity: "Влажность (локальный датчик)",
    clear_weather_temp_high_entity: "Макс. температура сегодня (датчик)",
    clear_weather_temp_low_entity: "Мин. температура сегодня (датчик)",
    clear_weather_aqi_entity: "Качество воздуха / PM2.5 (датчик)",
    clear_weather_extra_title: "Дополнительные значения (любой объект)",
    clear_weather_extra_add: "Добавить значение",
    clear_weather_extra_entity: "Объект",
    clear_weather_extra_icon: "Иконка (необязательно)",
    clear_weather_extra_name: "Подпись (необязательно)",
    clear_clock_show_date: "Показать дату",
    clear_clock_12h: "12-часовой формат (AM/PM)",
    clear_clock_show_seconds: "Показать секунды",
    clear_forecast_show_date: "Показывать дату в прогнозе",
    clear_forecast_show_rain: "Показывать дождь в прогнозе",
    clear_clock_size: "Размер часов",
    clear_clock_size_help: "1 = обычный, 1.5 = на 50% больше, 2 = вдвое больше. Только время, без даты.",
    clear_clock_date_label: "Позиция даты",
    clear_clock_style_label: "Стиль часов",
    clear_clock_colors_title: "Пользовательские цвета (необязательно)",
    clear_clock_color: "Цвет цифр",
    clear_clock_date_color: "Цвет даты",
    clear_clock_background: "Цвет фона",
    clear_weather_style_label: "Стиль значка погоды",
    clear_disable_animation: "Отключить анимацию погоды",
    clear_disable_animation_help: "Остановить вращение солнца, облака, звёзды и погодные эффекты в виджете «Всё в порядке».",
    style_default: "Default",
    style_aurora: "🌌 Aurora",
    style_gold: "✨ Gold",
    style_matrix: "🟢 Matrix",
    style_frosted: "🧊 Frosted",
    style_solid: "⬛ Solid",
    style_minimal: "◻ Minimal",
    style_stage:     "🎭 Stage",
    style_split:     "▌▐ Split",
    style_cinematic: "🎬 Cinematic",
    style_wallpanel: "📺 Wallpanel",
    date_position_above: "⬆ Над временем",
    date_position_below: "⬇ Под временем",
    cycle_interval: "Интервал цикла (секунды)",
    cycle_interval_help: "Секунды между оповещениями при наличии нескольких активных",
    show_widget_in_cycle: "Показать погоду/время в цикле",
    section_all_clear: "Карточка 'всё в порядке'",
    section_layout: "Макет и внешний вид",
    section_cycling: "Цикл и анимация",
    section_snooze: "Отложить 💤",
    section_history: "История",
    section_automation: "Автоматизация",
    active_state_entity: "Объект активного состояния",
    active_state_entity_help: "Записывает on/off в input_boolean при активации или сбросе оповещений",
    active_state_entity_warning: "⚠️ Работает только пока вкладка браузера с этой панелью открыта (напр. настенный планшет). Если вкладка закрыта, булевый объект не обновляется.",
    show_when_clear: "Показывать при отсутствии оповещений",
    large_buttons: "Большие всегда видимые кнопки (💤 и 📋)",
    ha_theme: "Адаптация к теме HA (совместимо с Mushroom и всеми глобальными темами)",
    swipe_to_snooze: "Смахнуть влево для отложения 💤 (идеально для мобильных)",
    vertical: "Вертикальный макет (иконка сверху, текст снизу, по центру)",
    text_align_center: "Текст по центру (полезно для широких макетов Panel)",
    card_height: "Фиксированная высота карточки (px)",
    card_height_help: "Фиксирует высоту для предотвращения смещений при смене оповещений. Оставьте пустым для автоматической высоты.",
    card_height_fill: "Заполнять фиксированную высоту",
    card_height_fill_help: "Растягивает блок оповещения на всю высоту, чтобы короткие оповещения были такого же размера, как длинные.",
    font_scale: "Font scale (for HD/4K displays)",
    font_scale_help: "Zooms text + icons + padding proportionally. 1 = normal, 1.5 = 50% larger, 2 = double. Use for wall panels or large TVs. You may need to bump grid_options.rows.",
    card_border: "Показывать рамку и название",
    card_border_help: "Добавляет стандартную рамку Home Assistant вокруг карточки. Когда нет активных оповещений, отображается заполнитель с названием карточки вместо полного скрытия.",
    card_background: "Пользовательский фон / прозрачность",
    card_background_help: "Включите для использования переменной темы HA (--ha-card-background). Введите значение CSS для фиксированного цвета, напр. rgba(0,0,0,0.5).",
    show_snooze_bar: "Показывать полосу восстановления отложенных 💤",
    show_dismiss_bar: "Показывать полосу отклонённых 🔕",
    show_snooze_button: "Показывать кнопку отложить 💤",
    show_history_button: "Показывать кнопку истории 📋",
    show_counter: "Показывать счётчик уведомлений (1/3)",
    secondary_value_align: "Положение дополнительного значения",
    secondary_value_align_below: "Под заголовком (по умолчанию)",
    secondary_value_align_right: "Справа от заголовка",
    snooze_default_duration: "Поведение при откладывании 💤",
    snooze_default_duration_help: "Меню длительности: нажатие 💤 открывает меню выбора времени. Фиксированная длительность: нажатие 💤 откладывает сразу без меню.",
    snooze_option_menu: "Показать меню длительности (как раньше)",
    snooze_duration: "Длительность откладывания для этого оповещения 💤",
    snooze_duration_help: "Переопределяет глобальную настройку. Пусто = использовать глобальную.",
    snooze_duration_menu: "Меню длительности",
    snooze_duration_global: "Использовать глобальную настройку",
    sound_enabled: "Звуковое уведомление при появлении оповещения",
    sound_enabled_help: "Воспроизводит автоматически сгенерированный тон при активации оповещения. Звук зависит от категории (Критично = два высоких сигнала, Внимание = средний сигнал, Инфо = мягкий сигнал, OK = мелодия). Требует разрешения автовоспроизведения в браузере.",
    sound_url: "Пользовательский URL аудио (глобальный)",
    sound_url_help: "URL файла .mp3 или .wav вместо встроенного звука. Оставьте пустым для автоматического звука.",
    alert_sound: "Звук включён для этого оповещения",
    alert_sound_url: "Пользовательский URL аудио для этого оповещения",
    alert_sound_url_help: "Переопределяет глобальный URL. Оставьте пустым для использования глобального.",
    tab_tts: "Синтез речи",
    hub_desc_tts: "Читать оповещения вслух",
    tts_how_works: "Как это работает",
    tts_how_standard: "Стандартный (Google Home, Sonos, Piper…): выберите медиаплеер и движок TTS. Движок определяется автоматически, если не указан.",
    tts_how_alexa: "Alexa / notify / мобильный: выберите соответствующий notify-сервис. Карточка вызывает notify.ИМЯ напрямую — движок TTS не нужен.",
    tts_how_peralert: "Каждое оповещение может включить TTS через переключатель 🗣️ в панели настройки и переопределить динамик, движок или notify-сервис.",
    tts_master_toggle: "Включить синтез речи (TTS)",
    tts_master_toggle_help: "Главный переключатель. Когда выключен, ни одно оповещение не зачитывает сообщение вслух, даже если TTS включён для отдельных оповещений.",
    section_tts: "🗣️ Синтез речи (TTS)",
    tts_entity_global: "Динамик TTS по умолчанию (media player)",
    tts_entity_global_help: "Медиаплеер, используемый по умолчанию для всех оповещений с TTS. Может быть переопределён для каждого оповещения.",
    tts_engine_global: "Движок TTS (опционально)",
    tts_engine_global_help: "Сущность TTS (напр. tts.piper, tts.home_assistant_cloud). Определяется автоматически, если не указан.",
    tts_notify_service: "Notify-сервис (Alexa / мобильный)",
    tts_notify_service_help: "Имя notify-сервиса вместо tts.speak (напр. alexa_media_echo_kuhnya). При указании поля динамика и движка игнорируются.",
    tts_notify_type: "Тип уведомления Alexa",
    tts_notify_type_tts: "tts (отдельное устройство)",
    tts_notify_type_announce: "announce (группа / multiroom)",
    alert_tts: "Голосовое объявление TTS",
    alert_tts_help: "Когда оповещение активируется, текст читается вслух через настроенный медиаплеер или notify-сервис.",
    alert_tts_entity: "Динамик TTS (переопределяет глобальный)",
    alert_tts_engine: "Движок TTS (переопределяет глобальный)",
    alert_tts_notify_service: "Notify-сервис (переопределяет глобальный)",
    alert_tts_notify_type: "Тип уведомления (переопределяет глобальный)",
    alert_tts_message: "Пользовательский текст TTS",
    alert_tts_message_help: "Альтернативный текст для чтения. Если пусто, используется сообщение оповещения.",
    section_push_notify: "📱 Push-уведомления",
    push_notify_master_toggle: "Включить мобильные push-уведомления",
    push_notify_master_toggle_help: "Главный переключатель. Когда выключен, ни одно оповещение не отправляет push-уведомление, даже если включено для отдельных оповещений.",
    client_side_warning: "⚠️ Работает только пока панель HA открыта в браузере (десктоп, настенный планшет или приложение Companion на переднем плане). Для критических уведомлений 24/7 используйте серверную автоматизацию HA.",
    alert_push_notify: "Отправить мобильное push-уведомление",
    alert_push_notify_help: "Когда это оповещение активируется, отправляет push-уведомление через выбранный notify-сервис.",
    alert_push_notify_title: "Заголовок уведомления (Jinja2)",
    alert_push_notify_title_help: "Заголовок push-уведомления. Оставьте пустым для использования метки значка оповещения.",
    alert_push_notify_message: "Сообщение уведомления (Jinja2)",
    alert_push_notify_message_help: "Сообщение push-уведомления. Оставьте пустым для использования сообщения оповещения.",
    alert_push_notify_data: "Payload data (YAML)",
    alert_push_notify_data_help: "Extra payload passed through to the notify service under the data key — enables actions, custom sounds, critical alerts (bypass DND), tag, grouping. String values support {state}/{{ ... }} placeholders.",
    alert_push_notify_service: "Notify-сервис",
    alert_camera_entity: "Камера в оверлее",
    alert_camera_entity_help: "При срабатывании оповещения показывает эту камеру в баннере оверлея. Видно только в оверлее, не в карточке.",
    alert_camera_live: "📹 Live-трансляция (вместо снимка)",
    alert_camera_live_help: "Показывает прямую трансляцию вместо статичного снимка. Требует камеру с поддержкой стриминга.",
    alert_camera_in_card: "Показать как фон в оповещении",
    alert_camera_in_card_help: "Камера отображается как размытый фон прямо в слайде оповещения, видна при каждой ротации — не только в оверлее.",
    test_mode: "Режим тестирования",
    test_mode_desc: "Показывает все оповещения как активные, игнорируя условия. Анимация прокрутки остановлена — откройте оповещение в редакторе, чтобы сразу увидеть его на карточке.",
    test_mode_warning: "Не забудьте отключить режим тестирования перед сохранением!",
    history_max_events: "История — максимальное количество событий",
    history_max_events_help: "Автоматически записывает каждое сработавшее оповещение. Нажмите 📋 на карточке для просмотра истории с датой/временем. Данные сохраняются в браузере.",
    history: "История",
    history_clear: "Очистить",
    history_empty: "Событий пока нет",
    clear_message: "Сообщение при отсутствии оповещений",
    clear_badge_label: "Метка бейджа (например 'Всё OK', оставьте пустым для значения по умолчанию)",
    clear_icon_label: "Иконка 'всё OK' (эмодзи или mdi:)",
    clear_icon_color_label: "Цвет иконки 'всё OK'",
    clear_icon_size_label: "Размер иконки 'всё OK'",
    clear_theme: "Тема состояния 'всё в порядке'",
    alerts_list: "Список настроенных оповещений",
    add_alert: "Добавить оповещение",
    add_from_template: "+ Добавить из шаблона...",
    alert_entity: "Объект",
    alert_operator: "Условие",
    alert_state: "Значение",
    alert_state_help: "например 'on', '80' (числовое с > < >= <=). Поддерживает шаблоны: {{ states('input_number.x') }}",
    current_state: "Текущее состояние",
    alert_message: "Отображаемое сообщение",
    alert_name: "Имя / Метка",
    alert_name_placeholder: "напр. Датчики движения 1 этаж",
    alert_name_help: "Необязательная метка, отображаемая как префикс сообщения (напр. 'Датчики движения: коридор активен'). Полезно с entity_filter для различения групп оповещений.",
    alert_message_help: "Используйте {state} для текущего значения, {name} для имени, {entity} для ID объекта, {device} для имени устройства. Поддерживаются шаблоны HA: {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Приоритет",
    alert_theme: "Тема",
    alert_icon: "Иконка",
    alert_icon_help: "Оставьте пустым для эмодзи темы. Введите собственный эмодзи. Включите «Использовать иконку HA» для автоматического отображения MDI-иконки сущности (или выберите вручную).",
    auto_icon_preview: "Автоматическая иконка из сущности",
    use_ha_icon: "Использовать иконку Home Assistant (mdi:)",
    use_entity_picture: "Использовать изображение объекта как иконку",
    icon_image: "Пользовательское изображение (путь или URL)",
    icon_image_help: "Путь /local/ или полный URL. Например: /local/icons/home.png",
    icon_color: "Цвет иконки",
    icon_color_help: "CSS цвет: например #ff0000, red, var(--error-color). Оставьте пустым для цвета темы.",
    accent_color: "Цвет акцента",
    accent_color_help: "Переопределяет цвет рамки и значка темы. CSS: например #ff0000, red. Оставьте пустым для цвета темы.",
    icon_size: "Размер иконки",
    icon_size_help: "CSS значение: например 1.2em, 24px. Оставьте пустым для стандарта темы (1.6em).",
    on_change: "Активировать при ЛЮБОМ изменении состояния",
    on_change_help: "Оповещение появляется при изменении состояния (любое значение). Дополнительные условия AND/OR всё равно проверяются. Подходит для событий: счётчики, временные метки, датчики без фиксированного состояния.",
    trigger_delay: "⏳ Задержка активации (секунды)",
    trigger_delay_help: "Оповещение появляется только если условие остаётся истинным не менее N секунд (аналог поля 'for:' в автоматизациях HA). Оставьте пустым для мгновенного срабатывания.",
    auto_dismiss_section: "Автоскрытие",
    auto_dismiss_after: "Скрыть через (секунды)",
    auto_dismiss_after_help: "Оповещение автоматически скрывается через N секунд. Оставьте пустым для постоянного отображения.",
    show_badge: "Показывать бейдж",
    badge_label: "Пользовательская метка бейджа",
    badge_label_help: "Оставьте пустым для метки по умолчанию для данной темы",
    delete: "Удалить",
    duplicate_alert: "Дублировать оповещение",
    disable_alert: "Отключить оповещение",
    enable_alert: "Включить оповещение",
    alert_disabled: "ВЫКЛ",
    priority_1: "1 — Критично (красный)",
    priority_2: "2 — Внимание (оранжевый)",
    priority_3: "3 — Информация (синий)",
    priority_4: "4 — Низкий приоритет (серый)",
    no_alerts: "Оповещений пока нет. Нажмите 'Добавить оповещение' для начала.",
    alert_num: "Оповещение",
    collapse: "Свернуть",
    expand: "Изменить",
    move_up: "Вверх",
    move_down: "Вниз",
    version: "Версия",
    op_eq: "= равно",
    op_ne: "≠ не равно",
    op_gt: "> больше",
    op_lt: "< меньше",
    op_gte: "≥ больше или равно",
    op_lte: "≤ меньше или равно",
    op_contains: "⊃ содержит",
    op_not_contains: "⊅ не содержит",
    op_older:        "⏳ старше чем (сек)",
    op_newer:        "🆕 новее чем (сек)",
    cycle_animation: "Эффект перехода",
    anim_none:    "🚫 Без — мгновенная смена",
    anim_fold:    "🃏 Fold — 3D переворот",
    anim_slide:   "➡️ Slide — горизонтальное скольжение",
    anim_fade:    "🌫️ Fade — плавное исчезновение",
    anim_flip:    "🔄 Flip — переворот карточки",
    anim_zoom:    "🔍 Zoom — масштабирование",
    anim_glitch:  "⚡ Glitch — цифровой глитч",
    anim_bounce:  "🏀 Bounce — пружинящий отскок",
    anim_swing:   "🎪 Swing — маятник",
    anim_blur:    "💨 Blur — размытие",
    anim_split:   "✂️ Split — вертикальное разделение",
    anim_roll:    "🎲 Roll — прокрутка",
    anim_curtain: "🎭 Curtain — сценический занавес",
    mode_entity: "🏷️ Один объект",
    mode_filter: "🔎 Фильтр нескольких объектов",
    mode_entity_help: "Отслеживает одну конкретную сущность.",
    mode_filter_help: "Создаёт отдельное оповещение для каждой сущности, соответствующей активным фильтрам.",
    filter_section: "Фильтры объектов",
    entity_filter: "Фильтр объектов (текст)",
    entity_filter_help: "Найти все объекты, ID или имя которых содержит этот текст. Поддерживает шаблоны * (например sensor.battery_*_level). Нажмите на количество результатов для просмотра списка. Используйте {name}, {entity}, {state}, {device} в сообщениях.",
    entity_filter_count: "подходящих объектов",
    entity_filter_excluded: "исключено",
    entity_filter_zero: "Объекты не найдены",
    entity_filter_exclude_tip: "Нажмите на объект для исключения — нажмите снова для включения",
    entity_filter_invert: "Инвертировать выбор",
    entity_filter_exclude_label: "Исключить эти объекты",
    device_class: "Класс устройства (необязательно)",
    device_class_help: "например smoke, battery, motion — создаёт одно оповещение на объект с этим device_class. Альтернатива текстовому фильтру.",
    label_filter: "Фильтр по метке HA (необязательно)",
    label_filter_help: "Учитываются только объекты с этой меткой HA. Комбинируется с текстовым фильтром, device_class и зоной (логика И).",
    label_filter_exclude: "Исключить метки HA (необязательно)",
    label_filter_exclude_help: "Пропускает объекты с любой из этих меток, даже если они подходят под остальные фильтры.",
    compact: "Компактный вид",
    compact_help: "Значок сверху рядом с иконкой, сообщение на отдельной строке во всю ширину — удобно в узких колонках.",
    snooze_menu_dismiss: "Добавить «Скрыть» в меню 💤",
    snooze_menu_dismiss_help: "Показывает пункт Скрыть внизу меню откладывания: скрывает оповещение до изменения объекта.",
    area_filter: "Фильтр по зоне HA (необязательно)",
    area_filter_help: "Учитываются только объекты в выбранной зоне. Сначала проверяется зона объекта, затем зона устройства.",
    alert_attribute: "Атрибут (необязательно)",
    alert_attribute_help: "например battery_level — оставьте пустым для использования состояния объекта. Поддерживает вложенные пути: например activity.0.forecast",
    secondary_entity: "Вторичный объект значения (необязательно)",
    secondary_entity_help: "Показывает живое значение этого объекта как дополнительную строку под сообщением.",
    secondary_text: "Статичный вспомогательный текст (необязательно)",
    secondary_text_help: "Фиксированный текст под сообщением. Поддерживает {state}, {name}, {entity}. Не требует датчика.",
    show_filter_name: "Показывать имя объекта (из entity_filter)",
    show_filter_state: "Показывать состояние",
    battery_trim_name: "Убрать суффикс «Battery» из имени",
    secondary_attribute: "Атрибут вторичного значения",
    show_secondary_name: "Показывать имя объекта рядом со значением",
    conditions_section: "Дополнительные условия",
    conditions_logic: "Логика",
    logic_and: "AND — должны совпасть все",
    logic_or: "OR — достаточно одного совпадения",
    add_condition: "Добавить условие",
    condition_entity: "Объект условия",
    condition_attribute: "Атрибут условия",
    tap_action_section: "Действие по нажатию",
    double_tap_action_section: "Действие по двойному нажатию",
    hold_action_section: "Действие по удержанию (500мс)",
    clear_tap_action_section: "Нажатие на карточку 'всё в порядке'",
    clear_double_tap_action_section: "Двойное нажатие на карточку 'всё в порядке'",
    clear_hold_action_section: "Удержание карточки 'всё в порядке' (500мс)",
    snooze_action_section: "Действие откладывания 💤 — выполняется при нажатии кнопки откладывания",
    card_override_section: "Пользовательская карточка 🃏",
    card_override_help: "Заменяет тему любой нативной карточкой HA (tile, entity, button…). Используйте 'this.entity_id' как заполнитель для сущности оповещения. Оставьте пустым для использования обычной темы.",
    persistent: "Постоянная тревога 🔒",
    persistent_help: "Остаётся видимым даже после нормализации датчика. Нажмите ✕ для сброса.",
    group_section: "Группировка оповещений 🗂️",
    group: "Включить группировку",
    group_min: "Минимум для группировки",
    group_min_help: "Минимальное количество активных объектов для отображения сводки группы (по умолчанию: 3).",
    group_message: "Сообщение группы",
    group_message_help: "Используйте {count} для количества активных оповещений и {names} для списка имён. Напр. '{count} датчиков активно'. Поддерживает {{ states('sensor.x') }}.",
    group_secondary_text: "Дополнительный текст группы",
    group_secondary_text_help: "Дополнительная строка под сообщением группы. Поддерживает {count} и {names}. Если не задано, показывает список имён.",
    group_expanded_message: "Сообщение элемента (развёрнуто)",
    group_expanded_message_help: "Сообщение для каждой сущности при развёрнутом виде. Используйте {state}, {name}, {entity}, {device}, {area}. Поддерживает {{ states('sensor.x') }}.",
    group_tap_action_section: "Действие по нажатию на группу",
    group_hold_action_section: "Действие по удержанию группы",
    timer_theme_category: "Таймер",
    message_placeholder_hint: "Переменные: {name} имя объекта, {state} состояние, {entity} ID объекта, {device} имя устройства, {area} помещение",
    timer_placeholder_hint: "Используйте {timer} в сообщении для отображения обратного отсчёта (например 'Отключится через {timer}')",
    action_type: "Тип действия",
    action_none: "Нет",
    action_call_service: "Вызов сервиса",
    action_navigate: "Перейти на страницу",
    action_more_info: "Подробная информация",
    action_url: "Открыть URL",
    action_service: "Сервис HA",
    action_target: "Целевой объект",
    action_service_data: "Дополнительные данные (необязательный JSON)",
    action_navigate_path: "Путь (например /lovelace/home)",
    action_url_path: "URL для открытия",
    action_assist: "Голосовой помощник",
    action_dismiss: "Закрыть навсегда",
    action_undismiss: "Восстановить отклонённые",
    action_dismiss_group: "Скрыть всю группу",
    action_pipeline_id: "Pipeline (пусто = по умолчанию)",
    action_pipeline_id_help: "ID голосового pipeline. Оставьте пустым для использования pipeline по умолчанию.",
    action_start_listening: "Начать прослушивание",
    action_confirmation: "Запрашивать подтверждение",
    action_confirmation_help: "Показывает диалог \"Вы уверены?\" перед выполнением действия. Полезно для деструктивных операций, таких как снятие сигнализации или разблокировка дверей.",
    action_confirmation_text: "Сообщение подтверждения (необязательно)",
    action_confirmation_placeholder: "Вы уверены, что хотите выполнить это действие?",
    delete_item: "Удалить",
    section_overlay: "Оверлей-уведомление 🔔",
    overlay_mode: "Показывать оверлей-баннер при срабатывании оповещения",
    overlay_mode_help: "Отображает фиксированный баннер в верхней части экрана при появлении нового оповещения — виден из любого вида дашборда.",
    overlay_position: "Позиция",
    overlay_pos_top: "Вверху",
    overlay_pos_bottom: "Внизу",
    overlay_pos_center: "По центру",
    overlay_duration: "Длительность (секунды, 0 = только ручное закрытие)",
    overlay_duration_help: "Секунды до автоматического закрытия баннера. 0 = остаётся до ручного закрытия.",
    overlay_scale: "Размер баннера",
    overlay_scale_help: "Масштаб текста и иконки для лучшей видимости на расстоянии.",
    overlay_how_works: "Баннер появляется только когда карточка не видна на экране — на другом виде или за пределами окна. Баннер не показывается, если оповещение уже видно.",
    overlay_min_priority: "Минимальный приоритет для оверлея",
    overlay_min_priority_help: "Показывать баннер оверлея только для оповещений с приоритетом ≤ этому значению (1=Критический, 2=Предупреждение, 3=Информация, 4=Низкий). Оставьте пустым для всех оповещений.",
    overlay_dismissible: "Разрешить ручное закрытие",
    overlay_dismissible_help: "Если выключено, банер никогда не исчезает автоматически и не имеет кнопки закрытия — остаётся до разрешения условия. Полезно для общих панелей.",
    overlay_rotation: "Чередовать несколько предупреждений",
    overlay_rotation_help: "Когда несколько предупреждений активны одновременно, банер чередует их со счётчиком 1/N — как карта.",
    overlay_rotation_interval: "Интервал ротации (секунды)",
    overlay_rotation_interval_help: "Секунды отображения каждого предупреждения перед переключением на следующее.",
    overlay_layout: "Макет",
    overlay_layout_banner: "Баннер (классический)",
    overlay_layout_toast: "Toast (компактное уведомление)",
    overlay_layout_help: "Toast — компактное тёмное уведомление с цветной рамкой, как на телефоне или компьютере. Лучше всего смотрится в углу.",
    overlay_pos_top_left: "Вверху слева",
    overlay_pos_top_right: "Вверху справа",
    overlay_pos_bottom_left: "Внизу слева",
    overlay_pos_bottom_right: "Внизу справа",
    overlay_appearance: "Внешний вид",
    overlay_width: "Ширина",
    overlay_height: "Минимальная высота",
    overlay_margin: "Отступ от края экрана",
    overlay_padding: "Внутренний отступ",
    overlay_border_radius: "Радиус скругления углов",
    overlay_size_help: "Необязательно. Число считается пикселями (410), либо укажите размер CSS, например 26rem или 90%. Оставьте пустым для значения по умолчанию.",
    overlay_opacity: "Непрозрачность фона (%)",
    overlay_opacity_help: "100 = полностью непрозрачный. При меньших значениях сквозь фон виден дашборд.",
    overlay_ha_theme: "Использовать цвета темы Home Assistant",
    overlay_ha_theme_help: "Баннер использует цвет фона карточек и цвет текста вашей темы вместо цветного фона.",
    overlay_stack: "Показывать несколько уведомлений стопкой",
    overlay_stack_help: "Показывает по одному уведомлению на каждое активное оповещение, одно под другим, а не по одному за раз. Недоступно вместе с чередованием.",
    overlay_stack_max: "Максимум уведомлений на экране",
    overlay_tap_action: "Нажатие выполняет действие по нажатию оповещения",
    overlay_tap_action_help: "Нажатие на баннер выполняет действие по нажатию оповещения (переход, URL, подробная информация или вызов сервиса) и закрывает его.",
    overlay_alert_section: "Содержимое оверлей-баннера",
    overlay_source_name: "Название источника",
    overlay_source_name_help: "Показывается вместо бейджа, например название приложения или интеграции. Поддерживаются шаблоны.",
    overlay_source_icon: "Значок источника",
    overlay_source_icon_help: "Значок mdi: или эмодзи рядом с названием источника.",
    overlay_source_logo: "Логотип источника (URL изображения)",
    overlay_source_logo_help: "Небольшое изображение рядом с названием источника, например /local/logo.png. Используется вместо значка источника.",
    overlay_thumbnail: "Миниатюра (URL изображения или шаблон)",
    overlay_thumbnail_help: "Изображение слева в баннере вместо значка: постер, обложка, снимок. Принимает URL, путь /local/ или шаблон, который их возвращает.",
    overlay_thumbnail_width: "Ширина миниатюры",
    overlay_thumbnail_height: "Высота миниатюры",
    alert_overlay: "Показывать в оверлее",
    alert_overlay_help: "Отключите, чтобы исключить это оповещение из баннера оверлея. Оно останется видимым в обычной карточке.",
    disable_animation: "Отключить анимации 🎬",
    disable_animation_help: "Отключает все циклические анимации (пульсацию, мигание, раскачивание иконок, погодные эффекты) для всех оповещений. Переходы цикла и прокрутка тикера не затрагиваются.",
    disable_animation_alert_help: "Отключает анимации для этого конкретного оповещения (пульсацию, мигание, раскачивание иконок). Переопределяет глобальную настройку.",
    visible_to_section: "👤 Видимость по пользователю",
    visible_to_label: "Видно для",
    visible_to_all: "Все (по умолчанию)",
    visible_to_admin: "Только администраторы",
    visible_to_non_admin: "Только обычные пользователи",
    visible_to_custom: "Конкретные пользователи...",
    visible_to_help: "Фильтрует это оповещение по типу пользователя HA. С 'Конкретными пользователями' введите имя или список через запятую.",
    visible_to_users_label: "Имена пользователей (через запятую)",
    visible_to_loading: "Загрузка пользователей...",
    time_range_section: "🕐 Временной диапазон активации",
    time_range_from: "С (ЧЧ:ММ)",
    time_range_to: "До (ЧЧ:ММ)",
    time_range_help: "Показывать это оповещение только в указанном временном окне. Поддерживает переход через полночь (например, 22:00–06:00). Оставьте пустым без ограничений.",
    music_player_controls: "Управление медиаплеером",
    music_player_controls_help: "Показывает воспроизведение/паузу, предыдущий, следующий и без звука с обложкой альбома на фоне. Работает только когда сущность является media_player.",
    music_player_color: "Цвет акцента",
    music_show_art: "Показать обложку альбома",
    music_show_title: "Показать название",
    music_show_artist: "Показать исполнителя",
    music_show_controls: "Показать элементы управления",
    music_show_power: "Кнопка питания",
    music_show_player_picker: "Выбор плеера",
    music_compact_layout: "Компактный режим (метаданные справа вверху)",
    music_compact_show_badge: "Значок NOW PLAYING (компактный режим)",
  },
  da: {
    tab_general: "Generelt",
    tab_alerts: "Advarsler",
    tab_overlay: "Overlay",
    tab_allclear: "Alt OK",
    back: "Tilbage",
    all_clear_disabled_help: "Aktivér 'Alt OK' for at konfigurere beskeden når der ingen advarsler er.",
    tab_layout: "Layout",
    hub_desc_general: "Cyklus, slumre og historik",
    hub_desc_layout: "Tema, korthøjde og visuelt udseende",
    hub_desc_overlay: "Globalt banner på alle dashboards",
    hub_desc_alerts: "Administrer advarselbetingelser",
    hub_desc_allclear: "Besked når der ikke er aktive advarsler",
    hub_star_github: "Gi en stjerne på GitHub",
    hub_report_issue: "Rapporter et problem",
    hub_welcome: "Velkommen! Konfigurer dit kort ved at vælge en sektion nedenfor.",
    clear_display_mode_label: "Visningstilstand",
    clear_mode_message: "💬 Tilpasset besked",
    clear_mode_clock: "🕐 Ur",
    clear_mode_weather: "🌤 Vejr",
    clear_mode_weather_clock: "🌤🕐 Vejr + Ur",
    clear_mode_forecast: "📅 Ugentlig prognose",
    clear_mode_weather_forecast: "🌤📅 Vejr + Prognose (skiftende)",
    weather_forecast_interval: "Skifteinterval (sekunder)",
    weather_forecast_interval_help: "Sekunder mellem aktuelt vejr og ugeprognose. Standard: 5",
    clear_weather_entity_label: "Vejrentitet (weather.*)",
    clear_weather_sensors_title: "Brugerdefinerede sensorer (valgfrit)",
    clear_weather_temperature_entity: "Temperatur (lokal sensor)",
    clear_weather_humidity_entity: "Luftfugtighed (lokal sensor)",
    clear_weather_temp_high_entity: "Dagens højeste temperatur (sensor)",
    clear_weather_temp_low_entity: "Dagens laveste temperatur (sensor)",
    clear_weather_aqi_entity: "Luftkvalitet / PM2.5 (sensor)",
    clear_weather_extra_title: "Ekstra værdier (enhver entitet)",
    clear_weather_extra_add: "Tilføj værdi",
    clear_weather_extra_entity: "Entitet",
    clear_weather_extra_icon: "Ikon (valgfrit)",
    clear_weather_extra_name: "Etiket (valgfrit)",
    clear_clock_show_date: "Vis dato",
    clear_clock_12h: "12-timers format (AM/PM)",
    clear_clock_show_seconds: "Vis sekunder",
    clear_forecast_show_date: "Vis dato i prognosen",
    clear_forecast_show_rain: "Vis regn i prognosen",
    clear_clock_size: "Urets størrelse",
    clear_clock_size_help: "1 = normal, 1.5 = 50 % større, 2 = dobbelt. Kun klokkeslættet, ikke datoen.",
    clear_clock_date_label: "Datoposition",
    clear_clock_style_label: "Ur-stil",
    clear_clock_colors_title: "Brugerdefinerede farver (valgfrit)",
    clear_clock_color: "Farve på cifrene",
    clear_clock_date_color: "Datofarve",
    clear_clock_background: "Baggrundsfarve",
    clear_weather_style_label: "Vejr badge stil",
    clear_disable_animation: "Deaktiver vejranimationer",
    clear_disable_animation_help: "Frys sol, skyer, stjerner og vejreffekter i Alt OK-widgetten.",
    style_default: "Default",
    style_aurora: "🌌 Aurora",
    style_gold: "✨ Gold",
    style_matrix: "🟢 Matrix",
    style_frosted: "🧊 Frosted",
    style_solid: "⬛ Solid",
    style_minimal: "◻ Minimal",
    style_stage:     "🎭 Stage",
    style_split:     "▌▐ Split",
    style_cinematic: "🎬 Cinematic",
    style_wallpanel: "📺 Wallpanel",
    date_position_above: "⬆ Over klokkeslættet",
    date_position_below: "⬇ Under klokkeslættet",
    cycle_interval: "Rotations interval (sekunder)",
    cycle_interval_help: "Sekunder mellem advarsler, når flere er aktive",
    show_widget_in_cycle: "Vis vejr/tid i cyklus",
    section_all_clear: "Alt er i orden‑kort",
    section_layout: "Layout og udseende",
    section_cycling: "Rotation og animation",
    section_snooze: "Slumre 💤",
    section_history: "Historik",
    section_automation: "Automatisering",
    active_state_entity: "Aktiv tilstandsenhed",
    active_state_entity_help: "Skriver on/off til en input_boolean, når advarsler aktiveres eller ryddes",
    active_state_entity_warning: "⚠️ Virker kun, mens browser-fanen med dette dashboard er åben (f.eks. fast tablet). Hvis fanen lukkes, opdateres boolean ikke.",
    show_when_clear: "Vis når ingen advarsler er aktive",
    large_buttons: "Store altid‑synlige knapper (💤 og 📋)",
    ha_theme: "Tilpas til HA‑tema (kompatibelt med Mushroom og alle globale temaer)",
    swipe_to_snooze: "Swipe til venstre for at slumre 💤 (ideelt til mobil)",
    vertical: "Lodret layout (ikon øverst, tekst nedenfor, centreret)",
    text_align_center: "Centrer tekst (nyttig til bredt panel‑layout)",
    card_height: "Fast kort‑højde (px)",
    card_height_help: "Låser højden for at undgå layout‑skift, når advarsler ændres. Lad stå tom for automatisk højde.",
    card_height_fill: "Udfyld den faste højde",
    card_height_fill_help: "Strækker advarselsblokken til fuld højde, så korte advarsler får samme størrelse som lange.",
    font_scale: "Font scale (for HD/4K displays)",
    font_scale_help: "Zooms text + icons + padding proportionally. 1 = normal, 1.5 = 50% larger, 2 = double. Use for wall panels or large TVs. You may need to bump grid_options.rows.",
    show_snooze_bar: "Vis reaktiveringsbar for slumre 💤",
    show_dismiss_bar: "Vis afvist advarselsbar 🔕",
    show_snooze_button: "Vis slumreknap 💤",
    show_history_button: "Vis historikknap 📋",
    show_counter: "Vis advarselstæller (1/3)",
    secondary_value_align: "Placering af sekundær værdi",
    secondary_value_align_below: "Under titel (standard)",
    secondary_value_align_right: "Til højre for titel",
    snooze_default_duration: "Slumre 💤‑adfærd",
    snooze_default_duration_help: "Varighedsmenu: klik på 💤 åbner en menu, hvor du vælger, hvor længe du vil slumre. Fast varighed: klik på 💤 slumrer med det samme, uden menu.",
    snooze_option_menu: "Vis varighedsmenu (som før)",
    snooze_duration: "Slumretid for denne advarsel 💤",
    snooze_duration_help: "Overstyrer den globale indstilling. Tom = brug global.",
    snooze_duration_menu: "Varighedsmenu",
    snooze_duration_global: "Brug global indstilling",
    sound_enabled: "Afspil en lyd, når en advarsel vises",
    sound_enabled_help: "Afspiller en auto‑genereret tone, når en advarsel bliver aktiv. Tonen varierer efter kategori (kritisk = dobbelt høj bip, advarsel = medium bip, info = blød bip, OK = stigende klokke). Kræver browserens autoplay‑tilladelse.",
    sound_url: "Brugerdefineret lyd‑URL (global)",
    sound_url_help: "URL til en .mp3‑ eller .wav‑fil, som erstatter genereret lyd. Lad stå tom for den genererede tone.",
    alert_sound: "Lyd aktiveret for denne advarsel",
    alert_sound_url: "Brugerdefineret lyd‑URL for denne advarsel",
    alert_sound_url_help: "Overstyrer den globale URL. Lad stå tom for at bruge den globale.",
    tab_tts: "Tekst-til-tale",
    hub_desc_tts: "Læs advarsler højt",
    tts_how_works: "Sådan fungerer det",
    tts_how_standard: "Standard (Google Home, Sonos, Piper…): vælg en medieafspiller og en TTS-motor. Motoren registreres automatisk hvis ikke angivet.",
    tts_how_alexa: "Alexa / notify / mobil: vælg den tilsvarende notify-tjeneste. Kortet kalder notify.NAVN direkte — ingen TTS-motor nødvendig.",
    tts_how_peralert: "Hver advarsel kan aktivere TTS med 🗣️ knappen i konfigurationspanelet og tilsidesætte højttaler, motor eller notify-tjeneste.",
    tts_master_toggle: "Aktivér tekst-til-tale (TTS)",
    tts_master_toggle_help: "Hovedkontakt. Når slået fra, læser ingen advarsel sin besked højt, selv hvis TTS er aktiveret på individuelle advarsler.",
    section_tts: "🗣️ Tekst-til-tale (TTS)",
    tts_entity_global: "Standard TTS-højttaler (media player)",
    tts_entity_global_help: "Medieafspiller brugt som standard-højttaler for alle TTS-advarsler. Kan tilsidesættes pr. advarsel.",
    tts_engine_global: "TTS-motor (valgfri)",
    tts_engine_global_help: "TTS-entitet (f.eks. tts.piper, tts.home_assistant_cloud). Registreres automatisk hvis ikke angivet.",
    tts_notify_service: "Notify-tjeneste (Alexa / mobil)",
    tts_notify_service_help: "Navn på notify-tjeneste i stedet for tts.speak (f.eks. alexa_media_echo_koekkenet). Når angivet ignoreres højttaler og motor.",
    tts_notify_type: "Alexa notifikationstype",
    tts_notify_type_tts: "tts (enkelt enhed)",
    tts_notify_type_announce: "announce (gruppe / multiroom)",
    alert_tts: "TTS-stemmemeddelelse",
    alert_tts_help: "Når advarslen aktiveres, læses teksten højt via den konfigurerede medieafspiller eller notify-tjeneste.",
    alert_tts_entity: "TTS-højttaler (tilsidesætter global)",
    alert_tts_engine: "TTS-motor (tilsidesætter global)",
    alert_tts_notify_service: "Notify-tjeneste (tilsidesætter global)",
    alert_tts_notify_type: "Notifikationstype (tilsidesætter global)",
    alert_tts_message: "Brugerdefineret TTS-tekst",
    alert_tts_message_help: "Alternativ tekst der skal læses. Hvis tom, bruges advarslens besked.",
    section_push_notify: "📱 Push-notifikationer",
    push_notify_master_toggle: "Aktivér mobile push-notifikationer",
    push_notify_master_toggle_help: "Hovedkontakt. Når slået fra, sender ingen advarsel en push-notifikation, selv hvis aktiveret på individuelle advarsler.",
    client_side_warning: "⚠️ Virker kun, mens et HA-dashboard er åbent i en browser (desktop, fast tablet eller Companion-app i forgrunden). Til kritiske 24/7-advarsler brug en HA-automatisering på serversiden.",
    alert_push_notify: "Send mobil push-notifikation",
    alert_push_notify_help: "Når denne advarsel aktiveres, sendes en push-notifikation via den valgte notify-tjeneste.",
    alert_push_notify_title: "Notifikationstitel (Jinja2)",
    alert_push_notify_title_help: "Titel sendt i push-notifikationen. Efterlad tom for at bruge advarslens badge-label.",
    alert_push_notify_message: "Notifikationsbesked (Jinja2)",
    alert_push_notify_message_help: "Besked sendt i push-notifikationen. Efterlad tom for at bruge advarslens besked.",
    alert_push_notify_data: "Payload data (YAML)",
    alert_push_notify_data_help: "Extra payload passed through to the notify service under the data key — enables actions, custom sounds, critical alerts (bypass DND), tag, grouping. String values support {state}/{{ ... }} placeholders.",
    alert_push_notify_service: "Notify-tjeneste",
    alert_camera_entity: "Kamera i overlay",
    alert_camera_entity_help: "Når advarslen udløses, vises dette kamera i overlay-banneret. Kun synligt i overlay, ikke i kortet.",
    alert_camera_live: "📹 Live stream (i stedet for snapshot)",
    alert_camera_live_help: "Viser et live stream i stedet for et statisk snapshot. Kræver et kamera med stream-understøttelse.",
    alert_camera_in_card: "Vis som baggrund i advarslen",
    alert_camera_in_card_help: "Kameraet vises som en sløret baggrund i advarselsslide, synlig ved hver rotation — ikke kun i overlay.",
    test_mode: "Testtilstand",
    test_mode_desc: "Viser alle advarsler som aktive og ignorerer betingelser. Cykling og animation er pauset – udvid en advarsel i editoren for at se den med det samme på kortet.",
    test_mode_warning: "Husk at deaktivere testtilstand, før du gemmer!",
    history_max_events: "Historik – maks. antal hændelser",
    history_max_events_help: "Registrerer automatisk hvert advarsel‑hændelse, der bliver aktiv. Klik på 📋 på kortet for at se historik med dato/tid. Data gemmes i browseren.",
    history: "Historik",
    history_clear: "Ryd",
    history_empty: "Ingen hændelser registreret endnu",
    clear_message: "Besked når ingen advarsler er aktive",
    clear_badge_label: "Badge‑tekst (f.eks. 'Alt OK', lad stå tom for standard)",
    clear_icon_label: "'Alt OK'-ikon (emoji eller mdi:)",
    clear_icon_color_label: "Ikonfarve 'Alt OK'",
    clear_icon_size_label: "Ikonstørrelse 'Alt OK'",
    clear_theme: "Tema for 'alt er i orden'‑tilstand",
    alerts_list: "Konfigurerede advarsler",
    add_alert: "Tilføj advarsel",
    add_from_template: "+ Tilføj fra skabelon...",
    alert_entity: "Enhed",
    alert_operator: "Betingelse",
    alert_state: "Værdi",
    alert_state_help: "f.eks. 'on', '80' (tal med > < >= <=). Understøtter skabeloner: {{ states('input_number.x') }}",
    current_state: "Nuværende tilstand",
    alert_message: "Besked der skal vises",
    alert_name: "Navn / Etiket",
    alert_name_placeholder: "fx. Bevægelsessensorer etage 1",
    alert_name_help: "Valgfri etiket vist som præfiks til beskeden (fx 'Bevægelsessensorer: gang aktiv'). Nyttigt med entity_filter til at skelne mellem advarselsgrupper.",
    alert_message_help: "Brug {state} for live‑værdi, {name} for venlig navn, {entity} for enheds‑ID. Understøtter også fulde HA‑skabeloner: {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Prioritet",
    alert_theme: "Tema",
    alert_icon: "Ikon",
    alert_icon_help: "Lad stå tomt for tema-emoji. Indtast en brugerdefineret emoji. Aktivér 'Brug HA-ikon' for automatisk at vise entitetens MDI-ikon (eller vælg et manuelt).",
    auto_icon_preview: "Automatisk ikon fra entitet",
    use_ha_icon: "Brug Home Assistant‑ikon (mdi:)",
    use_entity_picture: "Brug enhedsbillede som ikon",
    icon_image: "Brugerdefineret billede (sti eller URL)",
    icon_image_help: "/local/-sti eller fuld URL. F.eks.: /local/icons/home.png",
    icon_color: "Ikonfarve",
    icon_color_help: "CSS‑farve: f.eks. #ff0000, red, var(--error-color). Lad stå tom for tema‑standard.",
    accent_color: "Accentfarve",
    accent_color_help: "Tilsidesætter temaets kant- og badge-farve. CSS: f.eks. #ff0000, red. Lad stå tom for temafarve.",
    icon_size: "Ikonstørrelse",
    icon_size_help: "CSS-værdi: f.eks. 1.2em, 24px. Lad stå tom for tema-standard (1.6em).",
    on_change: "Udløs ved enhver tilstandsændring",
    on_change_help: "Advarsel udløser, når enhedens tilstand ændrer sig (enhver værdi). Ekstra AND/OR-betingelser evalueres stadig. Bedst til hændelser: tællere, tidsstemle, sensorer uden faste tilstande.",
    trigger_delay: "⏳ Aktiveringsforsinkelse (sekunder)",
    trigger_delay_help: "Advarsel vises kun, hvis betingelsen forbliver sand i mindst N sekunder (som 'for:'-feltet i HA-automatiseringer). Lad stå tom for øjeblikkelig aktivering.",
    auto_dismiss_section: "Auto‑luk",
    auto_dismiss_after: "Auto‑skjul efter (sekunder)",
    auto_dismiss_after_help: "Advarsel skjules automatisk efter N sekunder. Lad stå tom for at holde den altid synlig.",
    show_badge: "Vis badge",
    badge_label: "Brugerdefineret badge‑tekst",
    badge_label_help: "Lad stå tom for at bruge tema‑standard‑tekst",
    delete: "Slet",
    duplicate_alert: "Dupliker advarsel",
    disable_alert: "Deaktiver advarsel",
    enable_alert: "Aktiver advarsel",
    alert_disabled: "FRA",
    priority_1: "1 — Kritisk (rød)",
    priority_2: "2 — Advarsel (orange)",
    priority_3: "3 — Info (blå)",
    priority_4: "4 — Lav prioritet (grå)",
    no_alerts: "Ingen advarsler konfigureret. Klik 'Tilføj advarsel' for at komme igang.",
    alert_num: "Advarsel",
    collapse: "Luk",
    expand: "Rediger",
    move_up: "Op",
    move_down: "Ned",
    version: "Version",
    op_eq: "= lig med",
    op_ne: "≠ forskellig fra",
    op_gt: "> større end",
    op_lt: "< mindre end",
    op_gte: "≥ større eller lig med",
    op_lte: "≤ mindre eller lig med",
    op_contains: "⊃ indeholder",
    op_not_contains: "⊅ indeholder ikke",
    op_older:        "⏳ ældre end (sek)",
    op_newer:        "🆕 nyere end (sek)",
    cycle_animation: "Overgangsanimation",
    anim_none:    "🚫 Ingen — øjeblikkeligt skift",
    anim_fold:    "🃏 Fold — 3D sidebog",
    anim_slide:   "➡️ Slide — horisontal skub",
    anim_fade:    "🌫️ Fade — fade‑overgang",
    anim_flip:    "🔄 Flip — kortflip",
    anim_zoom:    "🔍 Zoom — skaler‑zoom",
    anim_glitch:  "⚡ Glitch — digital støj",
    anim_bounce:  "🏀 Bounce — elastisk spring",
    anim_swing:   "🎪 Swing — pendul",
    anim_blur:    "💨 Blur — Gaussian‑fuzzy",
    anim_split:   "✂️ Split — lodret klip",
    anim_roll:    "🎲 Roll — rotateY + slide",
    anim_curtain: "🎭 Gardin — teater åbner",
    mode_entity: "🏷️ Enkelt enhed",
    mode_filter: "🔎 Multi-enhedsfilter",
    mode_entity_help: "Overvåger én specifik enhed.",
    mode_filter_help: "Genererer en separat advarsel for hver enhed, der matcher de aktive filtre.",
    filter_section: "Enhedsfiltre",
    entity_filter: "Enheds‑filter (tekst)",
    entity_filter_help: "Matcher alle enheder, hvis ID eller navn indeholder denne tekst. Understøtter wildcard * (f.eks. sensor.battery_*_level). Klik på tallet for at se listen og bruge 'Invertér markering'. Brug {name}, {entity}, {state} i beskeden.",
    entity_filter_count: "enheder matcher",
    entity_filter_excluded: "ekskluderet",
    entity_filter_zero: "Ingen enheder matcher",
    entity_filter_exclude_tip: "Klik på en enhed for at ekskludere den — klik igen for at gen‑inkludere",
    entity_filter_invert: "Invertér markering",
    entity_filter_exclude_label: "Ekskludér disse enheder",
    device_class: "Enhedsklasse (valgfri)",
    device_class_help: "fx smoke, battery, motion — opretter én advarsel pr. enhed med denne device_class. Alternativ til tekstfilteret.",
    label_filter: "HA‑mærkatfilter (valgfrit)",
    label_filter_help: "Kun entiteter med dette HA‑mærkat medtages. Kan kombineres med tekstfilter, device_class og område (OG‑logik).",
    label_filter_exclude: "Udelad HA‑mærkater (valgfrit)",
    label_filter_exclude_help: "Springer entiteter over, der har et af disse mærkater, selv om de matcher de andre filtre.",
    compact: "Kompakt layout",
    compact_help: "Badge øverst ved ikonet og beskeden på sin egen hele linje — praktisk i smalle kolonner.",
    snooze_menu_dismiss: "Tilføj “Afvis” til 💤‑menuen",
    snooze_menu_dismiss_help: "Viser et Afvis‑punkt nederst i slumremenuen: skjuler advarslen, indtil entiteten ændres.",
    area_filter: "HA‑områdefilter (valgfrit)",
    area_filter_help: "Kun entiteter i det valgte område medtages. Kontrollerer først entitetens område, derefter enhedens område.",
    alert_attribute: "Attribut (valgfri)",
    alert_attribute_help: "f.eks. battery_level — lad stå tom for at bruge enheds‑tilstand. Understøtter nøstede stier: f.eks. activity.0.forecast",
    secondary_entity: "Sekundær værdi‑enhed (valgfri)",
    secondary_entity_help: "Viser live‑værdien af denne enhed som en ekstra linje under beskeden. F.eks. en sensor, der viser åbne zoner eller aktive advarsler.",
    secondary_text: "Statiske sekundære tekst (valgfri)",
    secondary_text_help: "Fast tekst under beskeden. Understøtter {state}, {name}, {entity}. Ingen sensor‑enhed kræves.",
    show_filter_name: "Vis enheds‑navn (fra entity_filter)",
    show_filter_state: "Vis tilstand",
    battery_trim_name: "Fjern «Battery»-suffiks fra navn",
    secondary_attribute: "Sekundær værdi‑attribut",
    show_secondary_name: "Vis enheds‑navn ved siden af værdien",
    conditions_section: "Ekstra betingelser",
    conditions_logic: "Logik",
    logic_and: "OG — alle skal matche",
    logic_or: "ELLER — mindst én skal matche",
    add_condition: "Tilføj betingelse",
    condition_entity: "Betingelses‑enhed",
    condition_attribute: "Betingelses‑attribut",
    tap_action_section: "Klik‑handling",
    double_tap_action_section: "Dobbelt‑klik‑handling",
    hold_action_section: "Hold‑handling (500 ms)",
    clear_tap_action_section: "Klik på 'alt er i orden'‑kort",
    clear_double_tap_action_section: "Dobbelt‑klik på 'alt er i orden'‑kort",
    clear_hold_action_section: "Hold på 'alt er i orden'‑kort (500 ms)",
    snooze_action_section: "Slumre‑handling 💤 — udføres når slumre‑knappen trykkes",
    card_override_section: "Brugerdefineret kort 🃏",
    card_override_help: "Erstatter temaet med et vilkårligt native HA-kort (tile, entity, button…). Brug 'this.entity_id' som pladsholder for alert-enheden. Lad feltet stå tomt for at bruge det normale tema.",
    persistent: "Vedvarende alarm 🔒",
    persistent_help: "Forbliver synlig selvom sensoren returnerer til normal. Tryk ✕ for at afvise.",
    group_section: "Grupper advarsler 🗂️",
    group: "Aktiver gruppering",
    group_min: "Minimum for gruppering",
    group_min_help: "Minimalt antal aktive entiteter, inden gruppeoversigten vises (standard: 3).",
    group_message: "Gruppebesked",
    group_message_help: "Brug {count} til antal aktive advarsler og {names} til navnelisten. F.eks. '{count} sensorer aktive'. Understøtter {{ states('sensor.x') }}.",
    group_secondary_text: "Sekundær gruppetekst",
    group_secondary_text_help: "Sekundær linje under gruppebesked. Understøtter {count} og {names}. Viser navneliste hvis ikke angivet.",
    group_expanded_message: "Enkeltbesked (udvidet)",
    group_expanded_message_help: "Besked for hver entitet i udvidet visning. Brug {state}, {name}, {entity}, {device}, {area}. Understøtter {{ states('sensor.x') }}.",
    group_tap_action_section: "Tap-handling på gruppe",
    group_hold_action_section: "Hold-handling på gruppe",
    timer_theme_category: "Timer",
    message_placeholder_hint: "Pladsholdere: {name} enheds‑navn, {state} tilstand, {entity} enheds‑ID, {device} enheds‑navn, {area} område",
    timer_placeholder_hint: "Brug {timer} i beskeden for at vise nedtælling (f.eks. 'Deaktiveret i {timer}')",
    action_type: "Handlingstype",
    action_none: "Ingen",
    action_call_service: "Kald service",
    action_navigate: "Naviger til side",
    action_more_info: "Mere info",
    action_url: "Åbn URL",
    action_service: "HA‑service",
    action_target: "Mål‑enhed",
    action_service_data: "Ekstra data (valgfrit JSON)",
    action_navigate_path: "Sti (f.eks. /lovelace/home)",
    action_url_path: "URL der skal åbnes",
    action_assist: "Assistent",
    action_dismiss: "Afvis permanent",
    action_undismiss: "Gendan afviste",
    action_dismiss_group: "Afvis hele gruppen",
    action_pipeline_id: "Pipeline (tom = foretrukket)",
    action_pipeline_id_help: "ID på tale-pipeline. Lad feltet være tomt for at bruge den foretrukne pipeline.",
    action_start_listening: "Start lytning",
    action_confirmation: "Bed om bekræftelse",
    action_confirmation_help: "Viser en \"Er du sikker?\"-dialog før handlingen udføres. Nyttigt for destruktive operationer såsom at deaktivere en alarm eller låse døre op.",
    action_confirmation_text: "Bekræftelsesmeddelelse (valgfrit)",
    action_confirmation_placeholder: "Er du sikker på, at du vil udføre denne handling?",
    delete_item: "Slet",
    section_overlay: "Overlay-notifikation 🔔",
    overlay_mode: "Vis overlay-banner, når en advarsel udløses",
    overlay_mode_help: "Viser et fast banner øverst på skærmen, når en ny advarsel aktiveres — synligt fra enhver dashboard-visning.",
    overlay_position: "Position",
    overlay_pos_top: "Øverst",
    overlay_pos_bottom: "Nederst",
    overlay_pos_center: "Midt på",
    overlay_duration: "Varighed (sekunder, 0 = kun manuel lukning)",
    overlay_duration_help: "Sekunder før banneret automatisk lukkes. 0 = forbliver åbent til manuel lukning.",
    overlay_scale: "Bannerstørrelse",
    overlay_scale_help: "Skalér tekst og ikon for bedre synlighed på afstand.",
    overlay_how_works: "Banneret vises kun, når kortet ikke er synligt — på en anden visning. Vises ikke, hvis advarslen allerede er synlig på kortet.",
    overlay_min_priority: "Minimumprioritet for overlay",
    overlay_min_priority_help: "Vis kun overlay-banneret for advarsler med prioritet ≤ denne værdi (1=Kritisk, 2=Advarsel, 3=Info, 4=Lav). Lad feltet stå tomt for alle advarsler.",
    overlay_dismissible: "Tillad manuel afvisning",
    overlay_dismissible_help: "Når slået fra, forsvinder banneret aldrig af sig selv og har ingen lukkeknap — bliver indtil betingelsen er løst. Nyttigt til delte dashboards.",
    overlay_rotation: "Skift mellem flere alerts",
    overlay_rotation_help: "Når flere alerts er aktive samtidigt, skifter banneret mellem dem med 1/N-tæller — ligesom kortet gør.",
    overlay_rotation_interval: "Rotationsinterval (sekunder)",
    overlay_rotation_interval_help: "Sekunder hvert alert vises, før der skiftes til næste.",
    overlay_layout: "Layout",
    overlay_layout_banner: "Banner (klassisk)",
    overlay_layout_toast: "Toast (kompakt notifikation)",
    overlay_layout_help: "Toast er en kompakt, mørk notifikation med en farvet kant, ligesom på en telefon eller computer. Den fungerer bedst i et hjørne.",
    overlay_pos_top_left: "Øverst til venstre",
    overlay_pos_top_right: "Øverst til højre",
    overlay_pos_bottom_left: "Nederst til venstre",
    overlay_pos_bottom_right: "Nederst til højre",
    overlay_appearance: "Udseende",
    overlay_width: "Bredde",
    overlay_height: "Minimumshøjde",
    overlay_margin: "Afstand til skærmkanten",
    overlay_padding: "Indvendig afstand",
    overlay_border_radius: "Hjørneradius",
    overlay_size_help: "Valgfrit. Et tal læses som pixels (410), eller brug en CSS-størrelse som 26rem eller 90%. Lad stå tom for standardværdien.",
    overlay_opacity: "Baggrundens opacitet (%)",
    overlay_opacity_help: "100 = helt dækkende. Lavere værdier lader dashboardet skinne igennem.",
    overlay_ha_theme: "Brug farverne fra Home Assistant-temaet",
    overlay_ha_theme_help: "Banneret bruger dit temas kortbaggrunds- og tekstfarver i stedet for den farvede baggrund.",
    overlay_stack: "Stabl flere notifikationer",
    overlay_stack_help: "Viser én notifikation for hver aktiv advarsel, under hinanden, i stedet for én ad gangen. Kan ikke bruges sammen med skift mellem alerts.",
    overlay_stack_max: "Maksimalt antal notifikationer på skærmen",
    overlay_tap_action: "Klik udfører advarslens klik-handling",
    overlay_tap_action_help: "Et klik på banneret udfører advarslens klik-handling (navigation, URL, mere info eller servicekald) og lukker det.",
    overlay_alert_section: "Indhold i overlay-banner",
    overlay_source_name: "Kildens navn",
    overlay_source_name_help: "Vises i stedet for badget, f.eks. navnet på appen eller integrationen. Templates understøttes.",
    overlay_source_icon: "Kildens ikon",
    overlay_source_icon_help: "Et mdi:-ikon eller en emoji, der vises ved siden af kildens navn.",
    overlay_source_logo: "Kildens logo (billed-URL)",
    overlay_source_logo_help: "Lille billede ved siden af kildens navn, f.eks. /local/logo.png. Bruges i stedet for kildens ikon.",
    overlay_thumbnail: "Miniature (billed-URL eller template)",
    overlay_thumbnail_help: "Billede, der vises til venstre i banneret i stedet for ikonet: en plakat, et cover, et snapshot. Accepterer en URL, en /local/-sti eller en template, der returnerer en af dem.",
    overlay_thumbnail_width: "Miniaturens bredde",
    overlay_thumbnail_height: "Miniaturens højde",
    alert_overlay: "Vis i overlay",
    alert_overlay_help: "Deaktiver for at udelukke denne advarsel fra overlay-banneret. Den forbliver synlig i det normale kort.",
    disable_animation: "Deaktiver animationer 🎬",
    disable_animation_help: "Deaktiverer alle omgivende looping-animationer (pulsering, blinkning, ikonsvingning, vejreffekter) for alle advarsler. Cyklusovergange og ticker-rulning påvirkes ikke.",
    disable_animation_alert_help: "Deaktiverer omgivende animationer for denne individuelle advarsel (pulsering, blinkning, ikonsvingning). Tilsidesætter den globale indstilling.",
    visible_to_section: "👤 Brugersynlighed",
    visible_to_label: "Synlig for",
    visible_to_all: "Alle (standard)",
    visible_to_admin: "Kun administratorer",
    visible_to_non_admin: "Kun ikke-administratorer",
    visible_to_custom: "Bestemte brugere...",
    visible_to_help: "Filtrerer denne advarsel efter HA-brugertype. Med 'Bestemte brugere' angiv et navn eller kommasepareret liste.",
    visible_to_users_label: "Brugernavne (kommasepareret)",
    visible_to_loading: "Indlæser brugere...",
    time_range_section: "🕐 Aktivt tidsvindue",
    time_range_from: "Fra (HH:MM)",
    time_range_to: "Til (HH:MM)",
    time_range_help: "Vis kun denne alarm inden for det angivne tidsvindue. Understøtter midnatovergang (f.eks. 22:00–06:00). Lad være tomt for ingen begrænsning.",
    card_border: "Vis kortramme og navn",
    card_border_help: "Tilføjer den standard Home Assistant-ramme rundt om kortet. Når der ingen aktive advarsler er, vises en pladsholder med kortnavnet i stedet for at skjule det helt.",
    card_background: "Brugerdefineret baggrund / gennemsigtighed",
    card_background_help: "Aktiver for at bruge HA-temavariablen (--ha-card-background). Indtast en CSS-værdi for en fast farve, f.eks. rgba(0,0,0,0.5).",
    music_player_controls: "Medieafspiller-kontroller",
    music_player_controls_help: "Viser afspil/pause, forrige, næste og lyd fra med albumcover som baggrund. Virker kun når entiteten er en media_player.",
    music_player_color: "Accentfarve",
    music_show_art: "Vis albumcover",
    music_show_title: "Vis sporets titel",
    music_show_artist: "Vis kunstner",
    music_show_controls: "Vis afspilningsknapper",
    music_show_power: "Slukknap",
    music_show_player_picker: "Afspillervælger",
    music_compact_layout: "Kompakt layout (metadata øverst til højre)",
    music_compact_show_badge: "NOW PLAYING-badge (kompakt layout)",
  },
  cs: {
    tab_general: "Obecné",
    tab_alerts: "Varování",
    tab_overlay: "Notifikace",
    tab_allclear: "Vše OK",
    back: "Zpět",
    all_clear_disabled_help: "Povol 'Vše OK' pro nastavení obsahu.",
    tab_layout: "Rozmístění",
    hub_desc_general: "Rotace varování, odložení a historie",
    hub_desc_layout: "Přizpůsobení, výška karty a vzhled",
    hub_desc_overlay: "Překryvné upozornění na všech panelech",
    hub_desc_alerts: "Nastavení jednotlivých varování",
    hub_desc_allclear: "Pokud není aktivní žádné varování",
    hub_star_github: "Dát hvězdu na GitHubu",
    hub_report_issue: "Nahlásit chybu",
    hub_welcome: "Vítejte! Nastavte svou kartu pomocí tlačítek níže.",
    clear_display_mode_label: "Režim zobrazení",
    clear_mode_message: "💬 Vlastní zpráva",
    clear_mode_clock: "🕐 Hodiny",
    clear_mode_weather: "🌤 Počasí",
    clear_mode_weather_clock: "🌤🕐 Počasí + hodiny",
    clear_mode_forecast: "📅 Týdenní předpověď",
    clear_mode_weather_forecast: "🌤📅 Počasí + Předpověď (střídání)",
    weather_forecast_interval: "Interval střídání (sekundy)",
    weather_forecast_interval_help: "Sekundy mezi zobrazením počasí a předpovědi",
    clear_weather_entity_label: "Entita počasí (weather.*)",
    clear_weather_sensors_title: "Vlastní senzory (volitelné)",
    clear_weather_temperature_entity: "Teplota (místní senzor)",
    clear_weather_humidity_entity: "Vlhkost (místní senzor)",
    clear_weather_temp_high_entity: "Dnešní maximální teplota (senzor)",
    clear_weather_temp_low_entity: "Dnešní minimální teplota (senzor)",
    clear_weather_aqi_entity: "Kvalita ovzduší / PM2.5 (senzor)",
    clear_weather_extra_title: "Další hodnoty (libovolná entita)",
    clear_weather_extra_add: "Přidat hodnotu",
    clear_weather_extra_entity: "Entita",
    clear_weather_extra_icon: "Ikona (volitelné)",
    clear_weather_extra_name: "Popisek (volitelné)",
    clear_clock_show_date: "Zobrazit datum",
    clear_clock_12h: "12hodinový formát (AM/PM)",
    clear_clock_show_seconds: "Zobrazit sekundy",
    clear_forecast_show_date: "Zobrazit datum v předpovědi",
    clear_forecast_show_rain: "Zobrazit déšť v předpovědi",
    clear_clock_size: "Velikost hodin",
    clear_clock_size_help: "1 = normální, 1.5 = o 50 % větší, 2 = dvojnásobná. Pouze čas, ne datum.",
    clear_clock_date_label: "Pozice data",
    date_position_above: "⬆ Nad časem",
    date_position_below: "⬇ Pod časem",
    clear_clock_style_label: "Styl hodin",
    clear_clock_colors_title: "Vlastní barvy (volitelné)",
    clear_clock_color: "Barva číslic",
    clear_clock_date_color: "Barva data",
    clear_clock_background: "Barva pozadí",
    clear_weather_style_label: "Styl widgetu počasí",
    clear_disable_animation: "Zakázat animace počasí",
    clear_disable_animation_help: "Zastavit otáčení slunce, pohyb mraků, hvězd a efektů počasí ve widgetu Vše v pořádku.",
    style_default: "Default",
    style_aurora: "🌌 Aurora",
    style_gold: "✨ Gold",
    style_matrix: "🟢 Matrix",
    style_frosted: "🧊 Frosted",
    style_solid: "⬛ Solid",
    style_minimal: "◻ Minimal",
    style_stage:     "🎭 Stage",
    style_split:     "▌▐ Split",
    style_cinematic: "🎬 Cinematic",
    style_wallpanel: "📺 Wallpanel",
    cycle_interval: "Interval rotace (sekundy)",
    cycle_interval_help: "Sekundy mezi rotací varování, pokud je jich více aktivních",
    show_widget_in_cycle: "Zobrazit počasí/čas v cyklu",
    section_all_clear: "Karta Vše OK",
    section_layout: "Vzhled & rozložení",
    section_cycling: "Rotace & animace",
    section_snooze: "Odložit 💤",
    section_history: "Historie",
    section_automation: "Automatizace",
    active_state_entity: "Entita aktivního stavu",
    active_state_entity_help: "Zapíše on/off do input_boolean, když se upozornění aktivují nebo vymažou",
    active_state_entity_warning: "⚠️ Funguje pouze pokud je záložka prohlížeče s tímto dashboardem otevřená (např. pevný tablet). Pokud je záložka zavřená, boolean se neaktualizuje.",
    show_when_clear: "Zobrazit pokud není aktivní žádné varování",
    large_buttons: "Velká pohotovostní tlačítka (💤 a 📋)",
    ha_theme: "Přizpůsobit vzhledu HomeAssistenta (kompatibilní s Mushroom a globálními vzhledy)",
    swipe_to_snooze: "Posun vlevo provede odložení 💤 (ideální pro mobily)",
    vertical: "Vertikální rozložení (ikona nahoře, text dole, vycentrováno)",
    text_align_center: "Vycentrovaný text (vhodné pro široké rozložení panelu)",
    card_height: "Pevná výška karty (px)",
    card_height_help: "Uzamkne výšku karty aby nedocházelo k posunům při změně varování. Ponechte prázdné pro automatickou výšku.",
    card_height_fill: "Vyplnit pevnou výšku",
    card_height_fill_help: "Roztáhne blok upozornění na celou výšku, aby krátká upozornění měla stejnou velikost jako dlouhá.",
    font_scale: "Font scale (for HD/4K displays)",
    font_scale_help: "Zooms text + icons + padding proportionally. 1 = normal, 1.5 = 50% larger, 2 = double. Use for wall panels or large TVs. You may need to bump grid_options.rows.",
    card_border: "Zobrazit okraje a název",
    card_border_help: "Přidá standardní okraje Home Assistenta okolo karty. Zobrazí kartu, pokud nejsou aktivní žádná varování, namísto úplného schování karty.",
    card_background: "Vlastní pozadí / průhlednost",
    card_background_help: "Zapněte pro použití proměnné tématu HA (--ha-card-background). Zadejte CSS hodnotu pro pevnou barvu, např. rgba(0,0,0,0.5).",
    show_snooze_bar: "Zobrazit nástroj pro reaktivaci odložených varování 💤",
    show_dismiss_bar: "Zobrazit nástroj zamítnutých varování 🔕",
    show_snooze_button: "Zobrazit tlačítko odložit 💤",
    show_history_button: "Zobrazit tlačítko historie 📋",
    show_counter: "Zobrazit počítadlo upozornění (1/3)",
    secondary_value_align: "Pozice sekundární hodnoty",
    secondary_value_align_below: "Pod nadpisem (výchozí)",
    secondary_value_align_right: "Napravo od nadpisu",
    snooze_default_duration: "Chování funkce odložení 💤",
    snooze_default_duration_help: "Menu odložení: kliknutí na 💤 otevře menu pro výběr délky odložení. Pevná doba: kliknutí na 💤 odloží oznámení bez zobrazení menu.",
    snooze_option_menu: "Zobraz výběr doby (jako dříve)",
    snooze_duration: "Doba odložení pro toto varování 💤",
    snooze_duration_help: "Přepíše globální nastavení. Prázdné = použij globální nastavení.",
    snooze_duration_menu: "Doba odložení",
    snooze_duration_global: "Použij globální nastavení",
    sound_enabled: "Přehraj zvuk při zobrazení varování",
    sound_enabled_help: "Přehraje automatický tón při zobrazení varování. Tón se liší podle kategorie varování (Kritický = dvojitý vysoký tón, Varování = střední pípnutí, Info = měkké pípnutí, OK = melodie). Vyžaduje oprávnění autoplay ve webovém prohlížeči.",
    sound_url: "Vlastní URL pro zvuk (globálně)",
    sound_url_help: "URL pro soubor .mp3 nebo .wav, který se přehraje místo automatického tónu. Ponechte prázdné pro automatický tón.",
    alert_sound: "Zvuk povolen pro toto varování",
    alert_sound_url: "Vlastní URL zvuku pro toto varování",
    alert_sound_url_help: "Přepíše globální nastavení URL. Ponechte prázdné pro použití globálního URL.",
    tab_tts: "Převod textu na řeč",
    hub_desc_tts: "Číst varování nahlas",
    tts_how_works: "Jak to funguje",
    tts_how_standard: "Standardní (Google Home, Sonos, Piper…): vyberte přehrávač médií a TTS engine. Engine je automaticky zjištěn pokud není nastaven.",
    tts_how_alexa: "Alexa / notify / mobil: vyberte odpovídající notify službu. Karta volá notify.NÁZEV přímo — TTS engine není potřeba.",
    tts_how_peralert: "Každé varování může aktivovat TTS přepínačem 🗣️ ve svém panelu nastavení a přepsat reproduktor, engine nebo notify službu.",
    tts_master_toggle: "Povolit převod textu na řeč (TTS)",
    tts_master_toggle_help: "Hlavní přepínač. Když je vypnutý, žádné varování nečte zprávu nahlas, i když je TTS povoleno pro jednotlivá varování.",
    section_tts: "🗣️ Převod textu na řeč (TTS)",
    tts_entity_global: "Výchozí TTS reproduktor (media player)",
    tts_entity_global_help: "Přehrávač médií použitý jako výchozí reproduktor pro všechna TTS varování. Lze přepsat pro každé varování.",
    tts_engine_global: "TTS engine (volitelné)",
    tts_engine_global_help: "TTS entita (např. tts.piper, tts.home_assistant_cloud). Automaticky zjištěno pokud není nastaveno.",
    tts_notify_service: "Notify služba (Alexa / mobil)",
    tts_notify_service_help: "Název notify služby místo tts.speak (např. alexa_media_echo_kuchyne). Když je nastaveno, reproduktor a engine jsou ignorovány.",
    tts_notify_type: "Typ oznámení Alexa",
    tts_notify_type_tts: "tts (jednotlivé zařízení)",
    tts_notify_type_announce: "announce (skupina / multiroom)",
    alert_tts: "TTS hlasové oznámení",
    alert_tts_help: "Když je varování aktivní, text je přečten nahlas přes nakonfigurovaný přehrávač médií nebo notify službu.",
    alert_tts_entity: "TTS reproduktor (přepíše globální)",
    alert_tts_engine: "TTS engine (přepíše globální)",
    alert_tts_notify_service: "Notify služba (přepíše globální)",
    alert_tts_notify_type: "Typ oznámení (přepíše globální)",
    alert_tts_message: "Vlastní TTS text",
    alert_tts_message_help: "Alternativní text k přečtení. Pokud prázdné, použije se zpráva varování.",
    section_push_notify: "📱 Push notifikace",
    push_notify_master_toggle: "Povolit mobilní push notifikace",
    push_notify_master_toggle_help: "Hlavní přepínač. Když je vypnutý, žádné varování neposílá push notifikaci, i když je povoleno pro jednotlivá varování.",
    client_side_warning: "⚠️ Funguje pouze pokud je HA dashboard otevřený v prohlížeči (desktop, pevný tablet nebo aplikace Companion v popředí). Pro kritická upozornění 24/7 použijte serverovou HA automatizaci.",
    alert_push_notify: "Odeslat mobilní push notifikaci",
    alert_push_notify_help: "Když se toto varování aktivuje, odešle push notifikaci přes vybranou notify službu.",
    alert_push_notify_title: "Název notifikace (Jinja2)",
    alert_push_notify_title_help: "Název odeslaný v push notifikaci. Nechte prázdné pro použití badge štítku varování.",
    alert_push_notify_message: "Zpráva notifikace (Jinja2)",
    alert_push_notify_message_help: "Zpráva odeslaná v push notifikaci. Nechte prázdné pro použití zprávy varování.",
    alert_push_notify_data: "Payload data (YAML)",
    alert_push_notify_data_help: "Extra payload passed through to the notify service under the data key — enables actions, custom sounds, critical alerts (bypass DND), tag, grouping. String values support {state}/{{ ... }} placeholders.",
    alert_push_notify_service: "Notify služba",
    alert_camera_entity: "Kamera v overlay",
    alert_camera_entity_help: "Když se varování aktivuje, zobrazí tuto kameru v overlay banneru. Viditelné pouze v overlay, ne v kartě.",
    alert_camera_live: "📹 Live stream (místo snapshotu)",
    alert_camera_live_help: "Zobrazí živý přenos místo statického snímku. Vyžaduje kameru s podporou streamování.",
    alert_camera_in_card: "Zobrazit jako pozadí ve varování",
    alert_camera_in_card_help: "Kamera se zobrazí jako rozmazané pozadí přímo v dlaždici varování, viditelné při každé rotaci — nejen v overlay.",
    test_mode: "Testovací režim",
    test_mode_desc: "Zobrazí všechna varování jako aktivní, bez ohledu na nastavené podmínky. Rotace varování je pozastavena. Rozklikni varování v editoru pro jeho zobrazení.",
    test_mode_warning: "Nezapomeňte vypnout testovací režim před uložením!",
    history_max_events: "Historie — max počet událostí k uložení",
    history_max_events_help: "Automaticky ukládá každé varování, které se zobrazí. Klikni na 📋 pro zobrazení historie s časem a datem. Data historie se ukládá ve webovém prohlížeči.",
    history: "Historie",
    history_clear: "Prázdno",
    history_empty: "Žádné události zatím nejsou uloženy",
    clear_message: "Zpráva pokud nejsou aktivní žádná varování",
    clear_badge_label: "Nadpis varování (např. 'Vše OK', ponechte prázdné pro výchozí text)",
    clear_icon_label: "Ikona 'Vše OK' (emoji nebo mdi:)",
    clear_icon_color_label: "Barva ikony 'Vše OK'",
    clear_icon_size_label: "Velikost ikony 'Vše OK'",
    clear_theme: "Vzhled pro stav 'Vše OK'",
    alerts_list: "Nastavená varování",
    add_alert: "Nové varování",
    add_from_template: "+ Přidat ze šablony...",
    alert_entity: "Entita",
    alert_operator: "Podmínka",
    alert_state: "Hodnota",
    alert_state_help: "např. 'on', '80' (čísla s možností > < >= <=). Podporuje šablony: {{ states('input_number.x') }}",
    current_state: "Aktuální stav",
    alert_message: "Zpráva k zobrazení",
    alert_name: "Název",
    alert_name_placeholder: "např. Pohybový senzor první patro",
    alert_name_help: "Volitelné označení zobrazované jako prefix ke zprávě. (např. 'Pohyb senzor: chodba aktivní'). Užitečné při použití entity_filter pro rozlišení jednotlivých varování ve skupině.",
    alert_message_help: "Použij {state} aktuální stav, {name} název, {entity} ID entity, {device} jméno zařízení. Podporuje plně šablony HomeAssistenta: {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Priorita",
    alert_theme: "Vzhled",
    alert_icon: "Ikona",
    alert_icon_help: "Ponechte prázdné pro použití emoji podle vzhledu nebo zadejte vlastní emoji. Povolte 'Použij ikonu HA' pro zobrazení MDI ikony z HA (nebo vyberte vlastní z výběru).",
    auto_icon_preview: "Ikona automaticky",
    use_ha_icon: "Použij ikonu HA (mdi:)",
    use_entity_picture: "Použij obrázek entity jako ikonu",
    icon_image: "Vlastní obrázek (cesta nebo URL)",
    icon_image_help: "Cesta /local/ nebo plná URL. Např.: /local/icons/home.png",
    icon_color: "Barva ikony",
    icon_color_help: "CSS barva: např. #ff0000, červena, var(--error-color). Ponechte prázdné pro výchozí vzhled.",
    accent_color: "Barva přízvuku",
    accent_color_help: "Přepíše barvu ohraničení a odznaku motivu. CSS: např. #ff0000, red. Ponechte prázdné pro výchozí.",
    icon_size: "Velikost ikony",
    icon_size_help: "CSS hodnota: např. 1.2em, 24px. Ponechte prázdné pro výchozí (1.6em).",
    on_change: "Aktivovat při JAKÉKOLIV změně stavu",
    on_change_help: "Varování se spustí při jakékoliv změně stavu entity (nehledě na hodnotu stavu). Další AND/OR podmínky jsou stále vyhodnocovány. Vhodné pro čítače, časové značky, senzory bez pevného stavu.",
    trigger_delay: "⏳ Zpoždění aktivace (sekundy)",
    trigger_delay_help: "Varování se zobrazí pouze pokud podmínka zůstane splněna alespoň N sekund (jako pole 'for:' v automatizacích HA). Ponechte prázdné pro okamžité spuštění.",
    auto_dismiss_section: "Automatické potvrzení",
    auto_dismiss_after: "Automaticky skrýt po (sekundy)",
    auto_dismiss_after_help: "Varování se automaticky skryje po X vteřinách. Ponechte prázdné a varování zůstane stále aktivní.",
    show_badge: "Zobazit nadpis",
    badge_label: "Vlastní text nadpisu",
    badge_label_help: "Ponechte prázdné a použije se nadpis podle výchozího vzhledu",
    delete: "Smazat",
    duplicate_alert: "Duplikovat upozornění",
    disable_alert: "Vypnout upozornění",
    enable_alert: "Zapnout upozornění",
    alert_disabled: "VYP",
    priority_1: "1 — Kritická (červená)",
    priority_2: "2 — Varování (oranžová)",
    priority_3: "3 — Info (modrá)",
    priority_4: "4 — Nízka priorita (šeda)",
    no_alerts: "Žádná varování nastavena. Zvolte 'Nové varování' a začněte nastavovat.",
    alert_num: "Varování",
    collapse: "Zavřít",
    expand: "Upravit",
    move_up: "Nahoru",
    move_down: "Dolů",
    version: "Verze",
    op_eq: "= rovno",
    op_ne: "≠ není rovno",
    op_gt: "> větší než",
    op_lt: "< menší než",
    op_gte: "≥ větší nebo rovno",
    op_lte: "≤ menší nebo rovno",
    op_contains: "⊃ obsahuje",
    op_not_contains: "⊅ neobsahuje",
    op_older:        "⏳ starší než (sek)",
    op_newer:        "🆕 novější než (sek)",
    cycle_animation: "Animace rotace",
    anim_none:    "🚫 Žádná — okamžitá výměna",
    anim_fold:    "🃏 Fold — 3D otočení stránky",
    anim_slide:   "➡️ Slide — horizontální odsunutí",
    anim_fade:    "🌫️ Fade — prolnutí",
    anim_flip:    "🔄 Flip — výměna karty",
    anim_zoom:    "🔍 Zoom — odzoomování",
    anim_glitch:  "⚡ Glitch — digitální šum",
    anim_bounce:  "🏀 Bounce — elastické odhození",
    anim_swing:   "🎪 Swing — pendulum",
    anim_blur:    "💨 Blur — gausovo rozmazání",
    anim_split:   "✂️ Split — vertikální rozříznutí",
    anim_roll:    "🎲 Roll — rotace Y + odsun",
    anim_curtain: "🎭 Curtain — opona",
    mode_entity: "🏷️ Jedna entita",
    mode_filter: "🔎 Filtr více entit",
    mode_entity_help: "Sleduje jednu konkrétní entitu.",
    mode_filter_help: "Vytvoří samostatné upozornění pro každou entitu odpovídající aktivním filtrům.",
    filter_section: "Filtry entit",
    entity_filter: "Filtr entit (text)",
    entity_filter_help: "Zachytí všechny entity u kterých ID odpovídá nastavené šabloně. Podporuje znak * (např. sensor.battery_*_level). Zobrazí počet zachycených entit a umožní vyloučení vybraných. Použij zástupné {name}, {entity}, {state}, {device} v zobrazované zprávě.",
    entity_filter_count: "zachycených entit",
    entity_filter_excluded: "vyloučeno",
    entity_filter_zero: "Žádné odpovídající entity",
    entity_filter_exclude_tip: "Klikni na entitu pro vyloučení. Klikni znovu pro navrácení.",
    entity_filter_invert: "Inverzní výběr",
    entity_filter_exclude_label: "Vyloučit tyto entity",
    device_class: "Třída zařízení (volitelné)",
    device_class_help: "např. smoke, battery, motion — vytvoří jedno upozornění pro každou entitu s touto device_class. Alternativa k textovému filtru.",
    label_filter: "Filtr štítků HA (volitelné)",
    label_filter_help: "Zahrnuty jsou pouze entity s tímto štítkem HA. Kombinovatelné s textovým filtrem, device_class a oblastí (logika A).",
    label_filter_exclude: "Vyloučit štítky HA (volitelné)",
    label_filter_exclude_help: "Přeskočí entity s některým z těchto štítků, i když odpovídají ostatním filtrům.",
    compact: "Kompaktní rozložení",
    compact_help: "Odznak nahoře vedle ikony a zpráva na vlastním celém řádku — vhodné pro úzké sloupce.",
    snooze_menu_dismiss: "Přidat „Zavřít“ do menu 💤",
    snooze_menu_dismiss_help: "Zobrazí položku Zavřít na konci menu odložení: skryje upozornění, dokud se entita nezmění.",
    area_filter: "Filtr oblasti HA (volitelné)",
    area_filter_help: "Zahrnuty jsou pouze entity ve vybrané oblasti. Nejprve se kontroluje oblast entity, poté oblast zařízení.",
    alert_attribute: "Atribut (volitelné)",
    alert_attribute_help: "např. battery_level. Ponechte prázdné pro použití stavu entity. Podporuje vnořené cesty k atributu: např. activity.0.forecast",
    secondary_entity: "Hodnota sekundární entity (volitelné)",
    secondary_entity_help: "Zobrazí aktuální hodnotu zvolené entity na extra řádku pod hlavní zprávou varování, např. seznam dotčených zón nebo jinou informaci k varování.",
    secondary_text: "Sekundární statický text (volitelné)",
    secondary_text_help: "Pevný text zobrazený pod hlavní zprávou varování. Podporuje {state}, {name}, {entity}. Nevyžaduje žádnou další entitu.",
    show_filter_name: "Zobrazit jméno entity (podle entity_filter)",
    show_filter_state: "Zobrazit stav",
    battery_trim_name: "Odebrat příponu «Battery» z názvu",
    secondary_attribute: "Hodnota sekundárního atributu",
    show_secondary_name: "Zobraz název entity vedle stavu",
    conditions_section: "Extra podmínky",
    conditions_logic: "Logika",
    logic_and: "AND — vše musí být splněno",
    logic_or: "OR — alespoň jedna musí být splněna",
    add_condition: "Přidat podmínku",
    condition_entity: "Entita pro podmínku",
    condition_attribute: "Atribut pro podmínku",
    tap_action_section: "Akce při doteku",
    double_tap_action_section: "Akce při dvojdoteku",
    hold_action_section: "Akce při podržení (500ms)",
    clear_tap_action_section: "Dotek na kartě 'Vše OK'",
    clear_double_tap_action_section: "Dvojdotek na kartě 'Vše OK'",
    clear_hold_action_section: "Podržení na kartě 'Vše OK' (500ms)",
    snooze_action_section: "Akce odložení - spuštěno po kliknutí na tlačítko 💤",
    card_override_section: "Vlastní karta 🃏",
    card_override_help: "Nahradí téma libovolnou nativní kartou HA (tile, entity, button…). Použijte 'this.entity_id' jako zástupný symbol pro entitu upozornění. Nechte prázdné pro použití normálního tématu.",
    persistent: "Trvalý alarm 🔒",
    persistent_help: "Zůstává viditelný i po návratu senzoru do normálu. Stiskněte ✕ pro zavření.",
    group_section: "Seskupit upozornění 🗂️",
    group: "Povolit seskupení",
    group_min: "Minimum pro seskupení",
    group_min_help: "Minimální počet aktivních entit před zobrazením souhrnu skupiny (výchozí: 3).",
    group_message: "Zpráva skupiny",
    group_message_help: "Použijte {count} pro počet aktivních upozornění a {names} pro seznam jmen. Např. '{count} senzorů aktivních'. Podporuje {{ states('sensor.x') }}.",
    group_secondary_text: "Sekundární text skupiny",
    group_secondary_text_help: "Sekundární řádek pod zprávou skupiny. Podporuje {count} a {names}. Pokud není nastaveno, zobrazí seznam jmen.",
    group_expanded_message: "Zpráva položky (rozbaleno)",
    group_expanded_message_help: "Zpráva pro každou entitu v rozbalené skupině. Použijte {state}, {name}, {entity}, {device}, {area}. Podporuje {{ states('sensor.x') }}.",
    group_tap_action_section: "Akce při doteku skupiny",
    group_hold_action_section: "Akce při dlouhém doteku skupiny",
    timer_theme_category: "Časovač",
    message_placeholder_hint: "Zástupná slova: {name} název entity, {state} stav, {entity} ID entity, {device} název zařízení, {area} oblast",
    timer_placeholder_hint: "Použijte {timer} v těle zprávy pro zobrazení odpočtu (např. 'Vypnuto za {timer}')",
    action_type: "Typ akce",
    action_none: "Žádná",
    action_call_service: "Spustit službu",
    action_navigate: "Navigovat na stránku",
    action_more_info: "Více info",
    action_url: "Otevřít URL",
    action_service: "HA služba",
    action_target: "Cílová entita",
    action_service_data: "Extra data (volitelně JSON)",
    action_navigate_path: "Cesta (např. /lovelace/home)",
    action_url_path: "URL k otevření",
    action_assist: "Hlasový asistent",
    action_dismiss: "Trvale zavřít",
    action_undismiss: "Obnovit zamítnutá",
    action_dismiss_group: "Zavřít celou skupinu",
    action_pipeline_id: "Pipeline (prázdné = výchozí)",
    action_pipeline_id_help: "ID hlasového pipeline. Nechte prázdné pro použití výchozího pipeline.",
    action_start_listening: "Začít naslouchat",
    action_confirmation: "Vyžádat potvrzení",
    action_confirmation_help: "Zobrazí dialogové okno \"Jste si jistí?\" před provedením akce. Užitečné pro destruktivní operace, jako je deaktivace alarmu nebo odemykání dveří.",
    action_confirmation_text: "Zpráva potvrzení (volitelné)",
    action_confirmation_placeholder: "Opravdu chcete provést tuto akci?",
    delete_item: "Smazat",
    section_overlay: "Překryvné oznámení 🔔",
    overlay_mode: "Zobraz překryvné oznámení při spuštění varování",
    overlay_mode_help: "Zobrazí pevný baner v horní části obrazovky jakmile je nějaké varování aktivováno - viditelné z jakéhokoliv ovládacího panelu.",
    overlay_position: "Pozice",
    overlay_pos_top: "Nahoře",
    overlay_pos_bottom: "Dole",
    overlay_pos_center: "Uprostřed",
    overlay_duration: "Doba zobrazení (sekundy, 0 = ruční zavření)",
    overlay_duration_help: "Počet sekund před automatickým skrytím baneru. Nastavte na 0 pro ruční zavření.",
    overlay_scale: "Velikost baneru",
    overlay_scale_help: "Zvětšení textu a ikony pro lepší viditelnost na dálku.",
    overlay_how_works: "Baner se zobrazí pouze pokud karta s varováními není na obrazovce viditelná - uživatel je na jiném ovládícím panelu nebo je karta mimo obrazovku. Nezobrazuje se redundantně.",
    overlay_min_priority: "Minimální priorita pro overlay",
    overlay_min_priority_help: "Zobrazit banner overlay pouze pro upozornění s prioritou ≤ této hodnotě (1=Kritické, 2=Varování, 3=Info, 4=Nízká). Nechte prázdné pro všechna upozornění.",
    overlay_dismissible: "Povolit ruční zavření",
    overlay_dismissible_help: "Když je vypnuto, banner se nikdy sám neschová a nemá zavírací tlačítko — zůstane dokud se podmínka nevyřeší. Užitečné pro sdílené dashboardy.",
    overlay_rotation: "Střídat mezi více upozorněními",
    overlay_rotation_help: "Když je současně aktivních více upozornění, banner mezi nimi střídá s počítadlem 1/N — stejně jako karta.",
    overlay_rotation_interval: "Interval střídání (sekundy)",
    overlay_rotation_interval_help: "Sekundy zobrazení každého upozornění před přepnutím na další.",
    overlay_layout: "Rozvržení",
    overlay_layout_banner: "Baner (klasický)",
    overlay_layout_toast: "Toast (kompaktní oznámení)",
    overlay_layout_help: "Toast je kompaktní tmavé oznámení s barevným obrysem, jako na telefonu nebo počítači. Nejlépe vypadá v rohu.",
    overlay_pos_top_left: "Vlevo nahoře",
    overlay_pos_top_right: "Vpravo nahoře",
    overlay_pos_bottom_left: "Vlevo dole",
    overlay_pos_bottom_right: "Vpravo dole",
    overlay_appearance: "Vzhled",
    overlay_width: "Šířka",
    overlay_height: "Minimální výška",
    overlay_margin: "Vzdálenost od okraje obrazovky",
    overlay_padding: "Vnitřní odsazení",
    overlay_border_radius: "Zaoblení rohů",
    overlay_size_help: "Volitelné. Číslo se bere jako pixely (410), nebo použijte velikost CSS, např. 26rem nebo 90%. Ponechte prázdné pro výchozí hodnotu.",
    overlay_opacity: "Neprůhlednost pozadí (%)",
    overlay_opacity_help: "100 = plně neprůhledné. Při nižších hodnotách prosvítá dashboard.",
    overlay_ha_theme: "Použít barvy vzhledu Home Assistant",
    overlay_ha_theme_help: "Baner převezme barvu pozadí karet a barvu textu z vašeho vzhledu místo barevného pozadí.",
    overlay_stack: "Skládat více oznámení pod sebe",
    overlay_stack_help: "Zobrazí jedno oznámení pro každé aktivní upozornění, jedno pod druhým, místo jednoho po druhém. Nelze použít společně se střídáním.",
    overlay_stack_max: "Maximální počet oznámení na obrazovce",
    overlay_tap_action: "Dotyk spustí akci při doteku daného upozornění",
    overlay_tap_action_help: "Dotyk na baner spustí akci při doteku daného upozornění (navigace, URL, více info nebo spuštění služby) a zavře ho.",
    overlay_alert_section: "Obsah překryvného oznámení",
    overlay_source_name: "Název zdroje",
    overlay_source_name_help: "Zobrazí se místo nadpisu, např. název aplikace nebo integrace. Šablony jsou podporovány.",
    overlay_source_icon: "Ikona zdroje",
    overlay_source_icon_help: "Ikona mdi: nebo emoji zobrazené vedle názvu zdroje.",
    overlay_source_logo: "Logo zdroje (URL obrázku)",
    overlay_source_logo_help: "Malý obrázek zobrazený vedle názvu zdroje, např. /local/logo.png. Použije se místo ikony zdroje.",
    overlay_thumbnail: "Náhled (URL obrázku nebo šablona)",
    overlay_thumbnail_help: "Obrázek zobrazený vlevo v baneru místo ikony: plakát, obal, snímek. Přijímá URL, cestu /local/ nebo šablonu, která je vrací.",
    overlay_thumbnail_width: "Šířka náhledu",
    overlay_thumbnail_height: "Výška náhledu",
    alert_overlay: "Zobrazit v overlay",
    alert_overlay_help: "Deaktivujte pro vyloučení tohoto upozornění z banneru overlay. Zůstane viditelné v normální kartě.",
    disable_animation: "Zakázat animace 🎬",
    disable_animation_help: "Zakáže všechny okolní animace ve smyčce (pulsování, blikání, houpání ikon, efekty počasí) pro všechna upozornění. Přechody cyklu a posouvání tickeru nejsou ovlivněny.",
    disable_animation_alert_help: "Zakáže okolní animace pro toto jednotlivé upozornění (pulsování, blikání, houpání ikon). Přepisuje globální nastavení.",
    visible_to_section: "👤 Zobrazit pro uživatele",
    visible_to_label: "Viditelné pro",
    visible_to_all: "Všichni (výchozí)",
    visible_to_admin: "Pouze administrátoři",
    visible_to_non_admin: "Mimo administrátory",
    visible_to_custom: "Konkrétní uživatelé...",
    visible_to_help: "Zobrazí varování podle typu uživatele v HomeAssistentovi. S volbou 'Konkrétní uživatelé' vložte čárkou oddělená jména uživatelů.",
    visible_to_users_label: "Uživatelská jména (oddělena čárkou)",
    visible_to_loading: "Nahrávám uživatele...",
    time_range_section: "🕐 Časový interval",
    time_range_from: "Od (HH:MM)",
    time_range_to: "Do (HH:MM)",
    time_range_help: "Zobrazí varování pouze v nastaveném časovém intervalu. Podporuje přechod přes půlnoc mezi dny (např. 22:00–06:00). Ponechte prázdné pro zobrazení varování kdykoli.",
    card_border: "Zobrazit okraje a název",
    card_border_help: "Přidá standardní okraje Home Assistenta okolo karty. Zobrazí kartu, pokud nejsou aktivní žádná varování, namísto úplného schování karty.",
    card_background: "Vlastní pozadí / průhlednost",
    card_background_help: "Zapněte pro použití proměnné tématu HA (--ha-card-background). Zadejte CSS hodnotu pro pevnou barvu, např. rgba(0,0,0,0.5).",
    music_player_controls: "Ovládání hudebního přehrávače",
    music_player_controls_help: "Zobrazí přehrát/pozastavit, předchozí, další a ztlumit s obalem alba jako pozadím. Funguje pouze když je entita media_player.",
    music_player_color: "Barva zvýraznění",
    music_show_art: "Zobrazit obal alba",
    music_show_title: "Zobrazit název skladby",
    music_show_artist: "Zobrazit interpreta",
    music_show_controls: "Zobrazit ovládání přehrávání",
    music_show_power: "Tlačítko napájení",
    music_show_player_picker: "Výběr přehrávače",
    music_compact_layout: "Kompaktní rozložení (metadata vpravo nahoře)",
    music_compact_show_badge: "Odznak NOW PLAYING (kompaktní rozložení)",
  },
  pt: {
    tab_general: "Geral",
    tab_alerts: "Alertas",
    tab_overlay: "Overlay",
    tab_allclear: "Tudo Limpo",
    back: "Voltar",
    all_clear_disabled_help: "Ative 'Tudo Limpo' para configurar a mensagem de ausência de alertas.",
    tab_layout: "Layout",
    hub_desc_general: "Ciclo, silenciar e histórico",
    hub_desc_layout: "Tema, altura do card e aparência visual",
    hub_desc_overlay: "Banner global em todos os dashboards",
    hub_desc_alerts: "Gerenciar condições de alerta",
    hub_desc_allclear: "Mensagem quando não há alertas ativos",
    hub_star_github: "Favoritar no GitHub",
    hub_report_issue: "Reportar um problema",
    hub_welcome: "Bem-vindo! Configure seu card selecionando uma seção abaixo.",
    clear_display_mode_label: "Modo de exibição",
    clear_mode_message: "💬 Mensagem personalizada",
    clear_mode_clock: "🕐 Relógio",
    clear_mode_weather: "🌤 Clima",
    clear_mode_weather_clock: "🌤🕐 Clima + Relógio",
    clear_mode_forecast: "📅 Previsão semanal",
    clear_mode_weather_forecast: "🌤📅 Clima + Previsão (alternando)",
    weather_forecast_interval: "Intervalo de alternância (segundos)",
    weather_forecast_interval_help: "Segundos entre a exibição do clima e da previsão",
    clear_weather_entity_label: "Entidade de clima (weather.*)",
    clear_weather_sensors_title: "Sensores personalizados (opcional)",
    clear_weather_temperature_entity: "Temperatura (sensor local)",
    clear_weather_humidity_entity: "Umidade (sensor local)",
    clear_weather_temp_high_entity: "Temperatura máxima de hoje (sensor)",
    clear_weather_temp_low_entity: "Temperatura mínima de hoje (sensor)",
    clear_weather_aqi_entity: "Qualidade do ar / PM2.5 (sensor)",
    clear_weather_extra_title: "Valores extra (qualquer entidade)",
    clear_weather_extra_add: "Adicionar valor",
    clear_weather_extra_entity: "Entidade",
    clear_weather_extra_icon: "Ícone (opcional)",
    clear_weather_extra_name: "Rótulo (opcional)",
    clear_clock_show_date: "Mostrar data",
    clear_clock_12h: "Formato 12 horas (AM/PM)",
    clear_clock_show_seconds: "Mostrar segundos",
    clear_forecast_show_date: "Mostrar data na previsão",
    clear_forecast_show_rain: "Mostrar chuva na previsão",
    clear_clock_size: "Tamanho do relógio",
    clear_clock_size_help: "1 = normal, 1.5 = 50% maior, 2 = o dobro. Apenas a hora, não a data.",
    clear_clock_date_label: "Posição da data",
    clear_clock_style_label: "Estilo do relógio",
    clear_clock_colors_title: "Cores personalizadas (opcional)",
    clear_clock_color: "Cor dos dígitos",
    clear_clock_date_color: "Cor da data",
    clear_clock_background: "Cor de fundo",
    clear_weather_style_label: "Estilo do badge de clima",
    clear_disable_animation: "Desativar animações do clima",
    clear_disable_animation_help: "Congela sol, nuvens, estrelas e efeitos atmosféricos no widget Tudo Certo.",
    style_default: "Padrão",
    style_aurora: "🌌 Aurora",
    style_gold: "✨ Gold",
    style_matrix: "🟢 Matrix",
    style_frosted: "🧊 Frosted",
    style_solid: "⬛ Solid",
    style_minimal: "◻ Minimal",
    style_stage:     "🎭 Stage",
    style_split:     "▌▐ Split",
    style_cinematic: "🎬 Cinematic",
    style_wallpanel: "📺 Wallpanel",
    date_position_above: "⬆ Acima do horário",
    date_position_below: "⬇ Abaixo do horário",
    cycle_interval: "Intervalo do ciclo (segundos)",
    cycle_interval_help: "Segundos entre alertas quando há mais de um ativo",
    show_widget_in_cycle: "Mostrar clima/hora no ciclo",
    section_all_clear: "Card 'tudo limpo'",
    section_layout: "Layout & Aparência",
    section_cycling: "Ciclo & Animação",
    section_snooze: "Silenciar 💤",
    section_history: "Histórico",
    section_automation: "Automação",
    active_state_entity: "Entidade de estado ativo",
    active_state_entity_help: "Escreve on/off num input_boolean quando os alertas ficam ativos ou se limpam",
    active_state_entity_warning: "⚠️ Funciona apenas enquanto a aba do navegador com este dashboard estiver aberta (ex. tablet fixo). Se a aba for fechada, o boolean não é atualizado.",
    show_when_clear: "Mostrar quando não há alertas ativos",
    large_buttons: "Botões grandes sempre visíveis (💤 e 📋)",
    ha_theme: "Adaptar ao tema do HA (compatível com Mushroom e todos os temas globais)",
    swipe_to_snooze: "Deslizar para a esquerda para silenciar 💤 (ideal para mobile)",
    vertical: "Layout vertical (ícone no topo, texto abaixo, centralizado)",
    text_align_center: "Texto centralizado (útil para layout Panel muito largo)",
    card_height: "Altura fixa do card (px)",
    card_height_help: "Fixa a altura para evitar deslocamentos de layout quando os alertas mudam. Deixe vazio para altura automática.",
    card_height_fill: "Preencher a altura fixa",
    card_height_fill_help: "Estica o bloco do alerta por toda a altura, para que alertas curtos tenham o mesmo tamanho dos longos.",
    font_scale: "Font scale (for HD/4K displays)",
    font_scale_help: "Zooms text + icons + padding proportionally. 1 = normal, 1.5 = 50% larger, 2 = double. Use for wall panels or large TVs. You may need to bump grid_options.rows.",
    card_border: "Mostrar borda e nome do card",
    card_border_help: "Adiciona a borda padrão do Home Assistant ao redor do card. Quando não há alertas ativos, mostra um espaço reservado com o nome do card em vez de ocultá-lo completamente.",
    card_background: "Fundo personalizado / transparência",
    card_background_help: "Ativar para usar a variável do tema HA (--ha-card-background). Insira um valor CSS para cor fixa, ex. rgba(0,0,0,0.5).",
    show_snooze_bar: "Mostrar barra de reativação do silenciar 💤",
    show_dismiss_bar: "Mostrar barra de alertas dispensados 🔕",
    show_snooze_button: "Mostrar botão de silenciar 💤",
    show_history_button: "Mostrar botão de histórico 📋",
    show_counter: "Mostrar contador de alertas (1/3)",
    secondary_value_align: "Posição do valor secundário",
    secondary_value_align_below: "Abaixo do título (padrão)",
    secondary_value_align_right: "À direita do título",
    snooze_default_duration: "Comportamento do silenciar 💤",
    snooze_default_duration_help: "Menu de duração: toque em 💤 abre um menu para escolher quanto tempo silenciar. Duração fixa: toque em 💤 silencia imediatamente sem menu.",
    snooze_option_menu: "Mostrar menu de duração (como antes)",
    snooze_duration: "Duração do silenciar para este alerta 💤",
    snooze_duration_help: "Substitui a configuração global. Vazio = usar global.",
    snooze_duration_menu: "Menu de duração",
    snooze_duration_global: "Usar configuração global",
    sound_enabled: "Reproduzir um som quando um alerta aparecer",
    sound_enabled_help: "Reproduz um tom gerado automaticamente quando um alerta fica ativo. O tom varia por categoria (Crítico = bipe agudo duplo, Aviso = bipe médio, Info = bipe suave, OK = carrilhão). Requer permissão de reprodução automática do navegador.",
    sound_url: "URL de áudio personalizado (global)",
    sound_url_help: "URL de um arquivo .mp3 ou .wav para usar em vez do som gerado. Deixe vazio para o tom gerado.",
    alert_sound: "Som habilitado para este alerta",
    alert_sound_url: "URL de áudio personalizado para este alerta",
    alert_sound_url_help: "Substitui a URL global. Deixe vazio para usar a global.",
    tab_tts: "Texto para Fala",
    hub_desc_tts: "Ler alertas em voz alta",
    tts_how_works: "Como funciona",
    tts_how_standard: "Padrão (Google Home, Sonos, Piper…): escolha um media player e um motor TTS. O motor é detectado automaticamente se não definido.",
    tts_how_alexa: "Alexa / notify / mobile: escolha o serviço notify correspondente. O card chama notify.NOME diretamente — sem necessidade de motor TTS.",
    tts_how_peralert: "Cada alerta pode habilitar TTS com o toggle 🗣️ em seu painel de configuração, e substituir o alto-falante, motor ou serviço notify.",
    tts_master_toggle: "Habilitar Texto para Fala (TTS)",
    tts_master_toggle_help: "Interruptor principal. Quando desligado, nenhum alerta lê sua mensagem em voz alta, mesmo que o TTS esteja habilitado em alertas individuais.",
    section_tts: "🗣️ Texto para Fala (TTS)",
    tts_entity_global: "Alto-falante TTS padrão (media player)",
    tts_entity_global_help: "Media player usado como alto-falante padrão para todos os alertas com TTS. Pode ser substituído por alerta.",
    tts_engine_global: "Motor TTS (opcional)",
    tts_engine_global_help: "Entidade TTS a usar (ex. tts.piper, tts.home_assistant_cloud). Detectado automaticamente se não definido.",
    tts_notify_service: "Serviço notify (Alexa / mobile)",
    tts_notify_service_help: "Nome do serviço notify para usar em vez de tts.speak (ex. alexa_media_echo_cozinha). Quando definido, os campos de alto-falante e motor são ignorados.",
    tts_notify_type: "Tipo de notificação Alexa",
    tts_notify_type_tts: "tts (dispositivo individual)",
    tts_notify_type_announce: "announce (grupo / multiroom)",
    alert_tts: "Anúncio de voz TTS",
    alert_tts_help: "Quando o alerta fica ativo, a mensagem é lida em voz alta pelo media player ou serviço notify configurado.",
    alert_tts_entity: "Alto-falante TTS (substitui o global)",
    alert_tts_engine: "Motor TTS (substitui o global)",
    alert_tts_notify_service: "Serviço notify (substitui o global)",
    alert_tts_notify_type: "Tipo de notificação (substitui o global)",
    alert_tts_message: "Texto TTS personalizado",
    alert_tts_message_help: "Texto alternativo para ler em voz alta. Se vazio, usa a mensagem do alerta.",
    section_push_notify: "📱 Notificações push",
    push_notify_master_toggle: "Habilitar notificações push móveis",
    push_notify_master_toggle_help: "Interruptor principal. Quando desligado, nenhum alerta envia uma notificação push, mesmo que habilitado em alertas individuais.",
    client_side_warning: "⚠️ Funciona apenas enquanto um painel HA estiver aberto num navegador (desktop, tablet fixo, ou app Companion em primeiro plano). Para alertas críticos 24/7, use uma automação HA server-side.",
    alert_push_notify: "Enviar notificação push móvel",
    alert_push_notify_help: "Quando este alerta for ativado, envia uma notificação push via o serviço notify selecionado.",
    alert_push_notify_title: "Título da notificação (Jinja2)",
    alert_push_notify_title_help: "Título enviado na notificação push. Deixe vazio para usar o rótulo badge do alerta.",
    alert_push_notify_message: "Mensagem da notificação (Jinja2)",
    alert_push_notify_message_help: "Mensagem enviada na notificação push. Deixe vazio para usar a mensagem do alerta.",
    alert_push_notify_data: "Payload data (YAML)",
    alert_push_notify_data_help: "Extra payload passed through to the notify service under the data key — enables actions, custom sounds, critical alerts (bypass DND), tag, grouping. String values support {state}/{{ ... }} placeholders.",
    alert_push_notify_service: "Serviço notify",
    alert_camera_entity: "Câmera no overlay",
    alert_camera_entity_help: "Quando o alerta disparar, mostra esta câmera no banner overlay. Visível apenas no overlay, não no card.",
    alert_camera_live: "📹 Live stream (em vez de snapshot)",
    alert_camera_live_help: "Mostra um live stream em vez de um snapshot estático. Requer uma câmera com suporte a streaming.",
    alert_camera_in_card: "Mostrar como fundo no alerta",
    alert_camera_in_card_help: "A câmera aparece como fundo desfocado no slide do alerta, visível a cada rotação — não apenas no overlay.",
    test_mode: "Modo de teste",
    test_mode_desc: "Mostra todos os alertas como ativos, ignorando as condições. A animação de ciclo está pausada — expanda um alerta no editor para pré-visualizá-lo instantaneamente no card.",
    test_mode_warning: "Lembre-se de desativar o modo de teste antes de salvar!",
    history_max_events: "Histórico — máximo de eventos a manter",
    history_max_events_help: "Registra automaticamente cada alerta que fica ativo. Toque em 📋 no card para ver o histórico com data/hora. Os dados são armazenados no navegador.",
    history: "Histórico",
    history_clear: "Limpar",
    history_empty: "Nenhum evento registrado ainda",
    clear_message: "Mensagem quando não há alertas ativos",
    clear_badge_label: "Rótulo do badge (ex. 'Tudo bem', deixe vazio para o padrão)",
    clear_icon_label: "Ícone 'tudo bem' (emoji ou mdi:)",
    clear_icon_color_label: "Cor do ícone 'tudo bem'",
    clear_icon_size_label: "Tamanho do ícone 'tudo bem'",
    clear_theme: "Tema para o estado 'tudo limpo'",
    alerts_list: "Alertas configurados",
    add_alert: "Adicionar alerta",
    add_from_template: "+ Adicionar do modelo...",
    alert_entity: "Entidade",
    alert_operator: "Condição",
    alert_state: "Valor",
    alert_state_help: "ex. 'on', '80' (numérico com > < >= <=). Suporta templates: {{ states('input_number.x') }}",
    current_state: "Estado atual",
    alert_message: "Mensagem a exibir",
    alert_name: "Nome / Rótulo",
    alert_name_placeholder: "ex. Sensores de movimento andar 1",
    alert_name_help: "Rótulo opcional mostrado como prefixo à mensagem (ex. 'Sensores de movimento: corredor ativo'). Útil com entity_filter para distinguir grupos de alertas.",
    alert_message_help: "Use {state} valor ao vivo, {name} nome, {entity} ID da entidade, {device} nome do dispositivo. Também suporta templates HA completos: {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Prioridade",
    alert_theme: "Tema",
    alert_icon: "Ícone",
    alert_icon_help: "Deixe vazio para usar o emoji do tema. Insira um emoji personalizado. Ative 'Usar ícone HA' para mostrar automaticamente o ícone MDI da entidade (ou escolha um com o seletor).",
    auto_icon_preview: "Ícone automático da entidade",
    use_ha_icon: "Usar ícone do Home Assistant (mdi:)",
    use_entity_picture: "Usar imagem da entidade como ícone",
    icon_image: "Imagem personalizada (caminho ou URL)",
    icon_image_help: "Caminho /local/ ou URL completa. Ex: /local/icons/home.png",
    icon_color: "Cor do ícone",
    icon_color_help: "Cor CSS: ex. #ff0000, red, var(--error-color). Deixe vazio para o padrão do tema.",
    accent_color: "Cor de destaque",
    accent_color_help: "Substitui a cor da borda e do badge do tema. CSS: ex. #ff0000, red. Deixe vazio para o padrão do tema.",
    icon_size: "Tamanho do ícone",
    icon_size_help: "Valor CSS: ex. 1.2em, 24px. Deixe vazio para o padrão do tema (1.6em).",
    on_change: "Disparar em QUALQUER mudança de estado",
    on_change_help: "O alerta dispara sempre que o estado da entidade muda (qualquer valor). As condições AND/OR extras ainda são avaliadas. Ideal para eventos: contadores, timestamps, sensores sem estados fixos.",
    trigger_delay: "⏳ Atraso de ativação (segundos)",
    trigger_delay_help: "O alerta só aparece se a condição permanecer verdadeira por pelo menos N segundos (como o campo 'for:' das automações HA). Deixe vazio para disparar imediatamente.",
    auto_dismiss_section: "Ocultação automática",
    auto_dismiss_after: "Ocultar automaticamente após (segundos)",
    auto_dismiss_after_help: "O alerta se oculta automaticamente após N segundos. Deixe vazio para mantê-lo sempre visível.",
    show_badge: "Mostrar badge",
    badge_label: "Rótulo do badge personalizado",
    badge_label_help: "Deixe vazio para usar o rótulo padrão do tema",
    delete: "Excluir",
    duplicate_alert: "Duplicar alerta",
    disable_alert: "Desativar alerta",
    enable_alert: "Ativar alerta",
    alert_disabled: "DESL",
    priority_1: "1 — Crítico (vermelho)",
    priority_2: "2 — Aviso (laranja)",
    priority_3: "3 — Info (azul)",
    priority_4: "4 — Baixa prioridade (cinza)",
    no_alerts: "Nenhum alerta configurado. Clique em 'Adicionar alerta' para começar.",
    alert_num: "Alerta",
    collapse: "Fechar",
    expand: "Editar",
    move_up: "Subir",
    move_down: "Descer",
    version: "Versão",
    op_eq: "= igual a",
    op_ne: "≠ diferente de",
    op_gt: "> maior que",
    op_lt: "< menor que",
    op_gte: "≥ maior ou igual",
    op_lte: "≤ menor ou igual",
    op_contains: "⊃ contém",
    op_not_contains: "⊅ não contém",
    op_older:        "⏳ mais antigo que (seg)",
    op_newer:        "🆕 mais recente que (seg)",
    cycle_animation: "Animação de transição",
    anim_none:    "🚫 Nenhuma — troca instantânea",
    anim_fold:    "🃏 Fold — virada 3D",
    anim_slide:   "➡️ Slide — deslizamento horizontal",
    anim_fade:    "🌫️ Fade — dissolução cruzada",
    anim_flip:    "🔄 Flip — virada de card",
    anim_zoom:    "🔍 Zoom — escala",
    anim_glitch:  "⚡ Glitch — ruído digital",
    anim_bounce:  "🏀 Bounce — mola elástica",
    anim_swing:   "🎪 Swing — pêndulo",
    anim_blur:    "💨 Blur — dissolução gaussiana",
    anim_split:   "✂️ Split — divisão vertical",
    anim_roll:    "🎲 Roll — rotateY + slide",
    anim_curtain: "🎭 Curtain — abertura de teatro",
    mode_entity: "🏷️ Entidade única",
    mode_filter: "🔎 Filtro multi-entidade",
    mode_entity_help: "Monitora uma entidade específica.",
    mode_filter_help: "Gera um alerta separado para cada entidade que corresponde aos filtros ativos.",
    filter_section: "Filtros de entidade",
    entity_filter: "Filtro de entidade (texto)",
    entity_filter_help: "Corresponde a todas as entidades cujo ID ou nome contém este texto. Suporta wildcard * (ex. sensor.battery_*_level). Clique no contador para pré-visualizar a lista e usar 'Inverter seleção'. Use {name}, {entity}, {state}, {device} na mensagem.",
    entity_filter_count: "entidades encontradas",
    entity_filter_excluded: "excluídas",
    entity_filter_zero: "Nenhuma entidade encontrada",
    entity_filter_exclude_tip: "Clique em uma entidade para excluí-la — clique novamente para reincluí-la",
    entity_filter_invert: "Inverter seleção",
    entity_filter_exclude_label: "Excluir estas entidades",
    device_class: "Classe do dispositivo (opcional)",
    device_class_help: "ex. smoke, battery, motion — cria um alerta para cada entidade com esta device_class. Alternativa ao filtro de texto.",
    label_filter: "Filtro de etiqueta HA (opcional)",
    label_filter_help: "Corresponde apenas a entidades que têm esta etiqueta HA. Combinável com filtro de texto, device_class e área (lógica AND).",
    label_filter_exclude: "Excluir etiquetas HA (opcional)",
    label_filter_exclude_help: "Ignora entidades que tenham alguma destas etiquetas, mesmo que correspondam aos outros filtros.",
    compact: "Layout compacto",
    compact_help: "Badge em cima ao lado do ícone e mensagem numa linha inteira — útil em colunas estreitas.",
    snooze_menu_dismiss: "Adicionar “Dispensar” ao menu 💤",
    snooze_menu_dismiss_help: "Mostra um item Dispensar no fim do menu de silenciar: oculta o alerta até a entidade mudar.",
    area_filter: "Filtro de área HA (opcional)",
    area_filter_help: "Corresponde apenas a entidades na área selecionada. Verifica a área da entidade primeiro, depois volta para a área do dispositivo.",
    alert_attribute: "Atributo (opcional)",
    alert_attribute_help: "ex. battery_level — deixe vazio para usar o estado da entidade. Suporta caminhos aninhados: ex. activity.0.forecast",
    secondary_entity: "Entidade de valor secundário (opcional)",
    secondary_entity_help: "Mostra o valor ao vivo desta entidade como uma linha extra abaixo da mensagem. Ex. um sensor listando zonas abertas ou alertas ativos.",
    secondary_text: "Texto secundário estático (opcional)",
    secondary_text_help: "Texto fixo mostrado abaixo da mensagem. Suporta {state}, {name}, {entity}. Não requer entidade sensor.",
    show_filter_name: "Mostrar nome da entidade (de entity_filter)",
    show_filter_state: "Mostrar estado",
    battery_trim_name: "Remover sufixo «Battery» do nome",
    secondary_attribute: "Atributo de valor secundário",
    show_secondary_name: "Mostrar nome da entidade ao lado do valor",
    conditions_section: "Condições extras",
    conditions_logic: "Lógica",
    logic_and: "AND — todas devem corresponder",
    logic_or: "OR — pelo menos uma deve corresponder",
    add_condition: "Adicionar condição",
    condition_entity: "Entidade de condição",
    condition_attribute: "Atributo de condição",
    tap_action_section: "Ação de toque",
    double_tap_action_section: "Ação de toque duplo",
    hold_action_section: "Ação de pressão longa (500ms)",
    clear_tap_action_section: "Toque no card 'tudo limpo'",
    clear_double_tap_action_section: "Toque duplo no card 'tudo limpo'",
    clear_hold_action_section: "Pressão longa no card 'tudo limpo' (500ms)",
    snooze_action_section: "Ação de silenciar 💤 — executada ao tocar no botão de silenciar",
    card_override_section: "Cartão personalizado 🃏",
    card_override_help: "Substitui o tema por qualquer cartão nativo HA (tile, entity, button…). Use 'this.entity_id' como marcador para a entidade do alerta. Deixe vazio para usar o tema normal.",
    persistent: "Alarme persistente 🔒",
    persistent_help: "Permanece visível mesmo após o sensor retornar ao normal. Pressione ✕ para descartar.",
    group_section: "Agrupar alertas 🗂️",
    group: "Ativar agrupamento",
    group_min: "Mínimo para agrupar",
    group_min_help: "Número mínimo de entidades ativas antes de exibir o resumo do grupo (padrão: 3).",
    group_message: "Mensagem do grupo",
    group_message_help: "Use {count} para o número de alertas ativos e {names} para a lista de nomes. Ex.: '{count} sensores ativos'. Suporta {{ states('sensor.x') }}.",
    group_secondary_text: "Texto secundário do grupo",
    group_secondary_text_help: "Linha secundária abaixo da mensagem do grupo. Suporta {count} e {names}. Se não definido, mostra a lista de nomes.",
    group_expanded_message: "Mensagem individual (expandida)",
    group_expanded_message_help: "Mensagem para cada entidade quando o grupo está expandido. Use {state}, {name}, {entity}, {device}, {area}. Suporta {{ states('sensor.x') }}.",
    group_tap_action_section: "Ação de toque no grupo",
    group_hold_action_section: "Ação de pressão longa no grupo",
    timer_theme_category: "Temporizador",
    message_placeholder_hint: "Espaços reservados: {name} nome da entidade, {state} estado, {entity} ID da entidade, {device} nome do dispositivo, {area} área",
    timer_placeholder_hint: "Use {timer} na mensagem para mostrar a contagem regressiva (ex. 'Desabilitado por {timer}')",
    action_type: "Tipo de ação",
    action_none: "Nenhuma",
    action_call_service: "Chamar serviço",
    action_navigate: "Navegar para página",
    action_more_info: "Mais informações",
    action_url: "Abrir URL",
    action_service: "Serviço HA",
    action_target: "Entidade alvo",
    action_service_data: "Dados extras (JSON opcional)",
    action_navigate_path: "Caminho (ex. /lovelace/home)",
    action_url_path: "URL a abrir",
    action_assist: "Assistente de voz",
    action_dismiss: "Dispensar",
    action_undismiss: "Restaurar dispensados",
    action_dismiss_group: "Dispensar todo o grupo",
    action_pipeline_id: "Pipeline (vazio = padrão)",
    action_pipeline_id_help: "ID do pipeline de voz. Deixe vazio para usar o pipeline padrão.",
    action_start_listening: "Iniciar escuta",
    action_confirmation: "Pedir confirmación",
    action_confirmation_help: "Mostra um diálogo \"Tem certeza?\" antes de executar a ação. Útil para operações destrutivas como desarmar um alarme ou destrancar portas.",
    action_confirmation_text: "Mensaje de confirmación (opcional)",
    action_confirmation_placeholder: "Tem certeza de que deseja executar esta ação?",
    delete_item: "Excluir",
    section_overlay: "Notificação Overlay 🔔",
    overlay_mode: "Mostrar banner overlay quando um alerta disparar",
    overlay_mode_help: "Exibe um banner fixo no topo da tela quando um novo alerta fica ativo — visível de qualquer visualização do dashboard.",
    overlay_position: "Posição",
    overlay_pos_top: "Topo",
    overlay_pos_bottom: "Rodapé",
    overlay_pos_center: "Centro",
    overlay_duration: "Duração (segundos, 0 = apenas fechar manualmente)",
    overlay_duration_help: "Segundos antes do banner ser ocultado automaticamente. Defina como 0 para exigir fechamento manual.",
    overlay_scale: "Tamanho do banner",
    overlay_scale_help: "Escala o texto e o ícone para melhor visibilidade à distância.",
    overlay_how_works: "O banner aparece apenas quando o card não está visível na tela — em uma visualização diferente ou rolado para fora da vista. Nenhum banner redundante quando o alerta já está visível.",
    overlay_min_priority: "Prioridade mínima para overlay",
    overlay_min_priority_help: "Mostrar o banner overlay apenas para alertas com prioridade ≤ este valor (1=Crítico, 2=Aviso, 3=Info, 4=Baixo). Deixar vazio para mostrar todos.",
    overlay_dismissible: "Permitir fechamento manual",
    overlay_dismissible_help: "Quando desligado, o banner nunca se oculta automaticamente e não tem botão de fechar — permanece até a condição se resolver. Útil em dashboards compartilhados.",
    overlay_rotation: "Alternar entre múltiplos alertas",
    overlay_rotation_help: "Quando vários alertas estão ativos simultaneamente, o banner alterna entre eles com contador 1/N — como o card faz.",
    overlay_rotation_interval: "Intervalo de rotação (segundos)",
    overlay_rotation_interval_help: "Segundos que cada alerta fica em tela antes de passar ao próximo.",
    overlay_layout: "Layout",
    overlay_layout_banner: "Banner (clássico)",
    overlay_layout_toast: "Toast (notificação compacta)",
    overlay_layout_help: "O Toast é uma notificação escura e compacta com contorno colorido, como as de um celular ou computador. Funciona melhor em um canto.",
    overlay_pos_top_left: "Topo à esquerda",
    overlay_pos_top_right: "Topo à direita",
    overlay_pos_bottom_left: "Rodapé à esquerda",
    overlay_pos_bottom_right: "Rodapé à direita",
    overlay_appearance: "Aparência",
    overlay_width: "Largura",
    overlay_height: "Altura mínima",
    overlay_margin: "Distância da borda da tela",
    overlay_padding: "Espaçamento interno",
    overlay_border_radius: "Raio dos cantos",
    overlay_size_help: "Opcional. Um número é lido como pixels (410), ou use um tamanho CSS como 26rem ou 90%. Deixe vazio para o padrão.",
    overlay_opacity: "Opacidade do fundo (%)",
    overlay_opacity_help: "100 = sólido. Valores menores deixam o dashboard aparecer por trás.",
    overlay_ha_theme: "Usar as cores do tema do Home Assistant",
    overlay_ha_theme_help: "O banner usa as cores de fundo dos cards e de texto do seu tema em vez do fundo colorido.",
    overlay_stack: "Empilhar várias notificações",
    overlay_stack_help: "Mostra uma notificação para cada alerta ativo, uma abaixo da outra, em vez de uma por vez. Não disponível junto com a alternância.",
    overlay_stack_max: "Máximo de notificações na tela",
    overlay_tap_action: "O toque executa a ação de toque do alerta",
    overlay_tap_action_help: "Tocar no banner executa a ação de toque do alerta (navegar, URL, mais informações ou chamada de serviço) e o fecha.",
    overlay_alert_section: "Conteúdo do banner overlay",
    overlay_source_name: "Nome da origem",
    overlay_source_name_help: "Exibido no lugar do badge, ex. o nome do app ou da integração. Templates são suportados.",
    overlay_source_icon: "Ícone da origem",
    overlay_source_icon_help: "Um ícone mdi: ou um emoji exibido ao lado do nome da origem.",
    overlay_source_logo: "Logo da origem (URL da imagem)",
    overlay_source_logo_help: "Imagem pequena exibida ao lado do nome da origem, ex. /local/logo.png. Usada no lugar do ícone da origem.",
    overlay_thumbnail: "Miniatura (URL da imagem ou template)",
    overlay_thumbnail_help: "Imagem exibida à esquerda do banner no lugar do ícone: um pôster, uma capa, uma captura. Aceita uma URL, um caminho /local/ ou um template que retorne um deles.",
    overlay_thumbnail_width: "Largura da miniatura",
    overlay_thumbnail_height: "Altura da miniatura",
    alert_overlay: "Mostrar no overlay",
    alert_overlay_help: "Desative para excluir este alerta do banner overlay. Ele permanece visível no cartão normal.",
    disable_animation: "Desativar animações 🎬",
    disable_animation_help: "Desativa todas as animações de fundo em loop (pulsação, piscar, oscilação de ícones, efeitos climáticos) para todos os alertas. As transições de ciclo e a rolagem do ticker não são afetadas.",
    disable_animation_alert_help: "Desativa animações de fundo para este alerta individual (pulsação, piscar, oscilação de ícones). Substitui a configuração global.",
    visible_to_section: "👤 Visibilidade do usuário",
    visible_to_label: "Visível para",
    visible_to_all: "Todos (padrão)",
    visible_to_admin: "Apenas administradores",
    visible_to_non_admin: "Apenas usuários não-administradores",
    visible_to_custom: "Usuários específicos...",
    visible_to_help: "Filtra este alerta por tipo de usuário HA. Com 'Usuários específicos', insira um nome ou lista separada por vírgulas.",
    visible_to_users_label: "Nomes de usuário (separados por vírgula)",
    visible_to_loading: "Carregando usuários...",
    time_range_section: "🕐 Intervalo de tempo ativo",
    time_range_from: "De (HH:MM)",
    time_range_to: "Até (HH:MM)",
    time_range_help: "Mostra este alerta apenas dentro da janela de tempo especificada. Suporta cruzamento de meia-noite (ex. 22:00–06:00). Deixe em branco para sem restrição.",
    music_player_controls: "Controles do player de música",
    music_player_controls_help: "Mostra play/pausa, anterior, próximo e mudo com arte do álbum como fundo. Funciona apenas quando a entidade é um media_player.",
    music_player_color: "Cor de destaque",
    music_show_art: "Mostrar capa do álbum",
    music_show_title: "Mostrar título da faixa",
    music_show_artist: "Mostrar artista",
    music_show_controls: "Mostrar controles de reprodução",
    music_show_power: "Botão de energia",
    music_show_player_picker: "Seletor de player",
    music_compact_layout: "Layout compacto (metadados no canto superior direito)",
    music_compact_show_badge: "Badge NOW PLAYING (layout compacto)",
  },
  es: {
    tab_general: "General",
    tab_alerts: "Alertas",
    tab_overlay: "Overlay",
    tab_allclear: "Todo Bien",
    back: "Atrás",
    all_clear_disabled_help: "Activa 'Todo Bien' para configurar el mensaje de ausencia de alertas.",
    tab_layout: "Diseño",
    hub_desc_general: "Ciclo, posponer e historial",
    hub_desc_layout: "Tema, altura de la tarjeta y apariencia",
    hub_desc_overlay: "Banner global en todos los paneles",
    hub_desc_alerts: "Gestionar condiciones de alerta",
    hub_desc_allclear: "Mensaje cuando no hay alertas activas",
    hub_star_github: "Dar estrella en GitHub",
    hub_report_issue: "Reportar un problema",
    hub_welcome: "¡Bienvenido! Configura tu tarjeta seleccionando una sección.",
    clear_display_mode_label: "Modo de visualización",
    clear_mode_message: "💬 Mensaje personalizado",
    clear_mode_clock: "🕐 Reloj",
    clear_mode_weather: "🌤 Clima",
    clear_mode_weather_clock: "🌤🕐 Clima + Reloj",
    clear_mode_forecast: "📅 Previsión semanal",
    clear_mode_weather_forecast: "🌤📅 Clima + Previsión (alternando)",
    weather_forecast_interval: "Intervalo de alternancia (segundos)",
    weather_forecast_interval_help: "Segundos entre la vista del tiempo y la previsión",
    clear_weather_entity_label: "Entidad del tiempo (weather.*)",
    clear_weather_sensors_title: "Sensores personalizados (opcional)",
    clear_weather_temperature_entity: "Temperatura (sensor local)",
    clear_weather_humidity_entity: "Humedad (sensor local)",
    clear_weather_temp_high_entity: "Temperatura máxima de hoy (sensor)",
    clear_weather_temp_low_entity: "Temperatura mínima de hoy (sensor)",
    clear_weather_aqi_entity: "Calidad del aire / PM2.5 (sensor)",
    clear_weather_extra_title: "Valores extra (cualquier entidad)",
    clear_weather_extra_add: "Añadir valor",
    clear_weather_extra_entity: "Entidad",
    clear_weather_extra_icon: "Icono (opcional)",
    clear_weather_extra_name: "Etiqueta (opcional)",
    clear_clock_show_date: "Mostrar fecha",
    clear_clock_12h: "Formato 12 horas (AM/PM)",
    clear_clock_show_seconds: "Mostrar segundos",
    clear_forecast_show_date: "Mostrar la fecha en el pronóstico",
    clear_forecast_show_rain: "Mostrar la lluvia en el pronóstico",
    clear_clock_size: "Tamaño del reloj",
    clear_clock_size_help: "1 = normal, 1.5 = 50% más grande, 2 = el doble. Solo la hora, no la fecha.",
    clear_clock_date_label: "Posición de la fecha",
    clear_clock_style_label: "Estilo del reloj",
    clear_clock_colors_title: "Colores personalizados (opcional)",
    clear_clock_color: "Color de los dígitos",
    clear_clock_date_color: "Color de la fecha",
    clear_clock_background: "Color de fondo",
    clear_weather_style_label: "Estilo del badge del tiempo",
    clear_disable_animation: "Desactivar animaciones del tiempo",
    clear_disable_animation_help: "Congela el sol, las nubes, las estrellas y los efectos atmosféricos en el widget Todo OK.",
    style_default: "Por defecto",
    style_aurora: "🌌 Aurora",
    style_gold: "✨ Gold",
    style_matrix: "🟢 Matrix",
    style_frosted: "🧊 Frosted",
    style_solid: "⬛ Solid",
    style_minimal: "◻ Minimal",
    style_stage:     "🎭 Stage",
    style_split:     "▌▐ Split",
    style_cinematic: "🎬 Cinematic",
    style_wallpanel: "📺 Wallpanel",
    date_position_above: "⬆ Encima de la hora",
    date_position_below: "⬇ Debajo de la hora",
    cycle_interval: "Intervalo de ciclo (segundos)",
    cycle_interval_help: "Segundos entre alertas cuando hay más de una activa",
    show_widget_in_cycle: "Mostrar clima/hora en el ciclo",
    section_all_clear: "Tarjeta 'todo bien'",
    section_layout: "Diseño y Apariencia",
    section_cycling: "Ciclo y Animación",
    section_snooze: "Posponer 💤",
    section_history: "Historial",
    section_automation: "Automatización",
    active_state_entity: "Entidad de estado activo",
    active_state_entity_help: "Escribe on/off en un input_boolean cuando las alertas se activan o se borran",
    active_state_entity_warning: "⚠️ Solo funciona mientras la pestaña del navegador con este dashboard esté abierta (p.ej. tablet fija). Si se cierra, el booleano no se actualiza.",
    show_when_clear: "Mostrar cuando no hay alertas activas",
    large_buttons: "Botones grandes siempre visibles (💤 y 📋)",
    ha_theme: "Adaptar al tema HA (compatible con Mushroom y todos los temas globales)",
    swipe_to_snooze: "Deslizar a la izquierda para posponer 💤 (ideal para móvil)",
    vertical: "Diseño vertical (icono arriba, texto abajo, centrado)",
    text_align_center: "Texto centrado (útil para diseño Panel muy ancho)",
    card_height: "Altura fija de la tarjeta (px)",
    card_height_help: "Fija la altura para evitar desplazamientos de diseño al cambiar las alertas. Deja vacío para altura automática.",
    card_height_fill: "Rellenar la altura fija",
    card_height_fill_help: "Estira el bloque de la alerta a toda la altura, para que las alertas cortas tengan el mismo tamaño que las largas.",
    font_scale: "Font scale (for HD/4K displays)",
    font_scale_help: "Zooms text + icons + padding proportionally. 1 = normal, 1.5 = 50% larger, 2 = double. Use for wall panels or large TVs. You may need to bump grid_options.rows.",
    card_border: "Mostrar borde y nombre de la tarjeta",
    card_border_help: "Añade el borde estándar de Home Assistant alrededor de la tarjeta. Cuando no hay alertas activas, muestra un marcador con el nombre de la tarjeta en lugar de ocultarla.",
    card_background: "Fondo personalizado / transparencia",
    card_background_help: "Activar para usar la variable del tema HA (--ha-card-background). Introduce un valor CSS para color fijo, ej. rgba(0,0,0,0.5).",
    show_snooze_bar: "Mostrar barra de reactivación de posponer 💤",
    show_dismiss_bar: "Mostrar barra de alertas descartadas 🔕",
    show_snooze_button: "Mostrar botón de posponer 💤",
    show_history_button: "Mostrar botón de historial 📋",
    show_counter: "Mostrar contador de alertas (1/3)",
    secondary_value_align: "Posición del valor secundario",
    secondary_value_align_below: "Debajo del título (predeterminado)",
    secondary_value_align_right: "A la derecha del título",
    snooze_default_duration: "Comportamiento de posponer 💤",
    snooze_default_duration_help: "Menú de duración: toca 💤 para abrir un menú y elegir cuánto tiempo posponer. Duración fija: toca 💤 para posponer inmediatamente sin menú.",
    snooze_option_menu: "Mostrar menú de duración (como antes)",
    snooze_duration: "Duración de posponer para esta alerta 💤",
    snooze_duration_help: "Reemplaza la configuración global. Vacío = usar global.",
    snooze_duration_menu: "Menú de duración",
    snooze_duration_global: "Usar configuración global",
    sound_enabled: "Reproducir un sonido cuando aparezca una alerta",
    sound_enabled_help: "Reproduce un tono generado automáticamente cuando una alerta se activa. El tono varía por categoría (Crítico = doble pitido agudo, Aviso = pitido medio, Info = pitido suave, OK = carillón). Requiere permiso de reproducción automática del navegador.",
    sound_url: "URL de audio personalizado (global)",
    sound_url_help: "URL de un archivo .mp3 o .wav para usar en lugar del sonido generado. Deja vacío para el tono generado.",
    alert_sound: "Sonido habilitado para esta alerta",
    alert_sound_url: "URL de audio personalizado para esta alerta",
    alert_sound_url_help: "Reemplaza la URL global. Deja vacío para usar la global.",
    tab_tts: "Texto a voz",
    hub_desc_tts: "Leer alertas en voz alta",
    tts_how_works: "Cómo funciona",
    tts_how_standard: "Estándar (Google Home, Sonos, Piper…): elige un media player y un motor TTS. El motor se detecta automáticamente si no está configurado.",
    tts_how_alexa: "Alexa / notify / móvil: elige el servicio notify correspondiente. La tarjeta llama a notify.NOMBRE directamente — sin motor TTS.",
    tts_how_peralert: "Cada alerta puede activar TTS con el toggle 🗣️ en su panel de configuración, y reemplazar el altavoz, motor o servicio notify.",
    tts_master_toggle: "Activar texto a voz (TTS)",
    tts_master_toggle_help: "Interruptor principal. Cuando está desactivado, ninguna alerta lee su mensaje en voz alta, incluso si el TTS está activado en alertas individuales.",
    section_tts: "🗣️ Texto a voz (TTS)",
    tts_entity_global: "Altavoz TTS predeterminado (media player)",
    tts_entity_global_help: "Media player usado como altavoz predeterminado para todas las alertas con TTS. Puede reemplazarse por alerta.",
    tts_engine_global: "Motor TTS (opcional)",
    tts_engine_global_help: "Entidad TTS a usar (ej. tts.piper, tts.home_assistant_cloud). Detectado automáticamente si no está configurado.",
    tts_notify_service: "Servicio notify (Alexa / móvil)",
    tts_notify_service_help: "Nombre del servicio notify para usar en lugar de tts.speak (ej. alexa_media_echo_cocina). Cuando está configurado, los campos de altavoz y motor se ignoran.",
    tts_notify_type: "Tipo de notificación Alexa",
    tts_notify_type_tts: "tts (dispositivo individual)",
    tts_notify_type_announce: "announce (grupo / multiroom)",
    alert_tts: "Anuncio de voz TTS",
    alert_tts_help: "Cuando la alerta se activa, el mensaje se lee en voz alta a través del media player o servicio notify configurado.",
    alert_tts_entity: "Altavoz TTS (reemplaza el global)",
    alert_tts_engine: "Motor TTS (reemplaza el global)",
    alert_tts_notify_service: "Servicio notify (reemplaza el global)",
    alert_tts_notify_type: "Tipo de notificación (reemplaza el global)",
    alert_tts_message: "Texto TTS personalizado",
    alert_tts_message_help: "Texto alternativo para leer en voz alta. Si está vacío, usa el mensaje de la alerta.",
    section_push_notify: "📱 Notificaciones push",
    push_notify_master_toggle: "Activar notificaciones push móviles",
    push_notify_master_toggle_help: "Interruptor principal. Cuando está desactivado, ninguna alerta envía una notificación push, incluso si está activado en alertas individuales.",
    client_side_warning: "⚠️ Funciona solo mientras un panel de HA esté abierto en un navegador (escritorio, tablet de pared o app Companion en primer plano). Para alertas críticas 24/7, usa una automatización HA del lado del servidor.",
    alert_push_notify: "Enviar notificación push móvil",
    alert_push_notify_help: "Cuando esta alerta se activa, envía una notificación push a través del servicio notify seleccionado.",
    alert_push_notify_title: "Título de la notificación (Jinja2)",
    alert_push_notify_title_help: "Título enviado en la notificación push. Dejar vacío para usar la etiqueta badge de la alerta.",
    alert_push_notify_message: "Mensaje de la notificación (Jinja2)",
    alert_push_notify_message_help: "Mensaje enviado en la notificación push. Dejar vacío para usar el mensaje de la alerta.",
    alert_push_notify_data: "Payload data (YAML)",
    alert_push_notify_data_help: "Extra payload passed through to the notify service under the data key — enables actions, custom sounds, critical alerts (bypass DND), tag, grouping. String values support {state}/{{ ... }} placeholders.",
    alert_push_notify_service: "Servicio notify",
    alert_camera_entity: "Cámara en overlay",
    alert_camera_entity_help: "Cuando la alerta se activa, muestra esta cámara en el banner overlay. Solo visible en el overlay, no en la tarjeta.",
    alert_camera_live: "📹 Live stream (en lugar de snapshot)",
    alert_camera_live_help: "Muestra un live stream en lugar de un snapshot estático. Requiere una cámara con soporte de streaming.",
    alert_camera_in_card: "Mostrar como fondo en la alerta",
    alert_camera_in_card_help: "La cámara aparece como fondo difuminado dentro del slide de la alerta, visible en cada rotación — no solo en el overlay.",
    test_mode: "Modo de prueba",
    test_mode_desc: "Muestra todas las alertas como activas, ignorando las condiciones. La animación de ciclo está pausada — expande una alerta en el editor para previsualizarla instantáneamente.",
    test_mode_warning: "¡Recuerda desactivar el modo de prueba antes de guardar!",
    history_max_events: "Historial — máximo de eventos a conservar",
    history_max_events_help: "Registra automáticamente cada alerta que se activa. Toca 📋 en la tarjeta para ver el historial con fecha/hora. Los datos se guardan en el navegador.",
    history: "Historial",
    history_clear: "Borrar",
    history_empty: "No hay eventos registrados aún",
    clear_message: "Mensaje cuando no hay alertas activas",
    clear_badge_label: "Etiqueta del badge (ej. 'Todo bien', deja vacío para el valor predeterminado)",
    clear_icon_label: "Icono 'todo bien' (emoji o mdi:)",
    clear_icon_color_label: "Color del icono 'todo bien'",
    clear_icon_size_label: "Tamaño del icono 'todo bien'",
    clear_theme: "Tema para el estado 'todo bien'",
    alerts_list: "Alertas configuradas",
    add_alert: "Añadir alerta",
    add_from_template: "+ Añadir desde plantilla...",
    alert_entity: "Entidad",
    alert_operator: "Condición",
    alert_state: "Valor",
    alert_state_help: "ej. 'on', '80' (numérico con > < >= <=). Soporta templates: {{ states('input_number.x') }}",
    current_state: "Estado actual",
    alert_message: "Mensaje a mostrar",
    alert_name: "Nombre / Etiqueta",
    alert_name_placeholder: "ej. Sensores de movimiento planta 1",
    alert_name_help: "Etiqueta opcional mostrada como prefijo al mensaje (ej. 'Sensores movimiento: pasillo activo'). Útil con entity_filter para distinguir grupos de alertas.",
    alert_message_help: "Usa {state} valor en vivo, {name} nombre, {entity} ID de entidad, {device} nombre del dispositivo. También soporta templates HA completos: {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Prioridad",
    alert_theme: "Tema",
    alert_icon: "Icono",
    alert_icon_help: "Deja vacío para usar el emoji del tema. Introduce un emoji personalizado. Activa 'Usar icono HA' para mostrar automáticamente el icono MDI de la entidad.",
    auto_icon_preview: "Icono automático de la entidad",
    use_ha_icon: "Usar icono de Home Assistant (mdi:)",
    use_entity_picture: "Usar imagen de entidad como icono",
    icon_image: "Imagen personalizada (ruta o URL)",
    icon_image_help: "Ruta /local/ o URL completa. Ej: /local/icons/home.png",
    icon_color: "Color del icono",
    icon_color_help: "Color CSS: ej. #ff0000, red, var(--error-color). Deja vacío para el color del tema.",
    accent_color: "Color de acento",
    accent_color_help: "Reemplaza el color del borde y del badge del tema. CSS: ej. #ff0000, red. Deja vacío para el color del tema.",
    icon_size: "Tamaño del icono",
    icon_size_help: "Valor CSS: ej. 1.2em, 24px. Dejar vacío para el valor por defecto del tema (1.6em).",
    on_change: "Disparar en CUALQUIER cambio de estado",
    on_change_help: "La alerta se dispara cada vez que el estado de la entidad cambia (cualquier valor). Las condiciones AND/OR adicionales se evalúan igualmente. Ideal para eventos: contadores, timestamps, sensores sin estados fijos.",
    trigger_delay: "⏳ Retraso de activación (segundos)",
    trigger_delay_help: "La alerta solo aparece si la condición permanece verdadera durante al menos N segundos (como el campo 'for:' en las automatizaciones HA). Deja vacío para activar inmediatamente.",
    auto_dismiss_section: "Ocultación automática",
    auto_dismiss_after: "Ocultar automáticamente después de (segundos)",
    auto_dismiss_after_help: "La alerta se oculta automáticamente después de N segundos. Deja vacío para mantenerla siempre visible.",
    show_badge: "Mostrar badge",
    badge_label: "Texto del badge personalizado",
    badge_label_help: "Deja vacío para usar el texto predeterminado del tema",
    delete: "Eliminar",
    duplicate_alert: "Duplicar alerta",
    disable_alert: "Desactivar alerta",
    enable_alert: "Activar alerta",
    alert_disabled: "APAG",
    priority_1: "1 — Crítico (rojo)",
    priority_2: "2 — Atención (naranja)",
    priority_3: "3 — Info (azul)",
    priority_4: "4 — Baja prioridad (gris)",
    no_alerts: "No hay alertas configuradas. Haz clic en 'Añadir alerta' para empezar.",
    alert_num: "Alerta",
    collapse: "Cerrar",
    expand: "Editar",
    move_up: "Arriba",
    move_down: "Abajo",
    version: "Versión",
    op_eq: "= igual a",
    op_ne: "≠ distinto de",
    op_gt: "> mayor que",
    op_lt: "< menor que",
    op_gte: "≥ mayor o igual",
    op_lte: "≤ menor o igual",
    op_contains: "⊃ contiene",
    op_not_contains: "⊅ no contiene",
    op_older:        "⏳ más antiguo de (seg)",
    op_newer:        "🆕 más reciente de (seg)",
    cycle_animation: "Animación de transición",
    anim_none:    "🚫 Ninguna — cambio instantáneo",
    anim_fold:    "🃏 Fold — giro 3D",
    anim_slide:   "➡️ Slide — deslizamiento horizontal",
    anim_fade:    "🌫️ Fade — disolución cruzada",
    anim_flip:    "🔄 Flip — volteo de tarjeta",
    anim_zoom:    "🔍 Zoom — escala",
    anim_glitch:  "⚡ Glitch — ruido digital",
    anim_bounce:  "🏀 Bounce — rebote elástico",
    anim_swing:   "🎪 Swing — péndulo",
    anim_blur:    "💨 Blur — disolución gaussiana",
    anim_split:   "✂️ Split — división vertical",
    anim_roll:    "🎲 Roll — rotateY + slide",
    anim_curtain: "🎭 Curtain — apertura teatral",
    mode_entity: "🏷️ Entidad única",
    mode_filter: "🔎 Filtro multi-entidad",
    mode_entity_help: "Monitoriza una entidad específica.",
    mode_filter_help: "Genera una alerta separada para cada entidad que coincide con los filtros activos.",
    filter_section: "Filtros de entidad",
    entity_filter: "Filtro de entidad (texto)",
    entity_filter_help: "Coincide con todas las entidades cuyo ID o nombre contiene este texto. Soporta wildcard * (ej. sensor.battery_*_level). Haz clic en el contador para ver la lista y usar 'Invertir selección'. Usa {name}, {entity}, {state}, {device} en el mensaje.",
    entity_filter_count: "entidades coinciden",
    entity_filter_excluded: "excluidas",
    entity_filter_zero: "Ninguna entidad coincide",
    entity_filter_exclude_tip: "Haz clic en una entidad para excluirla — haz clic de nuevo para reincluirla",
    entity_filter_invert: "Invertir selección",
    entity_filter_exclude_label: "Excluir estas entidades",
    device_class: "Clase del dispositivo (opcional)",
    device_class_help: "ej. smoke, battery, motion — crea una alerta por cada entidad con esta device_class. Alternativa al filtro de texto.",
    label_filter: "Filtro de etiqueta HA (opcional)",
    label_filter_help: "Solo entidades que tengan esta etiqueta HA. Combinable con filtro de texto, device_class y área (lógica AND).",
    label_filter_exclude: "Excluir etiquetas HA (opcional)",
    label_filter_exclude_help: "Omite las entidades que tengan alguna de estas etiquetas, aunque cumplan los demás filtros.",
    compact: "Diseño compacto",
    compact_help: "Insignia arriba junto al icono y mensaje en su propia línea completa — útil en columnas estrechas.",
    snooze_menu_dismiss: "Añadir «Descartar» al menú 💤",
    snooze_menu_dismiss_help: "Muestra una opción Descartar al final del menú de posponer: oculta la alerta hasta que cambie la entidad.",
    area_filter: "Filtro de área HA (opcional)",
    area_filter_help: "Solo entidades en el área seleccionada. Verifica primero el área de la entidad, luego la del dispositivo.",
    alert_attribute: "Atributo (opcional)",
    alert_attribute_help: "ej. battery_level — deja vacío para usar el estado de la entidad. Soporta rutas anidadas: ej. activity.0.forecast",
    secondary_entity: "Entidad de valor secundario (opcional)",
    secondary_entity_help: "Muestra el valor en vivo de esta entidad como una línea extra debajo del mensaje.",
    secondary_text: "Texto secundario estático (opcional)",
    secondary_text_help: "Texto fijo mostrado debajo del mensaje. Soporta {state}, {name}, {entity}. No requiere entidad sensor.",
    show_filter_name: "Mostrar nombre de la entidad (de entity_filter)",
    show_filter_state: "Mostrar estado",
    battery_trim_name: "Eliminar sufijo «Battery» del nombre",
    secondary_attribute: "Atributo de valor secundario",
    show_secondary_name: "Mostrar nombre de la entidad junto al valor",
    conditions_section: "Condiciones adicionales",
    conditions_logic: "Lógica",
    logic_and: "AND — todas deben coincidir",
    logic_or: "OR — al menos una debe coincidir",
    add_condition: "Añadir condición",
    condition_entity: "Entidad de condición",
    condition_attribute: "Atributo de condición",
    tap_action_section: "Acción al tocar",
    double_tap_action_section: "Acción al doble toque",
    hold_action_section: "Acción al mantener (500ms)",
    clear_tap_action_section: "Toque en la tarjeta 'todo bien'",
    clear_double_tap_action_section: "Doble toque en la tarjeta 'todo bien'",
    clear_hold_action_section: "Mantener en la tarjeta 'todo bien' (500ms)",
    snooze_action_section: "Acción de posponer 💤 — ejecutada al tocar el botón de posponer",
    card_override_section: "Tarjeta personalizada 🃏",
    card_override_help: "Reemplaza el tema con cualquier tarjeta HA nativa (tile, entity, button…). Usa 'this.entity_id' como marcador para la entidad de la alerta. Déjalo vacío para usar el tema normal.",
    persistent: "Alarma persistente 🔒",
    persistent_help: "Permanece visible incluso después de que el sensor vuelva a la normalidad. Pulse ✕ para descartar.",
    group_section: "Agrupar alertas 🗂️",
    group: "Activar agrupación",
    group_min: "Mínimo para agrupar",
    group_min_help: "Número mínimo de entidades activas antes de mostrar el resumen de grupo (por defecto: 3).",
    group_message: "Mensaje de grupo",
    group_message_help: "Use {count} para el número de alertas activas y {names} para la lista de nombres. Ej. '{count} sensores activos'. Admite {{ states('sensor.x') }}.",
    group_secondary_text: "Texto secundario del grupo",
    group_secondary_text_help: "Línea secundaria bajo el mensaje del grupo. Admite {count} y {names}. Si no se define, muestra la lista de nombres.",
    group_expanded_message: "Mensaje individual (expandido)",
    group_expanded_message_help: "Mensaje para cada entidad cuando el grupo está expandido. Use {state}, {name}, {entity}, {device}, {area}. Admite {{ states('sensor.x') }}.",
    group_tap_action_section: "Acción de toque en el grupo",
    group_hold_action_section: "Acción de pulsación larga en el grupo",
    timer_theme_category: "Temporizador",
    message_placeholder_hint: "Marcadores: {name} nombre de entidad, {state} estado, {entity} ID de entidad, {device} nombre del dispositivo, {area} área",
    timer_placeholder_hint: "Usa {timer} en el mensaje para mostrar la cuenta atrás (ej. 'Deshabilitado por {timer}')",
    action_type: "Tipo de acción",
    action_none: "Ninguna",
    action_call_service: "Llamar servicio",
    action_navigate: "Navegar a página",
    action_more_info: "Más información",
    action_url: "Abrir URL",
    action_service: "Servicio HA",
    action_target: "Entidad objetivo",
    action_service_data: "Datos extra (JSON opcional)",
    action_navigate_path: "Ruta (ej. /lovelace/home)",
    action_url_path: "URL a abrir",
    action_assist: "Asistente de voz",
    action_dismiss: "Descartar",
    action_undismiss: "Restaurar descartadas",
    action_dismiss_group: "Descartar todo el grupo",
    action_pipeline_id: "Pipeline (vacío = predeterminado)",
    action_pipeline_id_help: "ID del pipeline de voz. Dejar vacío para usar el predeterminado.",
    action_start_listening: "Iniciar escucha",
    action_confirmation: "Onay iste",
    action_confirmation_help: "Eylemi gerçekleştirmeden önce \"Emin misiniz?\" iletişim kutusunu gösterir. Alarm devre dışı bırakma veya kapıları açma gibi yıkıcı işlemler için yararlıdır.",
    action_confirmation_text: "Mensaje de confirmación (opcional)",
    action_confirmation_placeholder: "¿Seguro que quieres ejecutar esta acción?",
    delete_item: "Eliminar",
    section_overlay: "Notificación Overlay 🔔",
    overlay_mode: "Mostrar banner overlay cuando se active una alerta",
    overlay_mode_help: "Muestra un banner fijo en la parte superior de la pantalla cuando una nueva alerta se activa — visible desde cualquier vista del panel.",
    overlay_position: "Posición",
    overlay_pos_top: "Arriba",
    overlay_pos_bottom: "Abajo",
    overlay_pos_center: "Centro",
    overlay_duration: "Duración (segundos, 0 = solo cierre manual)",
    overlay_duration_help: "Segundos antes de que el banner se cierre automáticamente. 0 = requiere cierre manual.",
    overlay_scale: "Tamaño del banner",
    overlay_scale_help: "Escala el texto y el icono para mejor visibilidad a distancia.",
    overlay_how_works: "El banner aparece solo cuando la tarjeta no está visible en pantalla — en otra vista o fuera del campo de visión. No aparece cuando la alerta ya es visible.",
    overlay_min_priority: "Prioridad mínima para overlay",
    overlay_min_priority_help: "Mostrar el banner overlay solo para alertas con prioridad ≤ este valor (1=Crítico, 2=Aviso, 3=Info, 4=Baja). Dejar vacío para mostrar todas.",
    overlay_dismissible: "Permitir cierre manual",
    overlay_dismissible_help: "Cuando está apagado, el banner nunca se oculta automáticamente ni tiene botón de cerrar — permanece hasta que la condición se resuelva. Útil en paneles compartidos.",
    overlay_rotation: "Alternar entre varias alertas",
    overlay_rotation_help: "Cuando varias alertas están activas al mismo tiempo, el banner alterna entre ellas con contador 1/N — como lo hace la tarjeta.",
    overlay_rotation_interval: "Intervalo de rotación (segundos)",
    overlay_rotation_interval_help: "Segundos que cada alerta se muestra antes de pasar a la siguiente.",
    overlay_layout: "Diseño",
    overlay_layout_banner: "Banner (clásico)",
    overlay_layout_toast: "Toast (notificación compacta)",
    overlay_layout_help: "El Toast es una notificación oscura y compacta con un contorno de color, como las de un móvil o un ordenador. Queda mejor en una esquina.",
    overlay_pos_top_left: "Arriba a la izquierda",
    overlay_pos_top_right: "Arriba a la derecha",
    overlay_pos_bottom_left: "Abajo a la izquierda",
    overlay_pos_bottom_right: "Abajo a la derecha",
    overlay_appearance: "Apariencia",
    overlay_width: "Ancho",
    overlay_height: "Altura mínima",
    overlay_margin: "Distancia al borde de la pantalla",
    overlay_padding: "Relleno interior",
    overlay_border_radius: "Radio de las esquinas",
    overlay_size_help: "Opcional. Un número se interpreta como píxeles (410), o usa un tamaño CSS como 26rem o 90%. Deja vacío para el valor predeterminado.",
    overlay_opacity: "Opacidad del fondo (%)",
    overlay_opacity_help: "100 = sólido. Los valores más bajos dejan ver el dashboard a través.",
    overlay_ha_theme: "Usar los colores del tema de Home Assistant",
    overlay_ha_theme_help: "El banner toma los colores de fondo de las tarjetas y de texto de tu tema en lugar del fondo de color.",
    overlay_stack: "Apilar varias notificaciones",
    overlay_stack_help: "Muestra una notificación por cada alerta activa, una debajo de otra, en lugar de una cada vez. No disponible junto con la alternancia.",
    overlay_stack_max: "Máximo de notificaciones en pantalla",
    overlay_tap_action: "Al tocar se ejecuta la acción al tocar de la alerta",
    overlay_tap_action_help: "Al tocar el banner se ejecuta la acción al tocar de la alerta (navegar, URL, más información o llamada a servicio) y se cierra.",
    overlay_alert_section: "Contenido del banner overlay",
    overlay_source_name: "Nombre del origen",
    overlay_source_name_help: "Se muestra en lugar del badge, ej. el nombre de la app o de la integración. Se admiten plantillas.",
    overlay_source_icon: "Icono del origen",
    overlay_source_icon_help: "Un icono mdi: o un emoji que se muestra junto al nombre del origen.",
    overlay_source_logo: "Logo del origen (URL de la imagen)",
    overlay_source_logo_help: "Imagen pequeña que se muestra junto al nombre del origen, ej. /local/logo.png. Se usa en lugar del icono del origen.",
    overlay_thumbnail: "Miniatura (URL de la imagen o plantilla)",
    overlay_thumbnail_help: "Imagen que se muestra a la izquierda del banner en lugar del icono: un póster, una carátula, una captura. Acepta una URL, una ruta /local/ o una plantilla que devuelva una.",
    overlay_thumbnail_width: "Ancho de la miniatura",
    overlay_thumbnail_height: "Altura de la miniatura",
    alert_overlay: "Mostrar en overlay",
    alert_overlay_help: "Desactiva para excluir esta alerta del banner overlay. Sigue siendo visible en la tarjeta normal.",
    disable_animation: "Deshabilitar animaciones 🎬",
    disable_animation_help: "Desactiva todas las animaciones ambientales en bucle (pulsación, parpadeo, oscilación de iconos, efectos meteorológicos) para todas las alertas. Las transiciones de ciclo y el desplazamiento del ticker no se ven afectados.",
    disable_animation_alert_help: "Desactiva las animaciones ambientales para esta alerta individual (pulsación, parpadeo, oscilación de iconos). Anula la configuración global.",
    visible_to_section: "👤 Visibilidad de usuario",
    visible_to_label: "Visible para",
    visible_to_all: "Todos (predeterminado)",
    visible_to_admin: "Solo administradores",
    visible_to_non_admin: "Solo usuarios no administradores",
    visible_to_custom: "Usuarios específicos...",
    visible_to_help: "Filtra esta alerta por tipo de usuario HA. Con 'Usuarios específicos' introduce un nombre o lista separada por comas.",
    visible_to_users_label: "Nombres de usuario (separados por comas)",
    visible_to_loading: "Cargando usuarios...",
    time_range_section: "🕐 Rango de tiempo activo",
    time_range_from: "Desde (HH:MM)",
    time_range_to: "Hasta (HH:MM)",
    time_range_help: "Muestra esta alerta solo dentro de la ventana de tiempo especificada. Soporta cruce de medianoche (ej. 22:00–06:00). Deja en blanco para sin restricción.",
    music_player_controls: "Controles del reproductor de música",
    music_player_controls_help: "Muestra reproducir/pausar, anterior, siguiente y silenciar con portada del álbum como fondo. Solo funciona cuando la entidad es un media_player.",
    music_player_color: "Color de acento",
    music_show_art: "Mostrar portada del álbum",
    music_show_title: "Mostrar título de la pista",
    music_show_artist: "Mostrar artista",
    music_show_controls: "Mostrar controles de reproducción",
    music_show_power: "Botón de apagado",
    music_show_player_picker: "Selector de reproductor",
    music_compact_layout: "Diseño compacto (metadatos arriba a la derecha)",
    music_compact_show_badge: "Badge NOW PLAYING (diseño compacto)",
  },
  tr: {
    tab_general: "Genel",
    tab_alerts: "Uyarılar",
    tab_overlay: "Overlay",
    tab_allclear: "Her Şey Yolunda",
    back: "Geri",
    all_clear_disabled_help: "Uyarısız mesajı yapılandırmak için 'Her Şey Yolunda'yı etkinleştirin.",
    tab_layout: "Düzen",
    hub_desc_general: "Döngü, erteleme ve geçmiş",
    hub_desc_layout: "Tema, kart yüksekliği ve görsel görünüm",
    hub_desc_overlay: "Tüm panolarda genel banner",
    hub_desc_alerts: "Uyarı koşullarını yönet",
    hub_desc_allclear: "Aktif uyarı yokken mesaj",
    hub_star_github: "GitHub'da yıldızla",
    hub_report_issue: "Sorun bildir",
    hub_welcome: "Hoş geldiniz! Aşağıdan bir bölüm seçerek kartınızı yapılandırın.",
    clear_display_mode_label: "Görüntüleme modu",
    clear_mode_message: "💬 Özel mesaj",
    clear_mode_clock: "🕐 Saat",
    clear_mode_weather: "🌤 Hava durumu",
    clear_mode_weather_clock: "🌤🕐 Hava + Saat",
    clear_mode_forecast: "📅 Haftalık tahmin",
    clear_mode_weather_forecast: "🌤📅 Hava + Tahmin (dönüşümlü)",
    weather_forecast_interval: "Dönüşüm aralığı (saniye)",
    weather_forecast_interval_help: "Mevcut hava ve haftalık tahmin arasındaki saniye. Varsayılan: 5",
    clear_weather_entity_label: "Hava durumu varlığı (weather.*)",
    clear_weather_sensors_title: "Özel sensörler (isteğe bağlı)",
    clear_weather_temperature_entity: "Sıcaklık (yerel sensör)",
    clear_weather_humidity_entity: "Nem (yerel sensör)",
    clear_weather_temp_high_entity: "Bugünün en yüksek sıcaklığı (sensör)",
    clear_weather_temp_low_entity: "Bugünün en düşük sıcaklığı (sensör)",
    clear_weather_aqi_entity: "Hava kalitesi / PM2.5 (sensör)",
    clear_weather_extra_title: "Ek değerler (herhangi bir varlık)",
    clear_weather_extra_add: "Değer ekle",
    clear_weather_extra_entity: "Varlık",
    clear_weather_extra_icon: "Simge (isteğe bağlı)",
    clear_weather_extra_name: "Etiket (isteğe bağlı)",
    clear_clock_show_date: "Tarihi göster",
    clear_clock_12h: "12 saat formatı (AM/PM)",
    clear_clock_show_seconds: "Saniyeleri göster",
    clear_forecast_show_date: "Tahminde tarihi göster",
    clear_forecast_show_rain: "Tahminde yağmuru göster",
    clear_clock_size: "Saat boyutu",
    clear_clock_size_help: "1 = normal, 1.5 = %50 daha büyük, 2 = iki kat. Yalnızca saat, tarih değil.",
    clear_clock_date_label: "Tarih konumu",
    clear_clock_style_label: "Saat stili",
    clear_clock_colors_title: "Özel renkler (isteğe bağlı)",
    clear_clock_color: "Saat rakamları rengi",
    clear_clock_date_color: "Tarih rengi",
    clear_clock_background: "Arkaplan rengi",
    clear_weather_style_label: "Hava durumu rozet stili",
    clear_disable_animation: "Hava animasyonlarını devre dışı bırak",
    clear_disable_animation_help: "Tümü Tamam widget'ında güneş, bulut, yıldız ve hava efektlerini durdurur.",
    style_default: "Varsayılan",
    style_aurora: "🌌 Aurora",
    style_gold: "✨ Gold",
    style_matrix: "🟢 Matrix",
    style_frosted: "🧊 Frosted",
    style_solid: "⬛ Solid",
    style_minimal: "◻ Minimal",
    style_stage:     "🎭 Stage",
    style_split:     "▌▐ Split",
    style_cinematic: "🎬 Cinematic",
    style_wallpanel: "📺 Wallpanel",
    date_position_above: "⬆ Saatin üstünde",
    date_position_below: "⬇ Saatin altında",
    cycle_interval: "Döngü aralığı (saniye)",
    cycle_interval_help: "Birden fazla uyarı aktifken aralarındaki saniye",
    show_widget_in_cycle: "Döngüde hava/saat göster",
    section_all_clear: "Her şey yolunda kartı",
    section_layout: "Düzen & Görünüm",
    section_cycling: "Döngü & Animasyon",
    section_snooze: "Erteleme 💤",
    section_history: "Geçmiş",
    section_automation: "Otomasyon",
    active_state_entity: "Aktif durum varlığı",
    active_state_entity_help: "Uyarılar aktif olduğunda veya temizlendiğinde input_boolean'a on/off yazar",
    active_state_entity_warning: "⚠️ Yalnızca bu dashboard'un bulunduğu tarayıcı sekmesi açıkken çalışır (örn. sabit tablet). Sekme kapatılırsa boolean güncellenmez.",
    show_when_clear: "Aktif uyarı yokken göster",
    large_buttons: "Her zaman görünür büyük düğmeler (💤 ve 📋)",
    ha_theme: "HA temasına uyarla (Mushroom ve tüm global temalarla uyumlu)",
    swipe_to_snooze: "Ertelemek için sola kaydır 💤 (mobil için ideal)",
    vertical: "Dikey düzen (üstte ikon, altta metin, ortalanmış)",
    text_align_center: "Metni ortala (geniş Panel düzeni için kullanışlı)",
    card_height: "Sabit kart yüksekliği (px)",
    card_height_help: "Uyarılar değiştiğinde düzen kaymalarını önlemek için yüksekliği sabitle. Otomatik yükseklik için boş bırak.",
    card_height_fill: "Sabit yüksekliği doldur",
    card_height_fill_help: "Uyarı bloğunu tüm yüksekliğe uzatır, böylece kısa uyarılar uzun olanlarla aynı boyutta olur.",
    font_scale: "Font scale (for HD/4K displays)",
    font_scale_help: "Zooms text + icons + padding proportionally. 1 = normal, 1.5 = 50% larger, 2 = double. Use for wall panels or large TVs. You may need to bump grid_options.rows.",
    card_border: "Kart kenarlığını ve adını göster",
    card_border_help: "Kartın etrafına standart Home Assistant kenarlığı ekler. Aktif uyarı yokken, kartı tamamen gizlemek yerine kart adıyla bir yer tutucu gösterir.",
    card_background: "Özel arkaplan / şeffaflık",
    card_background_help: "HA tema değişkenini (--ha-card-background) kullanmak için etkinleştir. Sabit renk için özel CSS değeri gir, örn. rgba(0,0,0,0.5).",
    show_snooze_bar: "Erteleme yeniden etkinleştirme çubuğunu göster 💤",
    show_dismiss_bar: "Reddedilen uyarı çubuğunu göster 🔕",
    show_snooze_button: "Erteleme düğmesini göster 💤",
    show_history_button: "Geçmiş düğmesini göster 📋",
    show_counter: "Uyarı sayacını göster (1/3)",
    secondary_value_align: "İkincil değer konumu",
    secondary_value_align_below: "Başlığın altında (varsayılan)",
    secondary_value_align_right: "Başlığın sağında",
    snooze_default_duration: "Erteleme 💤 davranışı",
    snooze_default_duration_help: "Süre menüsü: 💤 üzerine dokunmak ne kadar erteleneceğini seçmek için menü açar. Sabit süre: 💤 üzerine dokunmak menü olmadan hemen erteler.",
    snooze_option_menu: "Süre menüsünü göster (önceki gibi)",
    snooze_duration: "Bu uyarı için erteleme süresi 💤",
    snooze_duration_help: "Global ayarı geçersiz kılar. Boş = global kullan.",
    snooze_duration_menu: "Süre menüsü",
    snooze_duration_global: "Global ayarı kullan",
    sound_enabled: "Uyarı göründüğünde ses çal",
    sound_enabled_help: "Bir uyarı aktif olduğunda otomatik oluşturulan ton çalar. Ton kategoriye göre değişir (Kritik = çift yüksek bip, Uyarı = orta bip, Bilgi = yumuşak bip, Tamam = yükselen melodi). Tarayıcı otomatik oynatma iznini gerektirir.",
    sound_url: "Özel ses URL'si (global)",
    sound_url_help: "Oluşturulan ses yerine kullanılacak .mp3 veya .wav dosyasının URL'si. Oluşturulan ton için boş bırak.",
    alert_sound: "Bu uyarı için ses etkin",
    alert_sound_url: "Bu uyarı için özel ses URL'si",
    alert_sound_url_help: "Global URL'yi geçersiz kılar. Globalini kullanmak için boş bırak.",
    tab_tts: "Metin-Konuşma",
    hub_desc_tts: "Uyarıları sesli oku",
    tts_how_works: "Nasıl çalışır",
    tts_how_standard: "Standart (Google Home, Sonos, Piper…): bir medya oynatıcı ve TTS motoru seç. Motor ayarlanmazsa otomatik algılanır.",
    tts_how_alexa: "Alexa / notify / mobil: ilgili notify servisini seç. Kart doğrudan notify.AD çağırır — TTS motoru gerekmez.",
    tts_how_peralert: "Her uyarı, yapılandırma panelindeki 🗣️ geçişiyle TTS'i etkinleştirebilir ve hoparlör, motor veya notify servisini geçersiz kılabilir.",
    tts_master_toggle: "Metin-Konuşmayı Etkinleştir (TTS)",
    tts_master_toggle_help: "Ana anahtar. Kapalıyken, tekil uyarılarda TTS etkin olsa bile hiçbir uyarı mesajını sesli okumaz.",
    section_tts: "🗣️ Metin-Konuşma (TTS)",
    tts_entity_global: "Varsayılan TTS hoparlörü (medya oynatıcı)",
    tts_entity_global_help: "TTS etkin tüm uyarılar için varsayılan hoparlör olarak kullanılan medya oynatıcı. Uyarı başına geçersiz kılınabilir.",
    tts_engine_global: "TTS motoru (isteğe bağlı)",
    tts_engine_global_help: "Kullanılacak TTS varlığı (örn. tts.piper, tts.home_assistant_cloud). Ayarlanmazsa otomatik algılanır.",
    tts_notify_service: "Notify servisi (Alexa / mobil)",
    tts_notify_service_help: "tts.speak yerine kullanılacak notify servis adı (örn. alexa_media_echo_mutfak). Ayarlandığında, hoparlör ve motor alanları göz ardı edilir.",
    tts_notify_type: "Alexa bildirim türü",
    tts_notify_type_tts: "tts (tek cihaz)",
    tts_notify_type_announce: "announce (grup / çok odaklı)",
    alert_tts: "TTS sesli duyuru",
    alert_tts_help: "Uyarı aktif olduğunda, mesaj yapılandırılmış medya oynatıcı veya notify servisi aracılığıyla sesli okunur.",
    alert_tts_entity: "TTS hoparlörü (globali geçersiz kılar)",
    alert_tts_engine: "TTS motoru (globali geçersiz kılar)",
    alert_tts_notify_service: "Notify servisi (globali geçersiz kılar)",
    alert_tts_notify_type: "Bildirim türü (globali geçersiz kılar)",
    alert_tts_message: "Özel TTS metni",
    alert_tts_message_help: "Sesli okunacak alternatif metin. Boşsa, uyarı mesajını kullanır.",
    section_push_notify: "📱 Anlık Bildirimler",
    push_notify_master_toggle: "Mobil anlık bildirimleri etkinleştir",
    push_notify_master_toggle_help: "Ana anahtar. Kapalıyken, uyarı başına etkin olsa bile hiçbir uyarı anlık bildirim göndermez.",
    client_side_warning: "⚠️ Yalnızca bir HA panosu tarayıcıda açıkken çalışır (masaüstü, duvar tableti veya ön planda Companion uygulaması). 7/24 kritik uyarılar için sunucu tarafında HA otomasyonu kullanın.",
    alert_push_notify: "Mobil anlık bildirim gönder",
    alert_push_notify_help: "Bu uyarı etkinleştiğinde, seçilen notify servisi aracılığıyla anlık bildirim gönderir.",
    alert_push_notify_title: "Bildirim başlığı (Jinja2)",
    alert_push_notify_title_help: "Anlık bildirimde gönderilen başlık. Uyarı rozet etiketini kullanmak için boş bırak.",
    alert_push_notify_message: "Bildirim mesajı (Jinja2)",
    alert_push_notify_message_help: "Anlık bildirimde gönderilen mesaj. Uyarı mesajını kullanmak için boş bırak.",
    alert_push_notify_data: "Payload data (YAML)",
    alert_push_notify_data_help: "Extra payload passed through to the notify service under the data key — enables actions, custom sounds, critical alerts (bypass DND), tag, grouping. String values support {state}/{{ ... }} placeholders.",
    alert_push_notify_service: "Notify servisi",
    alert_camera_entity: "Overlay'de kamera",
    alert_camera_entity_help: "Uyarı tetiklendiğinde, bu kamerayı overlay banner'da gösterir. Yalnızca overlay'de görünür, kart içinde değil.",
    alert_camera_live: "📹 Canlı yayın (anlık görüntü yerine)",
    alert_camera_live_help: "Statik anlık görüntü yerine canlı yayın gösterir. Akış destekleyen kamera gerektirir.",
    alert_camera_in_card: "Uyarı arka planı olarak göster",
    alert_camera_in_card_help: "Kamera, uyarı slaytının kendisinde bulanık bir arka plan olarak görünür — her rotasyonda görünür, yalnızca overlay'de değil.",
    test_mode: "Test modu",
    test_mode_desc: "Koşulları görmezden gelerek tüm uyarıları aktif gösterir. Döngü animasyonu duraklatılmıştır — kartı anında önizlemek için düzenleyicide bir uyarıyı genişletin.",
    test_mode_warning: "Kaydetmeden önce test modunu devre dışı bırakmayı unutmayın!",
    history_max_events: "Geçmiş — saklanacak maksimum olay",
    history_max_events_help: "Aktif olan her uyarıyı otomatik olarak kaydeder. Tarih/saat içeren geçmişi görüntülemek için kartta 📋 üzerine dokunun. Veriler tarayıcıda saklanır.",
    history: "Geçmiş",
    history_clear: "Temizle",
    history_empty: "Henüz kaydedilmiş olay yok",
    clear_message: "Aktif uyarı yokken mesaj",
    clear_badge_label: "Rozet etiketi (örn. 'Her Şey Yolunda', varsayılan için boş bırak)",
    clear_icon_label: "'Her şey yolunda' ikonu (emoji veya mdi:)",
    clear_icon_color_label: "'Her şey yolunda' ikon rengi",
    clear_icon_size_label: "'Her şey yolunda' ikon boyutu",
    clear_theme: "'Her şey yolunda' durumu için tema",
    alerts_list: "Yapılandırılmış uyarılar",
    add_alert: "Uyarı ekle",
    add_from_template: "+ Şablondan ekle...",
    alert_entity: "Varlık",
    alert_operator: "Koşul",
    alert_state: "Değer",
    alert_state_help: "örn. 'on', '80' (> < >= <= ile sayısal). Şablonları destekler: {{ states('input_number.x') }}",
    current_state: "Mevcut durum",
    alert_message: "Görüntülenecek mesaj",
    alert_name: "Ad / Etiket",
    alert_name_placeholder: "örn. 1. kattaki hareket sensörleri",
    alert_name_help: "Mesajın önüne önek olarak eklenen isteğe bağlı etiket (örn. 'Hareket sensörleri: koridor aktif'). entity_filter ile uyarı gruplarını ayırt etmek için kullanışlıdır.",
    alert_message_help: "Canlı değer için {state}, isim için {name}, varlık kimliği için {entity}, cihaz adı için {device} kullanın. Tam HA şablonlarını da destekler: {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Öncelik",
    alert_theme: "Tema",
    alert_icon: "İkon",
    alert_icon_help: "Tema emojisini kullanmak için boş bırakın. Özel emoji girin. HA'dan varlığın MDI ikonunu otomatik göstermek için 'HA ikonu kullan'ı etkinleştirin (veya seçiciyle seçin).",
    auto_icon_preview: "Varlıktan otomatik ikon",
    use_ha_icon: "Home Assistant ikonu kullan (mdi:)",
    use_entity_picture: "Varlık resmini simge olarak kullan",
    icon_image: "Özel resim (yol veya URL)",
    icon_image_help: "/local/ yolu veya tam URL. Örn: /local/icons/home.png",
    icon_color: "İkon rengi",
    icon_color_help: "CSS rengi: örn. #ff0000, red, var(--error-color). Tema varsayılanı için boş bırak.",
    accent_color: "Vurgu rengi",
    accent_color_help: "Tema kenarlık ve rozet rengini geçersiz kılar. CSS: örn. #ff0000, red. Tema varsayılanı için boş bırak.",
    icon_size: "İkon boyutu",
    icon_size_help: "CSS değeri: örn. 1.2em, 24px. Tema varsayılanı için boş bırak (1.6em).",
    on_change: "HERHANGİ durum değişikliğinde tetikle",
    on_change_help: "Varlık durumu değiştiğinde uyarı tetiklenir (herhangi bir değer). Ek VE/VEYA koşulları hâlâ değerlendirilir. Sayaçlar, zaman damgaları, sabit durumları olmayan sensörler gibi olaylar için en uygunudur.",
    trigger_delay: "⏳ Tetikleme gecikmesi (saniye)",
    trigger_delay_help: "Uyarı yalnızca koşul en az N saniye doğru kalırsa görünür (HA otomasyonunun 'for:' süresi gibi). Hemen tetiklemek için boş bırak.",
    auto_dismiss_section: "Otomatik kapat",
    auto_dismiss_after: "N saniye sonra otomatik gizle",
    auto_dismiss_after_help: "Uyarı N saniye sonra otomatik gizlenir. Her zaman görünür tutmak için boş bırak.",
    show_badge: "Rozet göster",
    badge_label: "Özel rozet etiketi",
    badge_label_help: "Tema varsayılan etiketini kullanmak için boş bırak",
    delete: "Sil",
    duplicate_alert: "Uyarıyı çoğalt",
    disable_alert: "Uyarıyı devre dışı bırak",
    enable_alert: "Uyarıyı etkinleştir",
    alert_disabled: "KAPALI",
    priority_1: "1 — Kritik (kırmızı)",
    priority_2: "2 — Uyarı (turuncu)",
    priority_3: "3 — Bilgi (mavi)",
    priority_4: "4 — Düşük öncelik (gri)",
    no_alerts: "Yapılandırılmış uyarı yok. Başlamak için 'Uyarı ekle'ye tıklayın.",
    alert_num: "Uyarı",
    collapse: "Kapat",
    expand: "Düzenle",
    move_up: "Yukarı",
    move_down: "Aşağı",
    version: "Sürüm",
    op_eq: "= eşittir",
    op_ne: "≠ eşit değil",
    op_gt: "> büyüktür",
    op_lt: "< küçüktür",
    op_gte: "≥ büyük eşit",
    op_lte: "≤ küçük eşit",
    op_contains: "⊃ içerir",
    op_not_contains: "⊅ içermez",
    op_older:        "⏳ şundan eski (sn)",
    op_newer:        "🆕 şundan yeni (sn)",
    cycle_animation: "Geçiş animasyonu",
    anim_none:    "🚫 Yok — anlık değişim",
    anim_fold:    "🃏 Fold — 3D sayfa dönüşü",
    anim_slide:   "➡️ Slide — yatay itme",
    anim_fade:    "🌫️ Fade — çapraz erime",
    anim_flip:    "🔄 Flip — kart çevirme",
    anim_zoom:    "🔍 Zoom — ölçek darbesi",
    anim_glitch:  "⚡ Glitch — dijital gürültü",
    anim_bounce:  "🏀 Bounce — elastik yay",
    anim_swing:   "🎪 Swing — sarkaç",
    anim_blur:    "💨 Blur — gaussian erime",
    anim_split:   "✂️ Split — dikey bölme",
    anim_roll:    "🎲 Roll — döndürY + kaydırma",
    anim_curtain: "🎭 Curtain — tiyatro açılışı",
    mode_entity: "🏷️ Tek varlık",
    mode_filter: "🔎 Çok varlıklı filtre",
    mode_entity_help: "Belirli bir varlığı izle.",
    mode_filter_help: "Aktif filtreyle eşleşen her varlık için ayrı uyarı oluşturur.",
    filter_section: "Varlık filtreleri",
    entity_filter: "Varlık filtresi (metin)",
    entity_filter_help: "Kimliği veya adı bu metni içeren tüm varlıklarla eşleşir. * joker karakterini destekler (örn. sensor.battery_*_level). Listeyi önizlemek için sayıya tıkla. Mesajda {name}, {entity}, {state}, {device} kullan.",
    entity_filter_count: "varlık eşleşti",
    entity_filter_excluded: "hariç tutuldu",
    entity_filter_zero: "Hiç varlık eşleşmedi",
    entity_filter_exclude_tip: "Hariç tutmak için varlığa tıkla — yeniden dahil etmek için tekrar tıkla",
    entity_filter_invert: "Seçimi ters çevir",
    entity_filter_exclude_label: "Şu varlıkları hariç tut",
    device_class: "Cihaz sınıfı (isteğe bağlı)",
    device_class_help: "örn. smoke, battery, motion — bu device_class'a sahip her varlık için bir uyarı oluşturur. Metin filtresine alternatif.",
    label_filter: "HA Etiket filtresi (isteğe bağlı)",
    label_filter_help: "Yalnızca bu HA etiketine sahip varlıklarla eşleş. Metin filtresi, device_class ve alan ile birleştirilebilir (VE mantığı).",
    label_filter_exclude: "HA etiketlerini hariç tut (isteğe bağlı)",
    label_filter_exclude_help: "Diğer filtrelerle eşleşse bile bu etiketlerden birine sahip varlıkları atlar.",
    compact: "Kompakt düzen",
    compact_help: "Rozet üstte simgenin yanında, mesaj tam genişlikte ayrı satırda — dar sütunlarda kullanışlı.",
    snooze_menu_dismiss: "💤 menüsüne “Kapat” ekle",
    snooze_menu_dismiss_help: "Erteleme menüsünün altında Kapat seçeneği gösterir: varlık değişene kadar uyarıyı gizler.",
    area_filter: "HA Alan filtresi (isteğe bağlı)",
    area_filter_help: "Yalnızca seçili alandaki varlıklarla eşleş. Önce varlık alanını kontrol eder, ardından cihaz alanına geri döner.",
    alert_attribute: "Nitelik (isteğe bağlı)",
    alert_attribute_help: "örn. battery_level — varlık durumunu kullanmak için boş bırak. İç içe yolları destekler: örn. activity.0.forecast",
    secondary_entity: "İkincil değer varlığı (isteğe bağlı)",
    secondary_entity_help: "Bu varlığın canlı değerini mesajın altında ekstra satır olarak gösterir. Örn. açık bölgeleri veya aktif uyarıları listeleyen bir sensör.",
    secondary_text: "Statik ikincil metin (isteğe bağlı)",
    secondary_text_help: "Mesajın altında gösterilen sabit metin. {state}, {name}, {entity} destekler. Sensör varlığı gerekmez.",
    show_filter_name: "Varlık adını göster (entity_filter'dan)",
    show_filter_state: "Durumu göster",
    battery_trim_name: "«Battery» ekini addan kaldır",
    secondary_attribute: "İkincil değer niteliği",
    show_secondary_name: "Değerin yanında varlık adını göster",
    conditions_section: "Ekstra koşullar",
    conditions_logic: "Mantık",
    logic_and: "VE — tümü eşleşmeli",
    logic_or: "VEYA — en az biri eşleşmeli",
    add_condition: "Koşul ekle",
    condition_entity: "Koşul varlığı",
    condition_attribute: "Koşul niteliği",
    tap_action_section: "Dokunma eylemi",
    double_tap_action_section: "Çift dokunma eylemi",
    hold_action_section: "Basılı tutma eylemi (500ms)",
    clear_tap_action_section: "'Her şey yolunda' kartına dokunma",
    clear_double_tap_action_section: "'Her şey yolunda' kartına çift dokunma",
    clear_hold_action_section: "'Her şey yolunda' kartında basılı tutma (500ms)",
    snooze_action_section: "Erteleme eylemi 💤 — erteleme düğmesine basıldığında çalıştırılır",
    card_override_section: "Özel kart 🃏",
    card_override_help: "Temayı herhangi bir yerel HA kartıyla (tile, entity, button…) değiştirir. Uyarı varlığı için yer tutucu olarak 'this.entity_id' kullanın. Normal temayı kullanmak için boş bırakın.",
    persistent: "Kalıcı alarm 🔒",
    persistent_help: "Sensör normale döndükten sonra bile görünür kalır. Kapatmak için ✕ düğmesine basın.",
    group_section: "Uyarıları grupla 🗂️",
    group: "Gruplamayı etkinleştir",
    group_min: "Gruplamak için minimum",
    group_min_help: "Grup özetini göstermeden önce gerekli minimum aktif varlık sayısı (varsayılan: 3).",
    group_message: "Grup mesajı",
    group_message_help: "Aktif uyarı sayısı için {count}, isim listesi için {names} kullanın. Örn. '{count} sensör aktif'. {{ states('sensor.x') }} şablonlarını destekler.",
    group_secondary_text: "Grup ikincil metni",
    group_secondary_text_help: "Grup mesajının altındaki ikincil satır. {count} ve {names} destekler. Ayarlanmazsa, varlık adı listesini gösterir.",
    group_expanded_message: "Öğe mesajı (genişletilmiş)",
    group_expanded_message_help: "Grup genişletildiğinde her varlık için mesaj. {state}, {name}, {entity}, {device}, {area} kullanın. {{ states('sensor.x') }} şablonlarını destekler.",
    group_tap_action_section: "Grup dokunma eylemi",
    group_hold_action_section: "Grup basılı tutma eylemi",
    timer_theme_category: "Zamanlayıcı",
    message_placeholder_hint: "Yer tutucular: {name} varlık adı, {state} durum, {entity} varlık kimliği, {device} cihaz adı, {area} alan",
    timer_placeholder_hint: "Geri sayımı göstermek için mesajda {timer} kullanın (örn. 'Devre dışı {timer}')",
    action_type: "Eylem türü",
    action_none: "Hiçbiri",
    action_call_service: "Servis çağır",
    action_navigate: "Sayfaya git",
    action_more_info: "Daha fazla bilgi",
    action_url: "URL aç",
    action_service: "HA servisi",
    action_target: "Hedef varlık",
    action_service_data: "Ekstra veri (isteğe bağlı JSON)",
    action_navigate_path: "Yol (örn. /lovelace/home)",
    action_url_path: "Açılacak URL",
    action_assist: "Sesli asistan",
    action_dismiss: "Kalıcı olarak kapat",
    action_undismiss: "Reddedilenleri geri yükle",
    action_dismiss_group: "Tüm grubu kapat",
    action_pipeline_id: "Pipeline (boş = tercih edilen)",
    action_pipeline_id_help: "Kullanılacak sesli pipeline ID'si. Tercih edilen pipeline için boş bırakın.",
    action_start_listening: "Dinlemeyi başlat",
    action_confirmation: "Ask for confirmation",
    action_confirmation_help: "Shows a \"Are you sure?\" prompt before executing the action. Useful for destructive operations like disarming an alarm or unlocking doors.",
    action_confirmation_text: "Confirmation message (optional)",
    action_confirmation_placeholder: "Are you sure you want to execute this action?",
    delete_item: "Sil",
    section_overlay: "Overlay Bildirimi 🔔",
    overlay_mode: "Uyarı tetiklendiğinde overlay banner göster",
    overlay_mode_help: "Yeni bir uyarı aktif olduğunda ekranın üstünde sabit banner gösterir — herhangi bir pano görünümünden görünür.",
    overlay_position: "Konum",
    overlay_pos_top: "Üst",
    overlay_pos_bottom: "Alt",
    overlay_pos_center: "Orta",
    overlay_duration: "Süre (saniye, 0 = yalnızca manuel kapat)",
    overlay_duration_help: "Banner otomatik kapanmadan önceki saniye. 0 = manuel kapatma gerektirir.",
    overlay_scale: "Banner boyutu",
    overlay_scale_help: "Uzaktan daha iyi görünürlük için metin ve ikonu ölçekle.",
    overlay_how_works: "Banner yalnızca kart ekranda görünmediğinde gösterilir — farklı bir görünüm veya görüş alanı dışında. Uyarı zaten görünürken gereksiz banner gösterilmez.",
    overlay_min_priority: "Overlay için minimum öncelik",
    overlay_min_priority_help: "Overlay banner'ı yalnızca bu değere ≤ önceliğe sahip uyarılar için göster (1=Kritik, 2=Uyarı, 3=Bilgi, 4=Düşük). Tüm uyarılar için boş bırakın.",
    overlay_dismissible: "Manuel kapatmaya izin ver",
    overlay_dismissible_help: "Kapatıldığında, banner asla otomatik gizlenmez ve kapat düğmesi yoktur — koşul çözülene kadar kalır. Paylaşımlı panolar için yararlı.",
    overlay_rotation: "Birden fazla alarm arasında geç",
    overlay_rotation_help: "Aynı anda birden fazla alarm aktifken, banner 1/N sayacıyla aralarında döner — kartın yaptığı gibi.",
    overlay_rotation_interval: "Rotasyon aralığı (saniye)",
    overlay_rotation_interval_help: "Her alarmın sonrakine geçmeden önce ekranda kaldığı saniye sayısı.",
    overlay_layout: "Düzen",
    overlay_layout_banner: "Banner (klasik)",
    overlay_layout_toast: "Toast (kompakt bildirim)",
    overlay_layout_help: "Toast, telefon veya bilgisayardaki bildirimler gibi renkli çerçeveli, kompakt ve koyu bir bildirimdir. En iyi bir köşede görünür.",
    overlay_pos_top_left: "Sol üst",
    overlay_pos_top_right: "Sağ üst",
    overlay_pos_bottom_left: "Sol alt",
    overlay_pos_bottom_right: "Sağ alt",
    overlay_appearance: "Görünüm",
    overlay_width: "Genişlik",
    overlay_height: "Minimum yükseklik",
    overlay_margin: "Ekran kenarına uzaklık",
    overlay_padding: "İç boşluk",
    overlay_border_radius: "Köşe yarıçapı",
    overlay_size_help: "İsteğe bağlı. Sayı piksel olarak okunur (410) veya 26rem ya da 90% gibi bir CSS boyutu kullanın. Varsayılan için boş bırak.",
    overlay_opacity: "Arka plan opaklığı (%)",
    overlay_opacity_help: "100 = tam opak. Daha düşük değerlerde dashboard arkadan görünür.",
    overlay_ha_theme: "Home Assistant tema renklerini kullan",
    overlay_ha_theme_help: "Banner, renkli arka plan yerine temanızın kart arka planı ve metin renklerini kullanır.",
    overlay_stack: "Birden fazla bildirimi alt alta göster",
    overlay_stack_help: "Tek tek göstermek yerine her etkin uyarı için bir bildirimi alt alta gösterir. Alarmlar arasında geçiş ile birlikte kullanılamaz.",
    overlay_stack_max: "Ekrandaki maksimum bildirim sayısı",
    overlay_tap_action: "Dokunma, uyarının dokunma eylemini çalıştırır",
    overlay_tap_action_help: "Banner'a dokunmak uyarının dokunma eylemini (sayfaya gitme, URL, daha fazla bilgi veya servis çağrısı) çalıştırır ve banner'ı kapatır.",
    overlay_alert_section: "Overlay banner içeriği",
    overlay_source_name: "Kaynak adı",
    overlay_source_name_help: "Rozetin yerine gösterilir, örn. uygulamanın veya entegrasyonun adı. Şablonlar desteklenir.",
    overlay_source_icon: "Kaynak simgesi",
    overlay_source_icon_help: "Kaynak adının yanında gösterilen bir mdi: simgesi veya emoji.",
    overlay_source_logo: "Kaynak logosu (görsel URL)",
    overlay_source_logo_help: "Kaynak adının yanında gösterilen küçük görsel, örn. /local/logo.png. Kaynak simgesinin yerine kullanılır.",
    overlay_thumbnail: "Küçük resim (görsel URL veya şablon)",
    overlay_thumbnail_help: "Banner'ın solunda simge yerine gösterilen resim: bir afiş, bir kapak, bir anlık görüntü. URL, /local/ yolu veya bunlardan birini döndüren bir şablon kabul eder.",
    overlay_thumbnail_width: "Küçük resim genişliği",
    overlay_thumbnail_height: "Küçük resim yüksekliği",
    alert_overlay: "Overlay'de göster",
    alert_overlay_help: "Bu uyarıyı overlay banner'ından hariç tutmak için devre dışı bırakın. Normal kartta görünür kalmaya devam eder.",
    disable_animation: "Animasyonları devre dışı bırak 🎬",
    disable_animation_help: "Tüm ortam döngü animasyonlarını (nabız, yanıp sönme, simge sallanması, hava efektleri) tüm uyarılar için devre dışı bırakır. Döngü geçişleri ve ticker kaydırma etkilenmez.",
    disable_animation_alert_help: "Bu bireysel uyarı için ortam animasyonlarını devre dışı bırakır (nabız, yanıp sönme, simge sallanması). Global ayarı geçersiz kılar.",
    visible_to_section: "👤 Kullanıcı Görünürlüğü",
    visible_to_label: "Kimler için görünür",
    visible_to_all: "Herkes (varsayılan)",
    visible_to_admin: "Yalnızca yöneticiler",
    visible_to_non_admin: "Yalnızca yönetici olmayanlar",
    visible_to_custom: "Belirli kullanıcılar...",
    visible_to_help: "Bu uyarıyı HA kullanıcı türüne göre filtrele. 'Belirli kullanıcılar' ile bir ad veya virgülle ayrılmış ad listesi girin.",
    visible_to_users_label: "Kullanıcı adları (virgülle ayrılmış)",
    visible_to_loading: "Kullanıcılar yükleniyor...",
    time_range_section: "🕐 Aktif zaman aralığı",
    time_range_from: "Başlangıç (SS:DD)",
    time_range_to: "Bitiş (SS:DD)",
    time_range_help: "Bu uyarıyı yalnızca belirtilen zaman aralığında göster. Gece yarısı geçişini destekler (örn. 22:00–06:00). Kısıtlama olmadan için boş bırak.",
    music_player_controls: "Müzik çalar kontrolleri",
    music_player_controls_help: "Albüm kapağı arka planıyla oynat/duraklat, önceki, sonraki ve sessiz kontrollerini gösterir. Yalnızca varlık bir media_player olduğunda çalışır.",
    music_player_color: "Vurgu rengi",
    music_show_art: "Albüm kapağını göster",
    music_show_title: "Parça başlığını göster",
    music_show_artist: "Sanatçıyı göster",
    music_show_controls: "Oynatma kontrollerini göster",
    music_show_power: "Güç düğmesi",
    music_show_player_picker: "Oynatıcı seçici",
    music_compact_layout: "Kompakt düzen (meta veriler sağ üstte)",
    music_compact_show_badge: "NOW PLAYING rozeti (kompakt düzen)",
  },
  sr: {
    tab_general: "Опште",
    tab_alerts: "Упозорења",
    tab_overlay: "Преклапање",
    tab_allclear: "Све је у реду",
    back: "Назад",
    all_clear_disabled_help:
      "Омогућите 'Све је у реду' да бисте подесили поруку када нема упозорења.",
    tab_layout: "Распоред",
    hub_desc_general: "Циклус, одлагање и историја",
    hub_desc_layout: "Тема, висина картице и визуелни изглед",
    hub_desc_overlay: "Глобални банер на свим контролним таблама",
    hub_desc_alerts: "Управљајте условима упозорења",
    hub_desc_allclear: "Порука када нема упозорења",
    hub_star_github: "Оставите звездицу на GitHub-у",
    hub_report_issue: "Пријавите проблем",
    hub_welcome: "Добродошли! Подесите своју картицу избором одељка испод.",
    clear_display_mode_label: "Режим приказа",
    clear_mode_message: "💬 Прилагођена порука",
    clear_mode_clock: "🕐 Сат",
    clear_mode_weather: "🌤 Време",
    clear_mode_weather_clock: "🌤🕐 Време + Сат",
    clear_mode_forecast: "📅 Недељна прогноза",
    clear_mode_weather_forecast: "🌤📅 Време + Прогноза (наизменично)",
    weather_forecast_interval: "Интервал смењивања (секунде)",
    weather_forecast_interval_help:
      "Секунде између тренутног времена и недељне прогнозе. Подразумевано: 5",
    clear_weather_entity_label: "Метео ентитет (weather.*)",
    clear_weather_sensors_title: "Прилагођени сензори (опционо)",
    clear_weather_temperature_entity: "Температура (локални сензор)",
    clear_weather_humidity_entity: "Влажност ваздуха (локални сензор)",
    clear_weather_temp_high_entity: "Данашња максимална температура (сензор)",
    clear_weather_temp_low_entity: "Данашња минимална температура (сензор)",
    clear_weather_aqi_entity: "Квалитет ваздуха / PM2.5 (сензор)",
    clear_weather_extra_title: "Додатне вредности (било који ентитет)",
    clear_weather_extra_add: "Додај вредност",
    clear_weather_extra_entity: "Ентитет",
    clear_weather_extra_icon: "Икона (опционо)",
    clear_weather_extra_name: "Ознака (опционо)",
    clear_clock_show_date: "Прикажи датум",
    clear_clock_12h: "12-часовни формат (AM/PM)",
    clear_clock_show_seconds: "Прикажи секунде",
    clear_forecast_show_date: "Прикажи датум у прогнози",
    clear_forecast_show_rain: "Прикажи кишу у прогнози",
    clear_clock_size: "Величина сата",
    clear_clock_size_help: "1 = нормално, 1.5 = 50% веће, 2 = двоструко. Само време, не и датум.",
    clear_clock_date_label: "Положај датума",
    clear_clock_style_label: "Стил сата",
    clear_clock_colors_title: "Прилагођене боје (опционо)",
    clear_clock_color: "Боја цифара сата",
    clear_clock_date_color: "Боја датума",
    clear_clock_background: "Боја позадине",
    clear_weather_style_label: "Стил метео беџа",
    clear_disable_animation: "Онемогући метео анимације",
    clear_disable_animation_help:
      "Зауставља сунце, облаке, звезде и атмосферске ефекте у виџету Све је у реду.",
    style_default: "Подразумевано",
    style_aurora: "🌌 Аурора",
    style_gold: "✨ Златни",
    style_matrix: "🟢 Матрикс",
    style_frosted: "🧊 Замрзнути",
    style_solid: "⬛ Пуни",
    style_minimal: "◻ Минимални",
    style_stage: "🎭 Позорница",
    style_split: "▌▐ Подељени",
    style_cinematic: "🎬 Биоскопски",
    style_wallpanel: "📺 Зидни панел",
    date_position_above: "⬆ Изнад сата",
    date_position_below: "⬇ Испод сата",
    cycle_interval: "Интервал циклуса (секунде)",
    cycle_interval_help:
      "Секунде између два упозорења када их је активно више од једног",
    show_widget_in_cycle: "Прикажи време/сат у циклусу",
    section_all_clear: "Картица 'све је у реду'",
    section_layout: "Распоред и изглед",
    section_cycling: "Циклус и анимација",
    section_snooze: "Одлагање 💤",
    section_history: "Историја",
    section_automation: "Аутоматизација",
    active_state_entity: "Ентитет активног стања",
    active_state_entity_help:
      "Уписује on/off у input_boolean када се ово упозорење активира или поништи",
    active_state_entity_warning:
      "⚠️ Ради само ако је контролна табла стално отворена у прегледачу (нпр. фиксни таблет). Ако се картица затвори, boolean се не ажурира.",
    show_when_clear: "Прикажи када нема упозорења",
    large_buttons: "Велика дугмад увек видљива (💤 и 📋)",
    ha_theme:
      "Прилагоди HA теми (компатибилно са Mushroom и свим глобалним темама)",
    swipe_to_snooze: "Превуците улево за утишавање 💤 (идеално за мобилни)",
    vertical: "Вертикални распоред (икона горе, текст доле, центрирано)",
    text_align_center:
      "Центриран текст (корисно за веома широке Panel распореде)",
    card_height: "Фиксна висина картице (px)",
    card_height_help:
      "Фиксира висину како би се избегло померање распореда при промени упозорења. Оставите празно за аутоматску висину.",
    card_height_fill: "Испуни фиксну висину",
    card_height_fill_help:
      "Проширује блок упозорења на целу висину, тако да кратка упозорења имају исту величину као и дуга.",
    font_scale: "Размера фонта (за HD/4K екране)",
    font_scale_help:
      "Пропорционално увећава текст + иконе + унутрашњи размак. 1 = нормално, 1.5 = 50% веће, 2 = двоструко. Користите за зидне панеле или велике телевизоре. Можда ћете морати да повећате grid_options.rows.",
    card_border: "Прикажи ивицу и назив картице",
    card_border_help:
      "Додаје стандардну ивицу Home Assistant-а око картице. Када нема активних упозорења, приказује чувар места са називом картице уместо да је потпуно сакрије.",
    card_background: "Прилагођена позадина / провидност",
    card_background_help:
      "Омогућите за коришћење HA променљиве теме (--ha-card-background). Унесите прилагођену CSS вредност за фиксну боју, нпр. rgba(0,0,0,0.5).",
    show_snooze_bar: "Прикажи траку за поновно активирање одложених 💤",
    show_dismiss_bar: "Прикажи траку за враћање игнорисаних 🔕",
    show_snooze_button: "Прикажи дугме за одлагање 💤",
    show_history_button: "Прикажи дугме историје 📋",
    show_counter: "Прикажи бројач упозорења (1/3)",
    secondary_value_align: "Положај секундарне вредности",
    secondary_value_align_below: "Испод наслова (подразумевано)",
    secondary_value_align_right: "Десно од наслова",
    snooze_default_duration: "Понашање одлагања 💤",
    snooze_default_duration_help:
      "Мени трајања: додир на 💤 отвара мени за избор дужине утишавања. Фиксно трајање: додир на 💤 одмах утишава без менија.",
    snooze_option_menu: "Прикажи мени трајања (као раније)",
    snooze_duration: "Трајање одлагања за ово упозорење 💤",
    snooze_duration_help:
      "Замењује глобално подешавање. Празно = користи глобално.",
    snooze_duration_menu: "Мени трајања",
    snooze_duration_global: "Користи глобално подешавање",
    sound_enabled: "Звучно обавештење при појави упозорења",
    sound_enabled_help:
      "Репродукује аутоматски генерисани тон када упозорење постане активно. Звук зависи од категорије (Критично = двоструки високи бип, Пажња = средњи бип, Инфо = меки бип, ОК = звонце). Захтева да прегледач дозвољава аутоматску репродукцију.",
    sound_url: "Прилагођени URL звука (глобално)",
    sound_url_help:
      "URL .mp3 или .wav датотеке која се користи уместо подразумеваног звука. Оставите празно за генерисани звук.",
    alert_sound: "Омогућен звук за ово упозорење",
    alert_sound_url: "Прилагођени URL звука за ово упозорење",
    alert_sound_url_help:
      "Замењује глобални URL. Оставите празно за коришћење глобалног.",
    tab_tts: "Синтеза говора",
    hub_desc_tts: "Читајте упозорења наглас",
    tts_how_works: "Како функционише",
    tts_how_standard:
      "Стандардно (Google Home, Sonos, Piper…): изаберите медија плејер и TTS механизам. Механизам се аутоматски открива ако није подешен.",
    tts_how_alexa:
      "Alexa / notify / мобилни: изаберите одговарајући notify сервис. Картица директно позива notify.НАЗИВ без потребе за TTS механизмом.",
    tts_how_peralert:
      "Свако упозорење може омогућити TTS прекидачем 🗣️ у панелу за подешавање упозорења и заменити звучник, механизам или notify сервис.",
    tts_master_toggle: "Омогући синтезу говора (TTS)",
    tts_master_toggle_help:
      "Главни прекидач. Ако је искључен, ниједно упозорење не чита поруку наглас, чак и ако је TTS омогућен на појединачном упозорењу.",
    section_tts: "🗣️ Синтеза говора (TTS)",
    tts_entity_global: "Подразумевани звучник (медија плејер)",
    tts_entity_global_help:
      "Медија плејер који се подразумевано користи за сва TTS упозорења. Може се заменити за појединачно упозорење.",
    tts_engine_global: "TTS механизам (опционо)",
    tts_engine_global_help:
      "TTS ентитет који се користи (нпр. tts.piper, tts.home_assistant_cloud). Ако није подешен, открива се аутоматски.",
    tts_notify_service: "Алтернативни notify сервис (Alexa / мобилни)",
    tts_notify_service_help:
      "Назив notify сервиса који се користи уместо tts.speak (нпр. alexa_media_echo_kuhinja). Када је подешен, поља за звучник и TTS механизам се игноришу.",
    tts_notify_type: "Тип Alexa обавештења",
    tts_notify_type_tts: "tts (појединачни уређај)",
    tts_notify_type_announce: "announce (група / multiroom)",
    alert_tts: "Гласовна најава TTS",
    alert_tts_help:
      "Када се упозорење активира, текст се чита наглас преко подешеног медија плејера или notify сервиса.",
    alert_tts_entity: "TTS звучник (замењује глобални)",
    alert_tts_engine: "TTS механизам (замењује глобални)",
    alert_tts_notify_service: "Notify сервис (замењује глобални)",
    alert_tts_notify_type: "Тип обавештења (замењује глобални)",
    alert_tts_message: "Прилагођени TTS текст",
    alert_tts_message_help:
      "Алтернативни текст за читање. Ако је празно, користи поруку упозорења.",
    section_push_notify: "📱 Push обавештења",
    push_notify_master_toggle: "Омогући push обавештења на мобилном",
    push_notify_master_toggle_help:
      "Главни прекидач. Ако је искључен, ниједно упозорење не шаље push обавештење, чак и ако је омогућено на појединачном упозорењу.",
    client_side_warning:
      "⚠️ Ради само ако је HA контролна табла отворена у прегледачу (рачунар, фиксни таблет или Companion апликација у првом плану). За критична упозорења 24/7 користите HA аутоматизацију на страни сервера.",
    alert_push_notify: "Пошаљи push обавештење на мобилни",
    alert_push_notify_help:
      "Када се упозорење активира, шаље push обавештење преко изабраног notify сервиса.",
    alert_push_notify_title: "Наслов обавештења (Jinja2)",
    alert_push_notify_title_help:
      "Наслов који се шаље у push обавештењу. Ако је празно, користи ознаку беџа упозорења.",
    alert_push_notify_message: "Порука обавештења (Jinja2)",
    alert_push_notify_message_help:
      "Порука која се шаље у push обавештењу. Ако је празно, користи поруку упозорења.",
    alert_push_notify_data: "Payload подаци (YAML)",
    alert_push_notify_data_help:
      "Додатни payload који се прослеђује notify сервису под кључем data — омогућава радње, прилагођене звукове, критична упозорења (заобилази DND), ознаке, групе. Стрингови подржавају чуваре места {state}/{{ ... }}.",
    alert_push_notify_service: "Notify сервис",
    alert_camera_entity: "Камера у преклапању",
    alert_camera_entity_help:
      "Када се упозорење активира, приказује ову камеру у банеру преклапања. Видљиво само у преклапању, не и на картици.",
    alert_camera_live: "📹 Пренос уживо (уместо снимка)",
    alert_camera_live_help:
      "Приказује пренос камере уживо уместо статичне слике. Захтева камеру са подршком за стриминг.",
    alert_camera_in_card: "Прикажи као позадину у упозорењу",
    alert_camera_in_card_help:
      "Камера се појављује као замућена позадина директно на слајду упозорења, видљива при свакој ротацији — не само у преклапању.",
    test_mode: "Тест режим",
    test_mode_desc:
      "Приказује сва упозорења као активна, игноришући услове. Анимација померања је паузирана — отворите упозорење у уређивачу да бисте га одмах видели на картици.",
    test_mode_warning: "Не заборавите да искључите тест режим пре чувања!",
    history_max_events: "Историја — максималан број догађаја за чување",
    history_max_events_help:
      "Аутоматски бележи свако упозорење које се активира. Додирните 📋 на картици да видите историју са датумом/временом. Подаци се чувају у прегледачу.",
    history: "Историја",
    history_clear: "Испразни",
    history_empty: "Нема забележених догађаја",
    clear_message: "Порука када нема активних упозорења",
    clear_badge_label:
      "Ознака беџа (нпр. 'Све је у реду', оставите празно за подразумевано)",
    clear_icon_label: "Икона 'све је у реду' (емоџи или mdi:)",
    clear_icon_color_label: "Боја иконе 'све је у реду'",
    clear_icon_size_label: "Величина иконе 'све је у реду'",
    clear_theme: "Тема за стање 'све је у реду'",
    alerts_list: "Листа подешених упозорења",
    add_alert: "Додај упозорење",
    add_from_template: "+ Додај из шаблона...",
    alert_entity: "Ентитет",
    alert_operator: "Услов",
    alert_state: "Вредност",
    alert_state_help: "нпр. 'on', '80' (бројчано са > < >= <=). Подржава шаблоне: {{ states('input_number.x') }}",
    op_lt: "< мање од",
    op_gte: "≥ веће или једнако",
    op_lte: "≤ мање или једнако",
    op_contains: "⊃ садржи",
    op_not_contains: "⊅ не садржи",
    op_older: "⏳ старије од (сек)",
    op_newer: "🆕 новије од (сек)",
    cycle_animation: "Анимација прелаза",
    anim_none: "🚫 Без анимације — тренутна промена",
    anim_fold: "🃏 Преклоп — 3Д савијање",
    anim_slide: "➡️ Клизање — померање",
    anim_fade: "🌫️ Блеђење — постепено појављивање",
    anim_flip: "🔄 Окретање — превртање",
    anim_zoom: "🔍 Зум — увећање",
    anim_glitch: "⚡ Глич — дигитални ефекат",
    anim_bounce: "🏀 Одскок — еластично одбијање",
    anim_swing: "🎪 Њихање — клатно",
    anim_blur: "💨 Замућење — блур ефекат",
    anim_split: "✂️ Подела — вертикално раздвајање",
    anim_roll: "🎲 Котрљање — окретање",
    anim_curtain: "🎭 Завеса — позоришни прелаз",
    mode_entity: "🏷️ Појединачни ентитет",
    mode_filter: "🔎 Филтер више ентитета",
    mode_entity_help: "Прати један одређени ентитет.",
    mode_filter_help:
      "Генерише засебно упозорење за сваки ентитет који одговара подешеним филтерима.",
    filter_section: "Филтери ентитета",
    entity_filter: "Филтер ентитета (текст)",
    entity_filter_help:
      "Претражује све ентитете чији ИД или назив садржи овај текст. Подржава џокер знак * (нпр. sensor.battery_*_level). Кликните на бројач да видите листу и користите 'Обрни избор'. Користите {name}, {entity}, {state}, {device} у поруци.",
    entity_filter_count: "ентитета одговара",
    entity_filter_excluded: "искључено",
    entity_filter_zero: "Ниједан ентитет не одговара",
    entity_filter_exclude_tip:
      "Кликните на ентитет да га искључите — кликните поново да га укључите",
    entity_filter_invert: "Обрни избор",
    entity_filter_exclude_label: "Искључи ове ентитете",
    device_class: "Класа уређаја (опционо)",
    device_class_help:
      "нпр. smoke, battery, motion — прави упозорење за сваки ентитет са овом класом уређаја. Алтернатива текстуалном филтеру.",
    label_filter: "Филтер ХА ознаке (опционо)",
    label_filter_help:
      "Приказује упозорење само за ентитете који имају ову ХА ознаку. Може се комбиновати са текстуалним филтером, класом уређаја и просторијом (логика И).",
    label_filter_exclude: "Искључи ХА ознаке (опционо)",
    label_filter_exclude_help: "Прескаче ентитете који имају неку од ових ознака, чак и ако одговарају осталим филтерима.",
    compact: "Компактан распоред",
    compact_help: "Ознака горе поред иконе, а порука у свом пуном реду — згодно у уским колонама.",
    snooze_menu_dismiss: "Додај „Одбаци“ у мени 💤",
    snooze_menu_dismiss_help: "Приказује ставку Одбаци на дну менија одлагања: сакрива упозорење док се ентитет не промени.",
    area_filter: "Филтер ХА просторије (опционо)",
    area_filter_help:
      "Приказује упозорење само за ентитете у изабраној просторији. Прво проверава просторију ентитета, затим просторију уређаја.",
    alert_attribute: "Атрибут (опционо)",
    alert_attribute_help:
      "нпр. battery_level — оставите празно за коришћење стања ентитета. Подржава угнежђене путање: нпр. activity.0.forecast",
    secondary_entity: "Ентитет секундарне вредности (опционо)",
    secondary_entity_help:
      "Приказује тренутну вредност овог ентитета као додатни ред испод поруке. Нпр. сензор са листом отворених зона.",
    secondary_text: "Статички секундарни текст (опционо)",
    secondary_text_help:
      "Фиксни текст приказан испод поруке. Подржава {state}, {name}, {entity}. Не захтева ентитет сензора.",
    show_filter_name: "Прикажи назив ентитета (из филтера ентитета)",
    show_filter_state: "Прикажи стање",
    battery_trim_name: "Уклони наставак «Battery» из назива",
    secondary_attribute: "Атрибут секундарне вредности",
    show_secondary_name: "Прикажи назив ентитета поред вредности",
    conditions_section: "Додатни услови",
    conditions_logic: "Логика",
    logic_and: "И (AND) — сви испуњени",
    logic_or: "ИЛИ (OR) — бар један испуњен",
    add_condition: "Додај услов",
    condition_entity: "Ентитет услова",
    condition_attribute: "Атрибут услова",
    tap_action_section: "Додир — радња на кратак додир",
    double_tap_action_section: "Двоструки додир — радња на дупли додир",
    hold_action_section: "Задржавање — дуги притисак (500ms)",
    clear_tap_action_section:
      "Додир на картицу 'све је у реду' — радња на додир",
    clear_double_tap_action_section:
      "Двоструки додир на картицу 'све је у реду'",
    clear_hold_action_section:
      "Задржавање на картици 'све је у реду' — дуги притисак (500ms)",
    snooze_action_section:
      "Радња одлагања 💤 — извршава се додиром на дугме за одлагање",
    card_override_section: "Прилагођена картица 🃏",
    card_override_help:
      "Замењује тему било којом изворном ХА картицом (tile, entity, button…). Користите 'this.entity_id' као чувар места за ентитет упозорења. Оставите празно за подразумевану тему.",
    persistent: "Трајни аларм 🔒",
    persistent_help:
      "Остаје видљив чак и када се сензор врати у нормалу. Притисните ✕ да га уклоните.",
    group_section: "Групиши упозорења 🗂️",
    group: "Омогући груписање",
    group_min: "Минимум за груписање",
    group_min_help:
      "Минималан број активних ентитета пре приказивања групног прегледа (подразумевано: 3).",
    group_message: "Групна порука",
    group_message_help:
      "Користите {count} за број активних упозорења и {names} за листу назива. Нпр. '{count} активних сензора'. Подржава и {{ states('sensor.x') }}.",
    group_secondary_text: "Секундарни текст групе",
    group_secondary_text_help:
      "Секундарни ред испод групне поруке. Користите {count} и {names}. Ако није подешено, приказује списак назива.",
    group_expanded_message: "Појединачна порука (проширено)",
    group_expanded_message_help:
      "Порука за сваки ентитет када је група проширена. Користите {state}, {name}, {entity}, {device}, {area}. Подржава и {{ states('sensor.x') }}.",
    group_tap_action_section: "Додир на групу — радња на кратак додир",
    group_hold_action_section: "Задржавање на групи — радња на дуги притисак",
    timer_theme_category: "Тајмер",
    message_placeholder_hint:
      "Чувари места: {name} назив ентитета, {state} стање, {entity} ИД ентитета, {device} назив уређаја, {area} просторија",
    timer_placeholder_hint:
      "Користите {timer} у поруци за приказ одбројавања (нпр. 'Онемогућено на {timer}')",
    action_type: "Врста радње",
    action_none: "Ниједна",
    action_call_service: "Позови сервис",
    action_navigate: "Иди на страницу",
    action_more_info: "Отвори информације о ентитету",
    action_url: "Отвори веб адресу",
    action_service: "ХА сервис",
    action_target: "Циљни ентитет",
    action_service_data: "Додатни подаци (опциони ЈСОН)",
    action_navigate_path: "Путања (нпр. /lovelace/home)",
    action_url_path: "Веб адреса за отварање",
    action_assist: "Гласовни асистент",
    action_dismiss: "Трајно затвори",
    action_undismiss: "Врати игнорисане",
    action_dismiss_group: "Одбаци целу групу",
    action_pipeline_id: "Гласовни канал (празно = подразумевани)",
    action_pipeline_id_help:
      "ИД гласовног канала који се користи. Оставите празно за подразумевани.",
    action_start_listening: "Покрени слушање",
    action_confirmation: "Тражи потврду пре извршавања",
    action_confirmation_help:
      'Приказује прозор "Да ли сте сигурни?" пре извршавања радње. Корисно за осетљиве радње као што су искључивање аларма или откључавање врата.',
    action_confirmation_text: "Порука у прозору за потврду (опционо)",
    action_confirmation_placeholder:
      "Да ли сте сигурни да желите да извршите ову радњу?",
    delete_item: "Обриши",
    section_overlay: "Преклапајуће обавештење 🔔",
    overlay_mode: "Прикажи преклапајући банер када се појави упозорење",
    overlay_mode_help:
      "Приказује фиксни банер на врху екрана када се активира ново упозорење — видљиво са било ког приказа контролне табле.",
    overlay_position: "Положај",
    overlay_pos_top: "На врху",
    overlay_pos_bottom: "На дну",
    overlay_pos_center: "На средини",
    overlay_duration: "Трајање (секунде, 0 = само ручно затварање)",
    overlay_duration_help:
      "Број секунди пре него што банер аутоматски нестане. 0 = остаје до ручног затварања.",
    overlay_scale: "Величина банера",
    overlay_scale_help: "Увећава текст и икону ради боље видљивости из даљине.",
    overlay_how_works:
      "Банер се појављује само када картица није видљива на екрану — на другом приказу или ван прозора. Нема сувишног банера када је упозорење већ видљиво.",
    overlay_min_priority: "Минимални приоритет за преклапање",
    overlay_min_priority_help:
      "Приказује преклапајући банер само за упозорења са приоритетом ≤ од ове вредности (1=Критично, 2=Пажња, 3=Инфо, 4=Низак). Оставите празно за приказ свих упозорења.",
    overlay_dismissible: "Дозволи ручно затварање",
    overlay_dismissible_help:
      "Ако је искључено, банер се никада не затвара сам нити помоћу дугмета — остаје све док је услов активан. Корисно на јавним контролним таблама или за повремене кориснике.",
    overlay_rotation: "Смењуј више упозорења",
    overlay_rotation_help:
      "Када је активно више упозорења истовремено, банер их наизменично приказује уз бројач 1/Н — баш као и картица.",
    overlay_rotation_interval: "Интервал смењивања (секунде)",
    overlay_rotation_interval_help:
      "Број секунди приказа сваког упозорења пре преласка на следеће.",
    overlay_layout: "Распоред",
    overlay_layout_banner: "Банер (класичан)",
    overlay_layout_toast: "Toast (компактно обавештење)",
    overlay_layout_help: "Toast је компактно тамно обавештење са обојеним оквиром, као на телефону или рачунару. Најбоље изгледа у углу.",
    overlay_pos_top_left: "Горе лево",
    overlay_pos_top_right: "Горе десно",
    overlay_pos_bottom_left: "Доле лево",
    overlay_pos_bottom_right: "Доле десно",
    overlay_appearance: "Изглед",
    overlay_width: "Ширина",
    overlay_height: "Минимална висина",
    overlay_margin: "Растојање од ивице екрана",
    overlay_padding: "Унутрашњи размак",
    overlay_border_radius: "Заобљење углова",
    overlay_size_help: "Необавезно. Број се чита као пиксели (410), или користите CSS величину као што је 26rem или 90%. Оставите празно за подразумевану вредност.",
    overlay_opacity: "Непрозирност позадине (%)",
    overlay_opacity_help: "100 = потпуно непрозирно. Ниже вредности пропуштају приказ контролне табле.",
    overlay_ha_theme: "Користи боје Home Assistant теме",
    overlay_ha_theme_help: "Банер преузима боју позадине картица и боју текста ваше теме уместо обојене позадине.",
    overlay_stack: "Сложи више обавештења",
    overlay_stack_help: "Приказује по једно обавештење за свако активно упозорење, једно испод другог, уместо једног по једног. Није доступно заједно са смењивањем.",
    overlay_stack_max: "Највећи број обавештења на екрану",
    overlay_tap_action: "Додир покреће радњу на додир упозорења",
    overlay_tap_action_help: "Додир на банер покреће радњу на додир упозорења (навигација, URL, информације о ентитету или позив сервиса) и затвара га.",
    overlay_alert_section: "Садржај преклапајућег банера",
    overlay_source_name: "Назив извора",
    overlay_source_name_help: "Приказује се уместо беџа, нпр. назив апликације или интеграције. Шаблони су подржани.",
    overlay_source_icon: "Икона извора",
    overlay_source_icon_help: "Икона mdi: или емоџи приказан поред назива извора.",
    overlay_source_logo: "Лого извора (URL слике)",
    overlay_source_logo_help: "Мала слика приказана поред назива извора, нпр. /local/logo.png. Користи се уместо иконе извора.",
    overlay_thumbnail: "Сличица (URL слике или шаблон)",
    overlay_thumbnail_help: "Слика приказана лево у банеру уместо иконе: постер, омот, снимак. Прихвата URL, путању /local/ или шаблон који их враћа.",
    overlay_thumbnail_width: "Ширина сличице",
    overlay_thumbnail_height: "Висина сличице",
    alert_overlay: "Прикажи у преклапању",
    alert_overlay_help:
      "Искључите да бисте изузели ово упозорење из преклапајућег банера. Остаје видљиво на уобичајеној картици.",
    disable_animation: "Онемогући анимације 🎬",
    disable_animation_help:
      "Онемогућава све амбијенталне анимације (пулсирање, трептање, њихање икона, метео ефекте) на свим упозорењима. Прелази циклуса и померање траке нису обухваћени.",
    disable_animation_alert_help:
      "Онемогућава амбијенталне анимације за ово појединачно упозорење (пулсирање, трептање, њихање икона). Замењује глобално подешавање.",
    visible_to_section: "👤 Видљивост за кориснике",
    visible_to_label: "Видљиво за",
    visible_to_all: "Све (подразумевано)",
    visible_to_admin: "Само администраторе",
    visible_to_non_admin: "Само обичне кориснике",
    visible_to_custom: "Одређене кориснике...",
    visible_to_help:
      "Филтрира ово упозорење према типу ХА корисника. Код 'Одређени корисници' унесите једно име или листу одвојену зарезима.",
    visible_to_users_label: "Корисничка имена (одвојена зарезима)",
    visible_to_loading: "Учитавање корисника...",
    time_range_section: "🕐 Време активације",
    time_range_from: "Од (ЧЧ:ММ)",
    time_range_to: "До (ЧЧ:ММ)",
    time_range_help:
      "Приказује упозорење само у наведеном временском интервалу. Подржава прелазак преко поноћи (нпр. 22:00–06:00). Оставите празно без ограничења.",
    music_player_controls: "Контроле музичког плејера",
    music_player_controls_help:
      "Приказује пуштање/паузу, претходну, следећу нумеру и утишавање уз омот албума у позадини. Ради само када је ентитет media_player.",
    music_player_color: "Боја нагласка",
    music_show_art: "Прикажи омот албума",
    music_show_title: "Прикажи назив нумере",
    music_show_artist: "Прикажи извођача",
    music_show_controls: "Прикажи контроле репродукције",
    music_show_power: "Дугме за искључивање",
    music_show_player_picker: "Бирач плејера",
    music_compact_layout: "Компактан распоред (метаподаци горе десно)",
    music_compact_show_badge: "Беџ ТРЕНУТНО СЕ ПУШТА (компактан распоред)",
    severity_border: "Прикажи ивицу озбиљности",
    severity_border_help: "Црта обојену ивицу од 1px око сваког упозорења према његовој озбиљности (критично/упозорење/инфо/OK). Искључите да бисте задржали боје беџа и иконе без ивице. Ширина се подешава преко --atc-severity-border-width.",
    current_state: "Тренутно стање",
    alert_message: "Порука за приказ",
    alert_name: "Назив / ознака",
    alert_name_placeholder: "нпр. Сензори покрета, спрат 1",
    alert_name_help: "Опциони назив који се приказује испред поруке (нпр. 'Сензори покрета: ходник активан'). Користан уз entity_filter за разликовање група упозорења.",
    alert_message_help: "Користите {state} за тренутну вредност, {name} за назив, {entity} за ID ентитета, {device} за назив уређаја. Подржава и пуне HA шаблоне: {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Приоритет",
    alert_theme: "Тема",
    alert_icon: "Икона",
    alert_icon_help: "Оставите празно да бисте користили емоџи теме. Унесите сопствени емоџи. Укључите 'Користи Home Assistant икону' да би се аутоматски приказала MDI икона ентитета из HA (или је изаберите бирачем).",
    auto_icon_preview: "Аутоматска икона из ентитета",
    use_ha_icon: "Користи Home Assistant икону (mdi:)",
    use_entity_picture: "Користи слику ентитета као икону",
    icon_image: "Сопствена слика (путања или URL)",
    icon_image_help: "Путања /local/ или пун URL. Нпр.: /local/icons/home.png",
    icon_color: "Боја иконе",
    icon_color_help: "CSS боја: нпр. #ff0000, red, var(--error-color). Оставите празно за подразумевану боју теме.",
    accent_color: "Сопствена боја акцента",
    accent_color_help: "Замењује боју ивице картице и беџа. CSS: нпр. #ff0000, red. Оставите празно да бисте користили боју теме.",
    icon_size: "Величина иконе",
    icon_size_help: "CSS вредност: нпр. 1.2em, 24px. Оставите празно за подразумевану вредност теме (1.6em).",
    on_change: "Активирај при БИЛО КОЈОЈ промени стања",
    on_change_help: "Упозорење се активира сваки пут када се стање ентитета промени (било која вредност). Додатни И/ИЛИ услови се и даље проверавају. Најбоље за догађаје: бројаче, временске ознаке, сензоре без фиксних стања.",
    trigger_delay: "⏳ Кашњење активирања (секунде)",
    trigger_delay_help: "Упозорење се појављује само ако услов остане испуњен најмање N секунди (као трајање 'for:' у HA аутоматизацијама). Оставите празно за тренутно активирање.",
    auto_dismiss_section: "Аутоматско скривање",
    auto_dismiss_after: "Аутоматски сакриј након (секунде)",
    auto_dismiss_after_help: "Упозорење се аутоматски скрива након N секунди. Оставите празно да би увек било видљиво.",
    show_badge: "Прикажи беџ",
    badge_label: "Сопствени текст беџа",
    badge_label_help: "Оставите празно за подразумевани текст теме",
    delete: "Обриши",
    duplicate_alert: "Дуплирај упозорење",
    disable_alert: "Искључи упозорење",
    enable_alert: "Укључи упозорење",
    alert_disabled: "ИСКЉ",
    priority_1: "1 — Критично (црвено)",
    priority_2: "2 — Упозорење (наранџасто)",
    priority_3: "3 — Инфо (плаво)",
    priority_4: "4 — Низак приоритет (сиво)",
    no_alerts: "Нема подешених упозорења. Кликните на 'Додај упозорење' да бисте почели.",
    alert_num: "Упозорење",
    collapse: "Затвори",
    expand: "Измени",
    move_up: "Горе",
    move_down: "Доле",
    version: "Верзија",
    op_eq: "= једнако",
    op_ne: "≠ није једнако",
    op_gt: "> веће од",
  },
  "sr-Latn": {
    tab_general: "Opšte",
    tab_alerts: "Upozorenja",
    tab_overlay: "Preklapanje",
    tab_allclear: "Sve je u redu",
    back: "Nazad",
    all_clear_disabled_help:
      "Omogućite 'Sve je u redu' da biste podesili poruku kada nema upozorenja.",
    tab_layout: "Raspored",
    hub_desc_general: "Ciklus, odlaganje i istorija",
    hub_desc_layout: "Tema, visina kartice i vizuelni izgled",
    hub_desc_overlay: "Globalni baner na svim kontrolnim tablama",
    hub_desc_alerts: "Upravljajte uslovima upozorenja",
    hub_desc_allclear: "Poruka kada nema upozorenja",
    hub_star_github: "Ostavite zvezdicu na GitHub-u",
    hub_report_issue: "Prijavite problem",
    hub_welcome: "Dobrodošli! Podesite svoju karticu izborom odeljka ispod.",
    clear_display_mode_label: "Režim prikaza",
    clear_mode_message: "💬 Prilagođena poruka",
    clear_mode_clock: "🕐 Sat",
    clear_mode_weather: "🌤 Vreme",
    clear_mode_weather_clock: "🌤🕐 Vreme + Sat",
    clear_mode_forecast: "📅 Nedeljna prognoza",
    clear_mode_weather_forecast: "🌤📅 Vreme + Prognoza (naizmenično)",
    weather_forecast_interval: "Interval smenjivanja (sekunde)",
    weather_forecast_interval_help:
      "Sekunde između trenutnog vremena i nedeljne prognoze. Podrazumevano: 5",
    clear_weather_entity_label: "Meteo entitet (weather.*)",
    clear_weather_sensors_title: "Prilagođeni senzori (opciono)",
    clear_weather_temperature_entity: "Temperatura (lokalni senzor)",
    clear_weather_humidity_entity: "Vlažnost vazduha (lokalni senzor)",
    clear_weather_temp_high_entity: "Današnja maksimalna temperatura (senzor)",
    clear_weather_temp_low_entity: "Današnja minimalna temperatura (senzor)",
    clear_weather_aqi_entity: "Kvalitet vazduha / PM2.5 (senzor)",
    clear_weather_extra_title: "Dodatne vrednosti (bilo koji entitet)",
    clear_weather_extra_add: "Dodaj vrednost",
    clear_weather_extra_entity: "Entitet",
    clear_weather_extra_icon: "Ikona (opciono)",
    clear_weather_extra_name: "Oznaka (opciono)",
    clear_clock_show_date: "Prikaži datum",
    clear_clock_12h: "12-časovni format (AM/PM)",
    clear_clock_show_seconds: "Prikaži sekunde",
    clear_forecast_show_date: "Prikaži datum u prognozi",
    clear_forecast_show_rain: "Prikaži kišu u prognozi",
    clear_clock_size: "Veličina sata",
    clear_clock_size_help: "1 = normalno, 1.5 = 50% veće, 2 = dvostruko. Samo vreme, ne i datum.",
    clear_clock_date_label: "Položaj datuma",
    clear_clock_style_label: "Stil sata",
    clear_clock_colors_title: "Prilagođene boje (opciono)",
    clear_clock_color: "Boja cifara sata",
    clear_clock_date_color: "Boja datuma",
    clear_clock_background: "Boja pozadine",
    clear_weather_style_label: "Stil meteo bedža",
    clear_disable_animation: "Onemogući meteo animacije",
    clear_disable_animation_help:
      "Zaustavlja sunce, oblake, zvezde i atmosferske efekte u vidžetu Sve je u redu.",
    style_default: "Podrazumevano",
    style_aurora: "🌌 Aurora",
    style_gold: "✨ Zlatni",
    style_matrix: "🟢 Matriks",
    style_frosted: "🧊 Zamrznuti",
    style_solid: "⬛ Puni",
    style_minimal: "◻ Minimalni",
    style_stage: "🎭 Pozornica",
    style_split: "▌▐ Podeljeni",
    style_cinematic: "🎬 Bioskopski",
    style_wallpanel: "📺 Zidni panel",
    date_position_above: "⬆ Iznad sata",
    date_position_below: "⬇ Ispod sata",
    cycle_interval: "Interval ciklusa (sekunde)",
    cycle_interval_help:
      "Sekunde između dva upozorenja kada ih je aktivno više od jednog",
    show_widget_in_cycle: "Prikaži vreme/sat u ciklusu",
    section_all_clear: "Kartica 'sve je u redu'",
    section_layout: "Raspored i izgled",
    section_cycling: "Ciklus i animacija",
    section_snooze: "Odlaganje 💤",
    section_history: "Istorija",
    section_automation: "Automatizacija",
    active_state_entity: "Entitet aktivnog stanja",
    active_state_entity_help:
      "Upisuje on/off u input_boolean kada se ovo upozorenje aktivira ili poništi",
    active_state_entity_warning:
      "⚠️ Radi samo ako je kontrolna tabla stalno otvorena u pregledaču (npr. fiksni tablet). Ako se kartica zatvori, boolean se ne ažurira.",
    show_when_clear: "Prikaži kada nema upozorenja",
    large_buttons: "Velika dugmad uvek vidljiva (💤 i 📋)",
    ha_theme:
      "Prilagodi HA temi (kompatibilno sa Mushroom i svim globalnim temama)",
    swipe_to_snooze: "Prevucite ulevo za utišavanje 💤 (idealno za mobilni)",
    vertical: "Vertikalni raspored (ikona gore, tekst dole, centrirano)",
    text_align_center:
      "Centriran tekst (korisno za veoma široke Panel rasporede)",
    card_height: "Fiksna visina kartice (px)",
    card_height_help:
      "Fiksira visinu kako bi se izbeglo pomeranje rasporeda pri promeni upozorenja. Ostavite prazno za automatsku visinu.",
    card_height_fill: "Ispuni fiksnu visinu",
    card_height_fill_help:
      "Proširuje blok upozorenja na celu visinu, tako da kratka upozorenja imaju istu veličinu kao i duga.",
    font_scale: "Razmera fonta (za HD/4K ekrane)",
    font_scale_help:
      "Proporcionalno uvećava tekst + ikone + unutrašnji razmak. 1 = normalno, 1.5 = 50% veće, 2 = dvostruko. Koristite za zidne panele ili velike televizore. Možda ćete morati da povećate grid_options.rows.",
    card_border: "Prikaži ivicu i naziv kartice",
    card_border_help:
      "Dodaje standardnu ivicu Home Assistant-a oko kartice. Kada nema aktivnih upozorenja, prikazuje čuvar mesta sa nazivom kartice umesto da je potpuno sakrije.",
    card_background: "Prilagođena pozadina / providnost",
    card_background_help:
      "Omogućite za korišćenje HA promenljive teme (--ha-card-background). Unesite prilagođenu CSS vrednost za fiksnu boju, npr. rgba(0,0,0,0.5).",
    show_snooze_bar: "Prikaži traku za ponovno aktiviranje odloženih 💤",
    show_dismiss_bar: "Prikaži traku za vraćanje ignorisanih 🔕",
    show_snooze_button: "Prikaži dugme za odlaganje 💤",
    show_history_button: "Prikaži dugme istorije 📋",
    show_counter: "Prikaži brojač upozorenja (1/3)",
    secondary_value_align: "Položaj sekundarne vrednosti",
    secondary_value_align_below: "Ispod naslova (podrazumevano)",
    secondary_value_align_right: "Desno od naslova",
    snooze_default_duration: "Ponašanje odlaganja 💤",
    snooze_default_duration_help:
      "Meni trajanja: dodir na 💤 otvara meni za izbor dužine utišavanja. Fiksno trajanje: dodir na 💤 odmah utišava bez menija.",
    snooze_option_menu: "Prikaži meni trajanja (kao ranije)",
    snooze_duration: "Trajanje odlaganja za ovo upozorenje 💤",
    snooze_duration_help:
      "Zamenjuje globalno podešavanje. Prazno = koristi globalno.",
    snooze_duration_menu: "Meni trajanja",
    snooze_duration_global: "Koristi globalno podešavanje",
    sound_enabled: "Zvučno obaveštenje pri pojavi upozorenja",
    sound_enabled_help:
      "Reprodukuje automatski generisani ton kada upozorenje postane aktivno. Zvuk zavisi od kategorije (Kritično = dvostruki visoki bip, Pažnja = srednji bip, Info = meki bip, OK = zvonce). Zahteva da pregledač dozvoljava automatsku reprodukciju.",
    sound_url: "Prilagođeni URL zvuka (globalno)",
    sound_url_help:
      "URL .mp3 ili .wav datoteke koja se koristi umesto podrazumevanog zvuka. Ostavite prazno za generisani zvuk.",
    alert_sound: "Omogućen zvuk za ovo upozorenje",
    alert_sound_url: "Prilagođeni URL zvuka za ovo upozorenje",
    alert_sound_url_help:
      "Zamenjuje globalni URL. Ostavite prazno za korišćenje globalnog.",
    tab_tts: "Sinteza govora",
    hub_desc_tts: "Čitajte upozorenja naglas",
    tts_how_works: "Kako funkcioniše",
    tts_how_standard:
      "Standardno (Google Home, Sonos, Piper…): izaberite medija plejer i TTS mehanizam. Mehanizam se automatski otkriva ako nije podešen.",
    tts_how_alexa:
      "Alexa / notify / mobilni: izaberite odgovarajući notify servis. Kartica direktno poziva notify.NAZIV bez potrebe za TTS mehanizmom.",
    tts_how_peralert:
      "Svako upozorenje može omogućiti TTS prekidačem 🗣️ u panelu za podešavanje upozorenja i zameniti zvučnik, mehanizam ili notify servis.",
    tts_master_toggle: "Omogući sintezu govora (TTS)",
    tts_master_toggle_help:
      "Glavni prekidač. Ako je isključen, nijedno upozorenje ne čita poruku naglas, čak i ako je TTS omogućen na pojedinačnom upozorenju.",
    section_tts: "🗣️ Sinteza govora (TTS)",
    tts_entity_global: "Podrazumevani zvučnik (medija plejer)",
    tts_entity_global_help:
      "Medija plejer koji se podrazumevano koristi za sva TTS upozorenja. Može se zameniti za pojedinačno upozorenje.",
    tts_engine_global: "TTS mehanizam (opciono)",
    tts_engine_global_help:
      "TTS entitet koji se koristi (npr. tts.piper, tts.home_assistant_cloud). Ako nije podešen, otkriva se automatski.",
    tts_notify_service: "Alternativni notify servis (Alexa / mobilni)",
    tts_notify_service_help:
      "Naziv notify servisa koji se koristi umesto tts.speak (npr. alexa_media_echo_kuhinja). Kada je podešen, polja za zvučnik i TTS mehanizam se ignorišu.",
    tts_notify_type: "Tip Alexa obaveštenja",
    tts_notify_type_tts: "tts (pojedinačni uređaj)",
    tts_notify_type_announce: "announce (grupa / multiroom)",
    alert_tts: "Glasovna najava TTS",
    alert_tts_help:
      "Kada se upozorenje aktivira, tekst se čita naglas preko podešenog medija plejera ili notify servisa.",
    alert_tts_entity: "TTS zvučnik (zamenjuje globalni)",
    alert_tts_engine: "TTS mehanizam (zamenjuje globalni)",
    alert_tts_notify_service: "Notify servis (zamenjuje globalni)",
    alert_tts_notify_type: "Tip obaveštenja (zamenjuje globalni)",
    alert_tts_message: "Prilagođeni TTS tekst",
    alert_tts_message_help:
      "Alternativni tekst za čitanje. Ako je prazno, koristi poruku upozorenja.",
    section_push_notify: "📱 Push obaveštenja",
    push_notify_master_toggle: "Omogući push obaveštenja na mobilnom",
    push_notify_master_toggle_help:
      "Glavni prekidač. Ako je isključen, nijedno upozorenje ne šalje push obaveštenje, čak i ako je omogućeno na pojedinačnom upozorenju.",
    client_side_warning:
      "⚠️ Radi samo ako je HA kontrolna tabla otvorena u pregledaču (računar, fiksni tablet ili Companion aplikacija u prvom planu). Za kritična upozorenja 24/7 koristite HA automatizaciju na strani servera.",
    alert_push_notify: "Pošalji push obaveštenje na mobilni",
    alert_push_notify_help:
      "Kada se upozorenje aktivira, šalje push obaveštenje preko izabranog notify servisa.",
    alert_push_notify_title: "Naslov obaveštenja (Jinja2)",
    alert_push_notify_title_help:
      "Naslov koji se šalje u push obaveštenju. Ako je prazno, koristi oznaku bedža upozorenja.",
    alert_push_notify_message: "Poruka obaveštenja (Jinja2)",
    alert_push_notify_message_help:
      "Poruka koja se šalje u push obaveštenju. Ako je prazno, koristi poruku upozorenja.",
    alert_push_notify_data: "Payload podaci (YAML)",
    alert_push_notify_data_help:
      "Dodatni payload koji se prosleđuje notify servisu pod ključem data — omogućava radnje, prilagođene zvukove, kritična upozorenja (zaobilazi DND), oznake, grupe. Stringovi podržavaju čuvare mesta {state}/{{ ... }}.",
    alert_push_notify_service: "Notify servis",
    alert_camera_entity: "Kamera u preklapanju",
    alert_camera_entity_help:
      "Kada se upozorenje aktivira, prikazuje ovu kameru u baneru preklapanja. Vidljivo samo u preklapanju, ne i na kartici.",
    alert_camera_live: "📹 Prenos uživo (umesto snimka)",
    alert_camera_live_help:
      "Prikazuje prenos kamere uživo umesto statične slike. Zahteva kameru sa podrškom za striming.",
    alert_camera_in_card: "Prikaži kao pozadinu u upozorenju",
    alert_camera_in_card_help:
      "Kamera se pojavljuje kao zamućena pozadina direktno na slajdu upozorenja, vidljiva pri svakoj rotaciji — ne samo u preklapanju.",
    test_mode: "Test režim",
    test_mode_desc:
      "Prikazuje sva upozorenja kao aktivna, ignorišući uslove. Animacija pomeranja je pauzirana — otvorite upozorenje u uređivaču da biste ga odmah videli na kartici.",
    test_mode_warning: "Ne zaboravite da isključite test režim pre čuvanja!",
    history_max_events: "Istorija — maksimalan broj događaja za čuvanje",
    history_max_events_help:
      "Automatski beleži svako upozorenje koje se aktivira. Dodirnite 📋 na kartici da vidite istoriju sa datumom/vremenom. Podaci se čuvaju u pregledaču.",
    history: "Istorija",
    history_clear: "Isprazni",
    history_empty: "Nema zabeleženih događaja",
    clear_message: "Poruka kada nema aktivnih upozorenja",
    clear_badge_label:
      "Oznaka bedža (npr. 'Sve je u redu', ostavite prazno za podrazumevano)",
    clear_icon_label: "Ikona 'sve je u redu' (emodži ili mdi:)",
    clear_icon_color_label: "Boja ikone 'sve je u redu'",
    clear_icon_size_label: "Veličina ikone 'sve je u redu'",
    clear_theme: "Tema za stanje 'sve je u redu'",
    alerts_list: "Lista podešenih upozorenja",
    add_alert: "Dodaj upozorenje",
    add_from_template: "+ Dodaj iz šablona...",
    alert_entity: "Entitet",
    alert_operator: "Uslov",
    alert_state: "Vrednost",
    alert_state_help: "npr. 'on', '80' (brojčano sa > < >= <=). Podržava šablone: {{ states('input_number.x') }}",
    op_lt: "< manje od",
    op_gte: "≥ veće ili jednako",
    op_lte: "≤ manje ili jednako",
    op_contains: "⊃ sadrži",
    op_not_contains: "⊅ ne sadrži",
    op_older: "⏳ starije od (sek)",
    op_newer: "🆕 novije od (sek)",
    cycle_animation: "Animacija prelaza",
    anim_none: "🚫 Bez animacije — trenutna promena",
    anim_fold: "🃏 Preklop — 3D savijanje",
    anim_slide: "➡️ Klizanje — pomeranje",
    anim_fade: "🌫️ Bleđenje — postepeno pojavljivanje",
    anim_flip: "🔄 Okretanje — prevrtanje",
    anim_zoom: "🔍 Zum — uvećanje",
    anim_glitch: "⚡ Glič — digitalni efekat",
    anim_bounce: "🏀 Odskok — elastično odbijanje",
    anim_swing: "🎪 Njihanje — klatno",
    anim_blur: "💨 Zamućenje — blur efekat",
    anim_split: "✂️ Podela — vertikalno razdvajanje",
    anim_roll: "🎲 Kotrljanje — okretanje",
    anim_curtain: "🎭 Zavesa — pozorišni prelaz",
    mode_entity: "🏷️ Pojedinačni entitet",
    mode_filter: "🔎 Filter više entiteta",
    mode_entity_help: "Prati jedan određeni entitet.",
    mode_filter_help:
      "Generiše zasebno upozorenje za svaki entitet koji odgovara podešenim filterima.",
    filter_section: "Filteri entiteta",
    entity_filter: "Filter entiteta (tekst)",
    entity_filter_help:
      "Pretražuje sve entitete čiji ID ili naziv sadrži ovaj tekst. Podržava džoker znak * (npr. sensor.battery_*_level). Kliknite na brojač da vidite listu i koristite 'Obrni izbor'. Koristite {name}, {entity}, {state}, {device} u poruci.",
    entity_filter_count: "entiteta odgovara",
    entity_filter_excluded: "isključeno",
    entity_filter_zero: "Nijedan entitet ne odgovara",
    entity_filter_exclude_tip:
      "Kliknite na entitet da ga isključite — kliknite ponovo da ga uključite",
    entity_filter_invert: "Obrni izbor",
    entity_filter_exclude_label: "Isključi ove entitete",
    device_class: "Klasa uređaja (opciono)",
    device_class_help:
      "npr. smoke, battery, motion — pravi upozorenje za svaki entitet sa ovom device_class. Alternativa tekstualnom filteru.",
    label_filter: "Filter HA oznake (opciono)",
    label_filter_help:
      "Prikazuje upozorenje samo za entitete koji imaju ovu HA oznaku. Može se kombinovati sa tekstualnim filterom, device_class i prostorijom (logika AND).",
    label_filter_exclude: "Isključi HA oznake (opciono)",
    label_filter_exclude_help: "Preskače entitete koji imaju neku od ovih oznaka, čak i ako odgovaraju ostalim filterima.",
    compact: "Kompaktan raspored",
    compact_help: "Oznaka gore pored ikone, a poruka u svom punom redu — zgodno u uskim kolonama.",
    snooze_menu_dismiss: "Dodaj „Odbaci“ u meni 💤",
    snooze_menu_dismiss_help: "Prikazuje stavku Odbaci na dnu menija odlaganja: sakriva upozorenje dok se entitet ne promeni.",
    area_filter: "Filter HA prostorije (opciono)",
    area_filter_help:
      "Prikazuje upozorenje samo za entitete u izabranoj prostoriji. Prvo proverava prostoriju entiteta, zatim prostoriju uređaja.",
    alert_attribute: "Atribut (opciono)",
    alert_attribute_help:
      "npr. battery_level — ostavite prazno za korišćenje stanja entiteta. Podržava ugnežđene putanje: npr. activity.0.forecast",
    secondary_entity: "Entitet sekundarne vrednosti (opciono)",
    secondary_entity_help:
      "Prikazuje trenutnu vrednost ovog entiteta kao dodatni red ispod poruke. Npr. senzor sa listom otvorenih zona.",
    secondary_text: "Statički sekundarni tekst (opciono)",
    secondary_text_help:
      "Fiksni tekst prikazan ispod poruke. Podržava {state}, {name}, {entity}. Ne zahteva entitet senzora.",
    show_filter_name: "Prikaži naziv entiteta (iz entity_filter)",
    show_filter_state: "Prikaži stanje",
    battery_trim_name: "Ukloni nastavak «Battery» iz naziva",
    secondary_attribute: "Atribut sekundarne vrednosti",
    show_secondary_name: "Prikaži naziv entiteta pored vrednosti",
    conditions_section: "Dodatni uslovi",
    conditions_logic: "Logika",
    logic_and: "AND — svi ispunjeni",
    logic_or: "OR — bar jedan ispunjen",
    add_condition: "Dodaj uslov",
    condition_entity: "Entitet uslova",
    condition_attribute: "Atribut uslova",
    tap_action_section: "Dodir — radnja na kratak dodir",
    double_tap_action_section: "Dvostruki dodir — radnja na dupli dodir",
    hold_action_section: "Zadržavanje — dugi pritisak (500ms)",
    clear_tap_action_section:
      "Dodir na karticu 'sve je u redu' — radnja na dodir",
    clear_double_tap_action_section:
      "Dvostruki dodir na karticu 'sve je u redu'",
    clear_hold_action_section:
      "Zadržavanje na kartici 'sve je u redu' — dugi pritisak (500ms)",
    snooze_action_section:
      "Radnja odlaganja 💤 — izvršava se dodirom na dugme za odlaganje",
    card_override_section: "Prilagođena kartica 🃏",
    card_override_help:
      "Zamenjuje temu bilo kojom izvornom HA karticom (tile, entity, button…). Koristite 'this.entity_id' kao čuvar mesta za entitet upozorenja. Ostavite prazno za podrazumevanu temu.",
    persistent: "Trajni alarm 🔒",
    persistent_help:
      "Ostaje vidljiv čak i kada se senzor vrati u normalu. Pritisnite ✕ da ga uklonite.",
    group_section: "Grupiši upozorenja 🗂️",
    group: "Omogući grupisanje",
    group_min: "Minimum za grupisanje",
    group_min_help:
      "Minimalan broj aktivnih entiteta pre prikazivanja grupnog pregleda (podrazumevano: 3).",
    group_message: "Grupna poruka",
    group_message_help:
      "Koristite {count} za broj aktivnih upozorenja i {names} za listu naziva. Npr. '{count} aktivnih senzora'. Podržava i {{ states('sensor.x') }}.",
    group_secondary_text: "Sekundarni tekst grupe",
    group_secondary_text_help:
      "Sekundarni red ispod grupne poruke. Koristite {count} i {names}. Ako nije podešeno, prikazuje spisak naziva.",
    group_expanded_message: "Pojedinačna poruka (prošireno)",
    group_expanded_message_help:
      "Poruka za svaki entitet kada je grupa proširena. Koristite {state}, {name}, {entity}, {device}, {area}. Podržava i {{ states('sensor.x') }}.",
    group_tap_action_section: "Dodir na grupu — radnja na kratak dodir",
    group_hold_action_section: "Zadržavanje na grupi — radnja na dugi pritisak",
    timer_theme_category: "Tajmer",
    message_placeholder_hint:
      "Čuvari mesta: {name} naziv entiteta, {state} stanje, {entity} ID entiteta, {device} naziv uređaja, {area} prostorija",
    timer_placeholder_hint:
      "Koristite {timer} u poruci za prikaz odbrojavanja (npr. 'Onemogućeno na {timer}')",
    action_type: "Vrsta radnje",
    action_none: "Nijedna",
    action_call_service: "Pozovi servis",
    action_navigate: "Idi na stranicu",
    action_more_info: "Otvori informacije o entitetu",
    action_url: "Otvori veb adresu",
    action_service: "HA servis",
    action_target: "Ciljni entitet",
    action_service_data: "Dodatni podaci (opcioni JSON)",
    action_navigate_path: "Putanja (npr. /lovelace/home)",
    action_url_path: "Veb adresa za otvaranje",
    action_assist: "Glasovni asistent",
    action_dismiss: "Trajno zatvori",
    action_undismiss: "Vrati ignorisane",
    action_dismiss_group: "Odbaci celu grupu",
    action_pipeline_id: "Glasovni kanal (prazno = podrazumevani)",
    action_pipeline_id_help:
      "ID glasovnog kanala koji se koristi. Ostavite prazno za podrazumevani.",
    action_start_listening: "Pokreni slušanje",
    action_confirmation: "Traži potvrdu pre izvršavanja",
    action_confirmation_help:
      'Prikazuje prozor "Da li ste sigurni?" pre izvršavanja radnje. Korisno za osetljive radnje kao što su isključivanje alarma ili otključavanje vrata.',
    action_confirmation_text: "Poruka u prozoru za potvrdu (opciono)",
    action_confirmation_placeholder:
      "Da li ste sigurni da želite da izvršite ovu radnju?",
    delete_item: "Obriši",
    section_overlay: "Preklapajuće obaveštenje 🔔",
    overlay_mode: "Prikaži preklapajući baner kada se pojavi upozorenje",
    overlay_mode_help:
      "Prikazuje fiksni baner na vrhu ekrana kada se aktivira novo upozorenje — vidljivo sa bilo kog prikaza kontrolne table.",
    overlay_position: "Položaj",
    overlay_pos_top: "Na vrhu",
    overlay_pos_bottom: "Na dnu",
    overlay_pos_center: "Na sredini",
    overlay_duration: "Trajanje (sekunde, 0 = samo ručno zatvaranje)",
    overlay_duration_help:
      "Broj sekundi pre nego što baner automatski nestane. 0 = ostaje do ručnog zatvaranja.",
    overlay_scale: "Veličina banera",
    overlay_scale_help:
      "Uvećava tekst i ikonu radi bolje vidljivosti iz daljine.",
    overlay_how_works:
      "Baner se pojavljuje samo kada kartica nije vidljiva na ekranu — na drugom prikazu ili van prozora. Nema suvišnog banera kada je upozorenje već vidljivo.",
    overlay_min_priority: "Minimalni prioritet za preklapanje",
    overlay_min_priority_help:
      "Prikazuje preklapajući baner samo za upozorenja sa prioritetom ≤ od ove vrednosti (1=Kritično, 2=Pažnja, 3=Info, 4=Nizak). Ostavite prazno za prikaz svih upozorenja.",
    overlay_dismissible: "Dozvoli ručno zatvaranje",
    overlay_dismissible_help:
      "Ako je isključeno, baner se nikada ne zatvara sam niti pomoću dugmeta — ostaje sve dok je uslov aktivan. Korisno na javnim kontrolnim tablama ili za povremene korisnike.",
    overlay_rotation: "Smenjuj više upozorenja",
    overlay_rotation_help:
      "Kada je aktivno više upozorenja istovremeno, baner ih naizmenično prikazuje uz brojač 1/N — baš kao i kartica.",
    overlay_rotation_interval: "Interval smenjivanja (sekunde)",
    overlay_rotation_interval_help:
      "Broj sekundi prikaza svakog upozorenja pre prelaska na sledeće.",
    overlay_layout: "Raspored",
    overlay_layout_banner: "Baner (klasičan)",
    overlay_layout_toast: "Toast (kompaktno obaveštenje)",
    overlay_layout_help: "Toast je kompaktno tamno obaveštenje sa obojenim okvirom, kao na telefonu ili računaru. Najbolje izgleda u uglu.",
    overlay_pos_top_left: "Gore levo",
    overlay_pos_top_right: "Gore desno",
    overlay_pos_bottom_left: "Dole levo",
    overlay_pos_bottom_right: "Dole desno",
    overlay_appearance: "Izgled",
    overlay_width: "Širina",
    overlay_height: "Minimalna visina",
    overlay_margin: "Rastojanje od ivice ekrana",
    overlay_padding: "Unutrašnji razmak",
    overlay_border_radius: "Zaobljenje uglova",
    overlay_size_help: "Neobavezno. Broj se čita kao pikseli (410), ili koristite CSS veličinu kao što je 26rem ili 90%. Ostavite prazno za podrazumevanu vrednost.",
    overlay_opacity: "Neprozirnost pozadine (%)",
    overlay_opacity_help: "100 = potpuno neprozirno. Niže vrednosti propuštaju prikaz kontrolne table.",
    overlay_ha_theme: "Koristi boje Home Assistant teme",
    overlay_ha_theme_help: "Baner preuzima boju pozadine kartica i boju teksta vaše teme umesto obojene pozadine.",
    overlay_stack: "Složi više obaveštenja",
    overlay_stack_help: "Prikazuje po jedno obaveštenje za svako aktivno upozorenje, jedno ispod drugog, umesto jednog po jednog. Nije dostupno zajedno sa smenjivanjem.",
    overlay_stack_max: "Najveći broj obaveštenja na ekranu",
    overlay_tap_action: "Dodir pokreće radnju na dodir upozorenja",
    overlay_tap_action_help: "Dodir na baner pokreće radnju na dodir upozorenja (navigacija, URL, informacije o entitetu ili poziv servisa) i zatvara ga.",
    overlay_alert_section: "Sadržaj preklapajućeg banera",
    overlay_source_name: "Naziv izvora",
    overlay_source_name_help: "Prikazuje se umesto bedža, npr. naziv aplikacije ili integracije. Šabloni su podržani.",
    overlay_source_icon: "Ikona izvora",
    overlay_source_icon_help: "Ikona mdi: ili emodži prikazan pored naziva izvora.",
    overlay_source_logo: "Logo izvora (URL slike)",
    overlay_source_logo_help: "Mala slika prikazana pored naziva izvora, npr. /local/logo.png. Koristi se umesto ikone izvora.",
    overlay_thumbnail: "Sličica (URL slike ili šablon)",
    overlay_thumbnail_help: "Slika prikazana levo u baneru umesto ikone: poster, omot, snimak. Prihvata URL, putanju /local/ ili šablon koji ih vraća.",
    overlay_thumbnail_width: "Širina sličice",
    overlay_thumbnail_height: "Visina sličice",
    alert_overlay: "Prikaži u preklapanju",
    alert_overlay_help:
      "Isključite da biste izuzeli ovo upozorenje iz preklapajućeg banera. Ostaje vidljivo na uobičajenoj kartici.",
    disable_animation: "Onemogući animacije 🎬",
    disable_animation_help:
      "Onemogućava sve ambijentalne animacije (pulsiranje, treptanje, njihanje ikona, meteo efekte) na svim upozorenjima. Prelazi ciklusa i pomeranje trake nisu obuhvaćeni.",
    disable_animation_alert_help:
      "Onemogućava ambijentalne animacije za ovo pojedinačno upozorenje (pulsiranje, treptanje, njihanje ikona). Zamenjuje globalno podešavanje.",
    visible_to_section: "👤 Vidljivost za korisnike",
    visible_to_label: "Vidljivo za",
    visible_to_all: "Sve (podrazumevano)",
    visible_to_admin: "Samo administratore",
    visible_to_non_admin: "Samo obične korisnike",
    visible_to_custom: "Određene korisnike...",
    visible_to_help:
      "Filtrira ovo upozorenje prema tipu HA korisnika. Kod 'Određeni korisnici' unesite jedno ime ili listu odvojenu zarezima.",
    visible_to_users_label: "Korisnička imena (odvojena zarezima)",
    visible_to_loading: "Učitavanje korisnika...",
    time_range_section: "🕐 Vreme aktivacije",
    time_range_from: "Od (ČČ:MM)",
    time_range_to: "Do (ČČ:MM)",
    time_range_help:
      "Prikazuje upozorenje samo u navedenom vremenskom intervalu. Podržava prelazak preko ponoći (npr. 22:00–06:00). Ostavite prazno bez ograničenja.",
    music_player_controls: "Kontrole muzičkog plejera",
    music_player_controls_help:
      "Prikazuje puštanje/pauzu, prethodnu, sledeću numeru i utišavanje uz omot albuma u pozadini. Radi samo kada je entitet media_player.",
    music_player_color: "Boja naglaska",
    music_show_art: "Prikaži omot albuma",
    music_show_title: "Prikaži naziv numere",
    music_show_artist: "Prikaži izvođača",
    music_show_controls: "Prikaži kontrole reprodukcije",
    music_show_power: "Dugme za isključivanje",
    music_show_player_picker: "Birač plejera",
    music_compact_layout: "Kompaktan raspored (metapodaci gore desno)",
    music_compact_show_badge: "Bedž TRENUTNO SE PUŠTA (kompaktan raspored)",
    severity_border: "Prikaži ivicu ozbiljnosti",
    severity_border_help: "Crta obojenu ivicu od 1px oko svakog upozorenja prema njegovoj ozbiljnosti (kritično/upozorenje/info/OK). Isključite da biste zadržali boje bedža i ikone bez ivice. Širina se podešava preko --atc-severity-border-width.",
    current_state: "Trenutno stanje",
    alert_message: "Poruka za prikaz",
    alert_name: "Naziv / oznaka",
    alert_name_placeholder: "npr. Senzori pokreta, sprat 1",
    alert_name_help: "Opcioni naziv koji se prikazuje ispred poruke (npr. 'Senzori pokreta: hodnik aktivan'). Koristan uz entity_filter za razlikovanje grupa upozorenja.",
    alert_message_help: "Koristite {state} za trenutnu vrednost, {name} za naziv, {entity} za ID entiteta, {device} za naziv uređaja. Podržava i pune HA šablone: {{ states('sensor.x') }}, {{ state_attr('climate.y','current_temperature') }}, {% if ... %}...{% endif %}",
    alert_priority: "Prioritet",
    alert_theme: "Tema",
    alert_icon: "Ikona",
    alert_icon_help: "Ostavite prazno da biste koristili emodži teme. Unesite sopstveni emodži. Uključite 'Koristi Home Assistant ikonu' da bi se automatski prikazala MDI ikona entiteta iz HA (ili je izaberite biračem).",
    auto_icon_preview: "Automatska ikona iz entiteta",
    use_ha_icon: "Koristi Home Assistant ikonu (mdi:)",
    use_entity_picture: "Koristi sliku entiteta kao ikonu",
    icon_image: "Sopstvena slika (putanja ili URL)",
    icon_image_help: "Putanja /local/ ili pun URL. Npr.: /local/icons/home.png",
    icon_color: "Boja ikone",
    icon_color_help: "CSS boja: npr. #ff0000, red, var(--error-color). Ostavite prazno za podrazumevanu boju teme.",
    accent_color: "Sopstvena boja akcenta",
    accent_color_help: "Zamenjuje boju ivice kartice i bedža. CSS: npr. #ff0000, red. Ostavite prazno da biste koristili boju teme.",
    icon_size: "Veličina ikone",
    icon_size_help: "CSS vrednost: npr. 1.2em, 24px. Ostavite prazno za podrazumevanu vrednost teme (1.6em).",
    on_change: "Aktiviraj pri BILO KOJOJ promeni stanja",
    on_change_help: "Upozorenje se aktivira svaki put kada se stanje entiteta promeni (bilo koja vrednost). Dodatni I/ILI uslovi se i dalje proveravaju. Najbolje za događaje: brojače, vremenske oznake, senzore bez fiksnih stanja.",
    trigger_delay: "⏳ Kašnjenje aktiviranja (sekunde)",
    trigger_delay_help: "Upozorenje se pojavljuje samo ako uslov ostane ispunjen najmanje N sekundi (kao trajanje 'for:' u HA automatizacijama). Ostavite prazno za trenutno aktiviranje.",
    auto_dismiss_section: "Automatsko skrivanje",
    auto_dismiss_after: "Automatski sakrij nakon (sekunde)",
    auto_dismiss_after_help: "Upozorenje se automatski skriva nakon N sekundi. Ostavite prazno da bi uvek bilo vidljivo.",
    show_badge: "Prikaži bedž",
    badge_label: "Sopstveni tekst bedža",
    badge_label_help: "Ostavite prazno za podrazumevani tekst teme",
    delete: "Obriši",
    duplicate_alert: "Dupliraj upozorenje",
    disable_alert: "Isključi upozorenje",
    enable_alert: "Uključi upozorenje",
    alert_disabled: "ISKLJ",
    priority_1: "1 — Kritično (crveno)",
    priority_2: "2 — Upozorenje (narandžasto)",
    priority_3: "3 — Info (plavo)",
    priority_4: "4 — Nizak prioritet (sivo)",
    no_alerts: "Nema podešenih upozorenja. Kliknite na 'Dodaj upozorenje' da biste počeli.",
    alert_num: "Upozorenje",
    collapse: "Zatvori",
    expand: "Izmeni",
    move_up: "Gore",
    move_down: "Dole",
    version: "Verzija",
    op_eq: "= jednako",
    op_ne: "≠ nije jednako",
    op_gt: "> veće od",
  },
};

// ---------------------------------------------------------------------------
// Theme description translations  (parenthetical label per language)
// vi falls back to en for technical terms
// ---------------------------------------------------------------------------
const THEME_DESC_I18N = {
  emergency:    { it: "Pulsante rosso",        en: "Red button",           fr: "Bouton rouge",          de: "Roter Knopf",           nl: "Rode knop",            vi: "Nút đỏ",               ru: "Красная кнопка",        da: "Rød knap",              cs: "Červené tlačítko",      pt: "Botão vermelho",        es: "Botón rojo",            tr: "Kırmızı düğme"         , sr: "Црвено дугме", "sr-Latn": "Crveno dugme" },
  fire:         { it: "Fiamma",                en: "Flame",                fr: "Flamme",                de: "Flamme",                nl: "Vlam",                 vi: "Ngọn lửa",             ru: "Пламя",                 da: "Flamme",                cs: "Plamen",                pt: "Chama",                 es: "Llama",                 tr: "Alev"                  , sr: "Пламен", "sr-Latn": "Plamen" },
  alarm:        { it: "Strobo",                en: "Strobe",               fr: "Stroboscope",           de: "Stroboskop",            nl: "Stroboscoop",          vi: "Đèn nhấp nháy",        ru: "Стробоскоп",            da: "Stroboskop",            cs: "Stroboskop",            pt: "Estroboscópio",         es: "Estroboscopio",         tr: "Stroboskop"            , sr: "Стробоскоп", "sr-Latn": "Stroboskop" },
  lightning:    { it: "Fulmine",               en: "Lightning bolt",       fr: "Éclair",                de: "Blitz",                 nl: "Bliksem",              vi: "Sét đánh",             ru: "Молния",                da: "Lynnedslag",            cs: "Blesk",                 pt: "Raio",                  es: "Rayo",                  tr: "Yıldırım"              , sr: "Муња", "sr-Latn": "Munja" },
  nuclear:      { it: "Radiazione",            en: "Radiation",            fr: "Radiation",             de: "Strahlung",             nl: "Straling",             vi: "Bức xạ",               ru: "Радиация",              da: "Stråling",              cs: "Záření",                pt: "Radiação",              es: "Radiación",             tr: "Radyasyon"             , sr: "Радијација", "sr-Latn": "Radijacija" },
  flood:        { it: "Onde animate",          en: "Animated waves",       fr: "Vagues animées",        de: "Wellen animiert",       nl: "Geanimeerde golven",   vi: "Sóng động",            ru: "Анимированные волны",   da: "Animerede bølger",      cs: "Animované vlny",        pt: "Ondas animadas",        es: "Olas animadas",         tr: "Animasyonlu dalgalar"  , sr: "Анимирани таласи", "sr-Latn": "Animirani talasi" },
  motion:       { it: "Night-vision scan",     en: "Night-vision scan",    fr: "Scan vision nocturne",  de: "Nachtsicht-Scan",       nl: "Nachtzicht scan",      vi: "Quét tầm nhìn đêm",    ru: "Ночное видение",        da: "Nattesyn-scan",         cs: "Noční vidění",          pt: "Visão noturna",         es: "Visión nocturna",       tr: "Gece görüş taraması"  , sr: "Ноћно скенирање", "sr-Latn": "Noćno skeniranje" },
  intruder:     { it: "Sirena rossa",          en: "Red siren",            fr: "Sirène rouge",          de: "Rote Sirene",           nl: "Rode sirene",          vi: "Còi hú đỏ",            ru: "Красная сирена",        da: "Rød sirene",            cs: "Červená siréna",        pt: "Sirene vermelha",       es: "Sirena roja",           tr: "Kırmızı siren"         , sr: "Црвена сирена", "sr-Latn": "Crvena sirena" },
  toxic:        { it: "Bolle verdi",           en: "Green bubbles",        fr: "Bulles vertes",         de: "Grüne Blasen",          nl: "Groene bellen",        vi: "Bong bóng xanh",       ru: "Зелёные пузыри",        da: "Grønne bobler",         cs: "Zelené bubliny",        pt: "Bolhas verdes",         es: "Burbujas verdes",       tr: "Yeşil kabarcıklar"     , sr: "Зелени мехурићи", "sr-Latn": "Zeleni mehurići" },
  warning:      { it: "Bordo ambra",           en: "Amber border",         fr: "Bordure ambrée",        de: "Bernsteinrahmen",       nl: "Amber rand",           vi: "Viền hổ phách",        ru: "Янтарная рамка",        da: "Ravgul kant",           cs: "Jantarový rámeček",     pt: "Borda âmbar",           es: "Borde ámbar",           tr: "Kehribar kenarlık"     , sr: "Ћилибарна ивица", "sr-Latn": "Ćilibarna ivica" },
  caution:      { it: "Nastro giallo",         en: "Yellow tape",          fr: "Ruban jaune",           de: "Gelbes Band",           nl: "Geel lint",            vi: "Băng vàng",            ru: "Жёлтая лента",          da: "Gult bånd",             cs: "Žlutá páska",           pt: "Fita amarela",          es: "Cinta amarilla",        tr: "Sarı bant"             , sr: "Жута трака", "sr-Latn": "Žuta traka" },
  radar:        { it: "Sonar sweep",           en: "Sonar sweep",          fr: "Balayage sonar",        de: "Sonar-Scan",            nl: "Sonar sweep",          vi: "Quét sonar",           ru: "Сонар-развёртка",       da: "Sonar-sweep",           cs: "Sonar sweep",           pt: "Varredura sonar",       es: "Barrido sonar",         tr: "Sonar taraması"        , sr: "Сонарно скенирање", "sr-Latn": "Sonarno skeniranje" },
  temperature:  { it: "Termometro",            en: "Thermometer",          fr: "Thermomètre",           de: "Thermometer",           nl: "Thermometer",          vi: "Nhiệt kế",             ru: "Термометр",             da: "Termometer",            cs: "Teploměr",              pt: "Termômetro",            es: "Termómetro",            tr: "Termometre"            , sr: "Термометар", "sr-Latn": "Termometar" },
  battery:      { it: "Scarica",               en: "Draining",             fr: "En décharge",           de: "Entladen",              nl: "Ontladen",             vi: "Đang cạn",             ru: "Разряжается",           da: "Aflader",               cs: "Vybíjení",              pt: "Descarregando",         es: "Descargando",           tr: "Tükeniyor"             , sr: "Пражњење", "sr-Latn": "Pražnjenje" },
  battery3d:    { it: "Batteria 3D con progress bar", en: "3D battery with progress bar", fr: "Batterie 3D avec barre",  de: "3D-Akku mit Fortschrittsbalken", nl: "3D-batterij met voortgang", vi: "Pin 3D với thanh tiến trình", ru: "3D-батарея с прогрессом", da: "3D-batteri med bjælke", cs: "3D baterie s ukazatelem", pt: "Bateria 3D com progresso", es: "Batería 3D con progreso", tr: "İlerleme çubuklu 3D pil" , sr: "3Д батерија са траком напретка", "sr-Latn": "3D baterija sa trakom napretka" },
  door:         { it: "Porta aperta",          en: "Open door",            fr: "Porte ouverte",         de: "Offene Tür",            nl: "Open deur",            vi: "Cửa mở",               ru: "Открытая дверь",        da: "Åben dør",              cs: "Otevřené dveře",        pt: "Porta aberta",          es: "Puerta abierta",        tr: "Açık kapı"             , sr: "Отворена врата", "sr-Latn": "Otvorena vrata" },
  window:       { it: "Finestra aperta",       en: "Open window",          fr: "Fenêtre ouverte",       de: "Offenes Fenster",       nl: "Open raam",            vi: "Cửa sổ mở",            ru: "Открытое окно",         da: "Åbent vindue",          cs: "Otevřené okno",         pt: "Janela aberta",         es: "Ventana abierta",       tr: "Açık pencere"          , sr: "Отворен прозор", "sr-Latn": "Otvoren prozor" },
  smoke:        { it: "Fumo grigio",           en: "Grey smoke",           fr: "Fumée grise",           de: "Grauer Rauch",          nl: "Grijze rook",          vi: "Khói xám",             ru: "Серый дым",             da: "Grå røg",               cs: "Šedý kouř",             pt: "Fumaça cinza",          es: "Humo gris",             tr: "Gri duman"             , sr: "Сиви дим", "sr-Latn": "Sivi dim" },
  wind:         { it: "Raffiche",              en: "Gusts",                fr: "Rafales",               de: "Böen",                  nl: "Windvlagen",           vi: "Gió giật",             ru: "Порывы ветра",          da: "Vindstød",              cs: "Poryvy",                pt: "Rajadas",               es: "Ráfagas",               tr: "Rüzgar esintileri"     , sr: "Удари ветра", "sr-Latn": "Udari vetra" },
  leak:         { it: "Gocce",                 en: "Drops",                fr: "Gouttes",               de: "Tropfen",               nl: "Druppels",             vi: "Giọt nước",            ru: "Капли",                 da: "Dråber",                cs: "Kapky",                 pt: "Gotas",                 es: "Gotas",                 tr: "Damlalar"              , sr: "Капљице", "sr-Latn": "Kapljice" },
  info:         { it: "Bordo blu",             en: "Blue border",          fr: "Bordure bleue",         de: "Blauer Rand",           nl: "Blauwe rand",          vi: "Viền xanh",            ru: "Синяя рамка",           da: "Blå kant",              cs: "Modrý rámeček",         pt: "Borda azul",            es: "Borde azul",            tr: "Mavi kenarlık"         , sr: "Плава ивица", "sr-Latn": "Plava ivica" },
  notification: { it: "Bubble",                en: "Bubble",               fr: "Bulle",                 de: "Blase",                 nl: "Ballon",               vi: "Bong bóng",            ru: "Пузырь",                da: "Boble",                 cs: "Bublina",               pt: "Bolha",                 es: "Burbuja",               tr: "Balon"                 , sr: "Мехурић", "sr-Latn": "Mehurić" },
  aurora:       { it: "Animato",               en: "Animated",             fr: "Animé",                 de: "Animiert",              nl: "Geanimeerd",           vi: "Hoạt động",            ru: "Анимированный",         da: "Animeret",              cs: "Animovaný",             pt: "Animado",               es: "Animado",               tr: "Animasyonlu"           , sr: "Анимирано", "sr-Latn": "Animirano" },
  hologram:     { it: "Olografico",            en: "Holographic",          fr: "Holographique",         de: "Holografisch",          nl: "Holografisch",         vi: "Hologram",             ru: "Голографический",       da: "Holografisk",           cs: "Holografický",          pt: "Holográfico",           es: "Holográfico",           tr: "Holografik"            , sr: "Холографски", "sr-Latn": "Holografski" },
  presence:     { it: "Ping radar",            en: "Radar ping",           fr: "Ping radar",            de: "Radar-Ping",            nl: "Radar ping",           vi: "Radar ping",           ru: "Радар-пинг",            da: "Radar-ping",            cs: "Radar ping",            pt: "Ping radar",            es: "Ping radar",            tr: "Radar ping"            , sr: "Радарски сигнал", "sr-Latn": "Radarski signal" },
  update:       { it: "Anello rotante",        en: "Rotating ring",        fr: "Anneau rotatif",        de: "Rotierender Ring",      nl: "Roterende ring",       vi: "Vòng quay",            ru: "Вращающееся кольцо",    da: "Roterende ring",        cs: "Rotující kruh",         pt: "Anel rotativo",         es: "Anillo rotatorio",      tr: "Dönen halka"           , sr: "Ротирајући прстен", "sr-Latn": "Rotirajući prsten" },
  cloud:        { it: "Nuvola",                en: "Cloud puff",           fr: "Nuage",                 de: "Wolke",                 nl: "Wolk",                 vi: "Đám mây",              ru: "Облако",                da: "Sky",                   cs: "Mrak",                  pt: "Nuvem",                 es: "Nube",                  tr: "Bulut"                 , sr: "Облак", "sr-Latn": "Oblak" },
  satellite:    { it: "Segnale",               en: "Signal",               fr: "Signal",                de: "Signal",                nl: "Signaal",              vi: "Tín hiệu",             ru: "Сигнал",                da: "Signal",                cs: "Signál",                pt: "Sinal",                 es: "Señal",                 tr: "Sinyal"                , sr: "Сигнал", "sr-Latn": "Signal" },
  tips:         { it: "Consiglio",             en: "Tip",                  fr: "Conseil",               de: "Tipp",                  nl: "Tip",                  vi: "Mẹo",                  ru: "Подсказка",             da: "Tip",                   cs: "Tip",                   pt: "Dica",                  es: "Consejo",               tr: "İpucu"                 , sr: "Савет", "sr-Latn": "Savet" },
  light:        { it: "Bagliore caldo",        en: "Warm glow",            fr: "Lueur chaude",          de: "Warmes Leuchten",       nl: "Warm gloed",           vi: "Ánh sáng ấm",          ru: "Тёплое свечение",       da: "Varmt skær",            cs: "Teplá záře",            pt: "Brilho quente",         es: "Brillo cálido",         tr: "Sıcak ışıltı"          , sr: "Топли сјај", "sr-Latn": "Topli sjaj" },
  music:        { it: "Note fluttuanti",       en: "Floating notes",       fr: "Notes flottantes",      de: "Schwebende Noten",      nl: "Zwevende noten",       vi: "Nốt nhạc bay",         ru: "Плавающие ноты",        da: "Flydende noder",        cs: "Plovoucí noty",         pt: "Notas flutuantes",      es: "Notas flotantes",       tr: "Yüzen notalar"         , sr: "Лебдеће ноте", "sr-Latn": "Lebdeće note" },
  success:      { it: "Verde",                 en: "Green",                fr: "Vert",                  de: "Grün",                  nl: "Groen",                vi: "Xanh lá",              ru: "Зелёный",               da: "Grøn",                  cs: "Zelený",                pt: "Verde",                 es: "Verde",                 tr: "Yeşil"                 , sr: "Зелено", "sr-Latn": "Zeleno" },
  check:        { it: "Anello pulsante",       en: "Pulsing ring",         fr: "Anneau pulsant",        de: "Pulsierender Ring",     nl: "Pulserende ring",      vi: "Vòng nhịp",            ru: "Пульсирующее кольцо",   da: "Pulserende ring",       cs: "Pulzující kruh",        pt: "Anel pulsante",         es: "Anillo pulsante",       tr: "Nabız halkası"         , sr: "Пулсирајући прстен", "sr-Latn": "Pulsirajući prsten" },
  confetti:     { it: "Coriandoli",            en: "Confetti",             fr: "Confettis",             de: "Konfetti",              nl: "Confetti",             vi: "Giấy vụn",             ru: "Конфетти",              da: "Konfetti",              cs: "Konfety",               pt: "Confete",               es: "Confeti",               tr: "Konfeti"               , sr: "Конфете", "sr-Latn": "Konfete" },
  heartbeat:    { it: "ECG pulsante",          en: "Pulsing ECG",          fr: "ECG pulsant",           de: "Pulsierendes EKG",      nl: "Pulserend ECG",        vi: "ECG nhịp",             ru: "Пульсирующая ЭКГ",      da: "Pulserende EKG",        cs: "Pulzující EKG",         pt: "ECG pulsante",          es: "ECG pulsante",          tr: "Nabız EKG"             , sr: "Пулсирајући ЕКГ", "sr-Latn": "Pulsirajući EKG" },
  shield:       { it: "Scudo + scan",          en: "Shield scan",          fr: "Bouclier + scan",       de: "Schild-Scan",           nl: "Schild scan",          vi: "Quét khiên",           ru: "Сканирование щита",     da: "Skjoldscanning",        cs: "Skenovací štít",        pt: "Varredura de escudo",   es: "Escáner de escudo",     tr: "Kalkan taraması"       , sr: "Скенирање штита", "sr-Latn": "Skeniranje štita" },
  power:        { it: "Fulmine verde",         en: "Green bolt",           fr: "Éclair vert",           de: "Grüner Blitz",          nl: "Groene bliksem",       vi: "Tia sét xanh",         ru: "Зелёная молния",        da: "Grønt lyn",             cs: "Zelený blesk",          pt: "Raio verde",            es: "Rayo verde",            tr: "Yeşil yıldırım"        , sr: "Зелена муња", "sr-Latn": "Zelena munja" },
  sunrise:      { it: "Alba",                  en: "Sunrise glow",         fr: "Lueur de l'aube",       de: "Sonnenaufgang",         nl: "Ochtendgloren",        vi: "Ánh bình minh",        ru: "Рассвет",               da: "Solopgangsskær",        cs: "Záře úsvitu",           pt: "Brilho do amanhecer",   es: "Brillo del amanecer",   tr: "Gün doğumu ışıltısı"  , sr: "Сјај зоре", "sr-Latn": "Sjaj zore" },
  plant:        { it: "Crescita",              en: "Growing",              fr: "Croissance",            de: "Wachstum",              nl: "Groeiend",             vi: "Đang mọc",             ru: "Рост",                  da: "Vækst",                 cs: "Rostoucí",              pt: "Crescendo",             es: "Creciendo",             tr: "Büyüyor"               , sr: "Раст", "sr-Latn": "Rast" },
  lock:         { it: "Sicuro",                en: "Secure",               fr: "Sécurisé",              de: "Gesichert",             nl: "Beveiligd",            vi: "Bảo mật",              ru: "Защита",                da: "Sikker",                cs: "Zabezpečený",           pt: "Seguro",                es: "Seguro",                tr: "Güvende"               , sr: "Сигурно", "sr-Latn": "Sigurno" },
  ticker:       { it: "Scorrevole",            en: "Scrolling",            fr: "Défilant",              de: "Laufschrift",           nl: "Scrollend",            vi: "Cuộn chữ",             ru: "Прокрутка",             da: "Rulletekst",            cs: "Rolující text",         pt: "Rolagem",               es: "Desplazamiento",        tr: "Kayan yazı"            , sr: "Покретни текст", "sr-Latn": "Pokretni tekst" },
  neon:         { it: "Cyberpunk",             en: "Cyberpunk",            fr: "Cyberpunk",             de: "Cyberpunk",             nl: "Cyberpunk",            vi: "Cyberpunk",            ru: "Cyberpunk",             da: "Cyberpunk",             cs: "Cyberpunk",             pt: "Cyberpunk",             es: "Cyberpunk",             tr: "Cyberpunk"             , sr: "Сајберпанк", "sr-Latn": "Sajberpank" },
  glass:        { it: "Glassmorphism",         en: "Glassmorphism",        fr: "Glassmorphism",         de: "Glassmorphism",         nl: "Glassmorphism",        vi: "Glassmorphism",        ru: "Glassmorphism",         da: "Glassmorphism",         cs: "Glassmorphism",         pt: "Glassmorphism",         es: "Glassmorphism",         tr: "Glassmorphism"         , sr: "Стаклени ефекат", "sr-Latn": "Stakleni efekat" },
  matrix:       { it: "Terminale",             en: "Terminal",             fr: "Terminal",              de: "Terminal",              nl: "Terminal",             vi: "Terminal",             ru: "Терминал",              da: "Terminal",              cs: "Terminál",              pt: "Terminal",              es: "Terminal",              tr: "Terminal"              , sr: "Терминал", "sr-Latn": "Terminal" },
  minimal:      { it: "Pulito",                en: "Clean",                fr: "Épuré",                 de: "Aufgeräumt",            nl: "Opgeruimd",            vi: "Sạch sẽ",              ru: "Чистый",                da: "Ren",                   cs: "Čistý",                 pt: "Limpo",                 es: "Limpio",                tr: "Temiz"                 , sr: "Чисто", "sr-Latn": "Čisto" },
  retro:        { it: "CRT fosforescente",     en: "Phosphor CRT",         fr: "CRT phosphore",         de: "Phosphor-CRT",          nl: "Fosfor CRT",           vi: "Phosphor CRT",         ru: "Фосфорный ЭЛТ",         da: "Fosfor CRT",            cs: "Fosforový CRT",         pt: "CRT de fósforo",        es: "CRT de fósforo",        tr: "Fosfor CRT"            , sr: "Фосфорни ЦРТ", "sr-Latn": "Fosforni CRT" },
  cyberpunk:    { it: "Neon viola/cyan",       en: "Purple/cyan neon",     fr: "Néon violet/cyan",      de: "Lila/Cyan Neon",        nl: "Paars/cyan neon",      vi: "Neon tím/lam",         ru: "Фиолетово/голубой неон",da: "Lilla/cyan neon",       cs: "Fialový/azurový neon",  pt: "Neon roxo/ciano",       es: "Neón morado/cian",      tr: "Mor/cyan neon"         , sr: "Љубичасто/цијан неон", "sr-Latn": "Ljubičasto/cijan neon" },
  vapor:        { it: "Vaporwave grid",        en: "Vaporwave grid",       fr: "Vaporwave grid",        de: "Vaporwave-Raster",      nl: "Vaporwave raster",     vi: "Lưới Vaporwave",       ru: "Vaporwave-сетка",       da: "Vaporwave-gitter",      cs: "Vaporwave mřížka",      pt: "Grade Vaporwave",       es: "Rejilla Vaporwave",     tr: "Vaporwave ızgarası"    , sr: "Вејпорвејв мрежа", "sr-Latn": "Vejporvejv mreža" },
  lava:         { it: "Blob arancio",          en: "Orange blob",          fr: "Blob orange",           de: "Orangefarbener Blob",   nl: "Oranje blob",          vi: "Mảng cam",             ru: "Оранжевый блоб",        da: "Orange klat",           cs: "Oranžová skvrna",       pt: "Mancha laranja",        es: "Mancha naranja",        tr: "Turuncu damla"         , sr: "Наранџаста мрља", "sr-Latn": "Narandžasta mrlja" },
  countdown:    { it: "Barra progressiva",     en: "Progress bar",         fr: "Barre de progression",  de: "Fortschrittsbalken",    nl: "Voortgangsbalk",       vi: "Thanh tiến trình",     ru: "Прогресс-бар",          da: "Statuslinje",           cs: "Průběhový pruh",        pt: "Barra de progresso",    es: "Barra de progreso",     tr: "İlerleme çubuğu"       , sr: "Трака напретка", "sr-Latn": "Traka napretka" },
  hourglass:    { it: "Riempimento verticale", en: "Vertical fill",        fr: "Remplissage vertical",  de: "Vertikale Füllung",     nl: "Verticale vulling",    vi: "Lấp đầy dọc",          ru: "Вертикальное заполнение",da: "Lodret fyldning",       cs: "Svislé plnění",         pt: "Preenchimento vertical",es: "Relleno vertical",      tr: "Dikey doldurma"        , sr: "Вертикално пуњење", "sr-Latn": "Vertikalno punjenje" },
  timer_pulse:  { it: "Pulsante veloce",       en: "Fast pulse",           fr: "Pulsation rapide",      de: "Schneller Puls",        nl: "Snelle puls",          vi: "Nhịp nhanh",           ru: "Быстрый пульс",         da: "Hurtigt puls",          cs: "Rychlý pulz",           pt: "Pulso rápido",          es: "Pulso rápido",          tr: "Hızlı nabız"           , sr: "Брзи пулс", "sr-Latn": "Brzi puls" },
  timer_ring:   { it: "Anello SVG",            en: "SVG ring",             fr: "Anneau SVG",            de: "SVG-Ring",              nl: "SVG ring",             vi: "Vòng SVG",             ru: "SVG-кольцо",            da: "SVG-ring",              cs: "SVG kruh",              pt: "Anel SVG",              es: "Anillo SVG",            tr: "SVG halkası"           , sr: "СВГ прстен", "sr-Latn": "SVG prsten" },
  portal:       { it: "Vortice 3D rotante",    en: "3D spinning vortex",   fr: "Vortex 3D rotatif",     de: "3D-Wirbel",             nl: "3D draaikolk",         vi: "Xoáy 3D quay",         ru: "3D вращающийся вихрь",  da: "3D roterende vortex",   cs: "3D rotující vír",       pt: "Vórtice 3D girando",    es: "Vórtice 3D giratorio",  tr: "3D dönen girdap"       , sr: "3Д ротирајући вртлог", "sr-Latn": "3D rotirajući vrtlog" },
  void:         { it: "Buco nero 3D",          en: "3D black hole",        fr: "Trou noir 3D",          de: "3D Schwarzes Loch",     nl: "3D zwart gat",         vi: "Hố đen 3D",            ru: "3D чёрная дыра",        da: "3D sort hul",           cs: "3D černá díra",         pt: "Buraco negro 3D",       es: "Agujero negro 3D",      tr: "3D kara delik"         , sr: "3Д црна рупа", "sr-Latn": "3D crna rupa" },
  volt:         { it: "Scarica elettrica",     en: "Electric discharge",   fr: "Décharge électrique",   de: "Elektrische Entladung", nl: "Elektrische ontlading",vi: "Phóng điện",           ru: "Электрический разряд",  da: "Elektrisk udladning",   cs: "Elektrický výboj",      pt: "Descarga elétrica",     es: "Descarga eléctrica",    tr: "Elektrik boşalması"    , sr: "Електрично пражњење", "sr-Latn": "Električno pražnjenje" },
  nebula:       { it: "Nuvole gas 3D",         en: "3D gas clouds",        fr: "Nuages de gaz 3D",      de: "3D Gaswolken",          nl: "3D gaswolken",         vi: "Mây khí 3D",           ru: "3D газовые облака",     da: "3D gasskyer",           cs: "3D plynové mraky",      pt: "Nuvens de gás 3D",      es: "Nubes de gas 3D",       tr: "3D gaz bulutları"      , sr: "3Д облаци гаса", "sr-Latn": "3D oblaci gasa" },
  prism:        { it: "Spettro prismatico",    en: "Prismatic spectrum",   fr: "Spectre prismatique",   de: "Prismatisches Spektrum",nl: "Prismatisch spectrum", vi: "Quang phổ lăng kính",  ru: "Призматический спектр", da: "Prismatisk spektrum",   cs: "Prizmatické spektrum",  pt: "Espectro prismático",   es: "Espectro prismático",   tr: "Prizmatik spektrum"    , sr: "Призматични спектар", "sr-Latn": "Prizmatični spektar" },
  arcade:       { it: "Griglia 3D Tron",       en: "3D Tron grid",         fr: "Grille 3D Tron",        de: "3D Tron-Raster",        nl: "3D Tron raster",       vi: "Lưới 3D Tron",         ru: "3D сетка Tron",         da: "3D Tron-gitter",        cs: "3D Tron mřížka",        pt: "Grade 3D Tron",         es: "Rejilla 3D Tron",       tr: "3D Tron ızgarası"      , sr: "3Д Трон мрежа", "sr-Latn": "3D Tron mreža" },
  diamond:      { it: "Bagliore cristallo",    en: "Crystal shimmer",      fr: "Scintillement cristal", de: "Kristallschimmer",      nl: "Kristal glinstering",  vi: "Lấp lánh pha lê",      ru: "Мерцание кристалла",    da: "Krystalglimmer",        cs: "Křišťálové třpytky",    pt: "Brilho de cristal",     es: "Brillo de cristal",     tr: "Kristal parıltı"       , sr: "Кристални сјај", "sr-Latn": "Kristalni sjaj" },
  quantum:      { it: "Orbite atomiche 3D",    en: "3D atomic orbitals",   fr: "Orbitales atomiques 3D",de: "3D Atomorbitale",       nl: "3D atoomorbits",       vi: "Quỹ đạo nguyên tử 3D", ru: "3D атомные орбиты",     da: "3D atomorbiter",        cs: "3D atomové orbity",     pt: "Orbitais atômicos 3D",  es: "Órbitas atómicas 3D",   tr: "3D atom yörüngeleri"   , sr: "3Д атомске орбите", "sr-Latn": "3D atomske orbite" },
  storm:        { it: "Temporale con fulmini", en: "Lightning storm",      fr: "Orage avec éclairs",    de: "Gewitter mit Blitzen",  nl: "Onweer met bliksem",   vi: "Bão sét",              ru: "Гроза с молниями",      da: "Tordenstorm",           cs: "Bouře s blesky",        pt: "Tempestade elétrica",   es: "Tormenta eléctrica",    tr: "Yıldırımlı fırtına"    , sr: "Олуја са муњама", "sr-Latn": "Oluja sa munjama" },
  frost:        { it: "Nevischio e gelo",      en: "Snow & frost",         fr: "Neige et givre",        de: "Schnee & Frost",        nl: "Sneeuw & vorst",       vi: "Tuyết & sương giá",    ru: "Снег и мороз",          da: "Sne & frost",           cs: "Sníh & mráz",           pt: "Neve & gelo",           es: "Nieve y escarcha",      tr: "Kar ve don"            , sr: "Снег и мраз", "sr-Latn": "Sneg i mraz" },
};

// Category group name translations
const THEME_GROUP_I18N = {
  critical: { it: "Critico",      en: "Critical",  fr: "Critique",     de: "Kritisch",   nl: "Kritiek",       vi: "Nghiêm trọng", ru: "Критично",   da: "Kritisk",    cs: "Kritické",   pt: "Crítico",      es: "Crítico",    tr: "Kritik"             , sr: "Критично", "sr-Latn": "Kritično" },
  warning:  { it: "Attenzione",   en: "Warning",   fr: "Attention",    de: "Warnung",    nl: "Waarschuwing",  vi: "Cảnh báo",     ru: "Внимание",   da: "Advarsel",   cs: "Varování",   pt: "Aviso",        es: "Atención",   tr: "Uyarı"              , sr: "Упозорење", "sr-Latn": "Upozorenje" },
  info:     { it: "Informazione", en: "Info",      fr: "Information",  de: "Info",       nl: "Informatie",    vi: "Thông tin",    ru: "Информация", da: "Information",cs: "Informace",  pt: "Informação",   es: "Información",tr: "Bilgi"              , sr: "Информација", "sr-Latn": "Informacija" },
  ok:       { it: "Tutto OK",     en: "All Clear", fr: "Tout va bien", de: "Alles OK",   nl: "Alles OK",      vi: "Tất cả ổn",    ru: "Всё OK",     da: "Alt OK",     cs: "Vše OK",     pt: "Tudo Limpo",   es: "Todo bien",  tr: "Her Şey Yolunda"    , sr: "Све је у реду", "sr-Latn": "Sve je u redu" },
  style:    { it: "Stile",        en: "Style",     fr: "Style",        de: "Stil",       nl: "Stijl",         vi: "Phong cách",   ru: "Стиль",      da: "Stil",       cs: "Styl",       pt: "Estilo",       es: "Estilo",     tr: "Stil"               , sr: "Стил", "sr-Latn": "Stil" },
};

// ---------------------------------------------------------------------------
// Theme options
// ---------------------------------------------------------------------------
// Grouped theme options with category separators
const THEME_OPTIONS = [
  { value: "emergency"    },
  { value: "fire"         },
  { value: "alarm"        },
  { value: "lightning"    },
  { value: "nuclear"      },
  { value: "flood"        },
  { value: "motion"       },
  { value: "intruder"     },
  { value: "toxic"        },
  { value: "warning"      },
  { value: "caution"      },
  { value: "radar"        },
  { value: "temperature"  },
  { value: "battery"      },
  { value: "battery3d"    },
  { value: "door"         },
  { value: "window"       },
  { value: "smoke"        },
  { value: "wind"         },
  { value: "leak"         },
  { value: "info"         },
  { value: "notification" },
  { value: "aurora"       },
  { value: "hologram"     },
  { value: "presence"     },
  { value: "update"       },
  { value: "cloud"        },
  { value: "satellite"    },
  { value: "tips"         },
  { value: "light"        },
  { value: "music"        },
  { value: "success"      },
  { value: "check"        },
  { value: "confetti"     },
  { value: "heartbeat"    },
  { value: "shield"       },
  { value: "power"        },
  { value: "sunrise"      },
  { value: "plant"        },
  { value: "lock"         },
  { value: "portal"       },
  { value: "void"         },
  { value: "volt"         },
  { value: "nebula"       },
  { value: "prism"        },
  { value: "arcade"       },
  { value: "diamond"      },
  { value: "quantum"      },
  { value: "storm"        },
  { value: "frost"        },
  { value: "ticker"       },
  { value: "neon"         },
  { value: "glass"        },
  { value: "matrix"       },
  { value: "minimal"      },
  { value: "retro"        },
  { value: "cyberpunk"    },
  { value: "vapor"        },
  { value: "lava"         },
  { value: "countdown"    },
  { value: "hourglass"    },
  { value: "timer_pulse"  },
  { value: "timer_ring"   },
];

// ---------------------------------------------------------------------------
// Editor class
// ---------------------------------------------------------------------------
class AlertTickerCardEditor extends LitElement {
  static get properties() {
    return {
      _config: { type: Object },
      _hass: {},
      _activeSection: { type: String },
      _editingIndex: { type: Number },
      _filterPreviewOpen: { type: Object },
      _alertModeFilter: { type: Object },
      _lang: { type: String },
      _haUsers: { type: Array },
    };
  }

  constructor() {
    super();
    this._activeSection = null; // null = hub
    this._editingIndex = -1;            // -1 = no alert being edited
    this._filterPreviewOpen = new Set();
    this._alertModeFilter = new Set();
    this._lang = "en";
    this._initializing = false;         // true during first render microtask burst
    this._haUsers = null;               // null = not yet fetched, [] = fetch failed/empty
    this._haUsersFetching = false;
    // Onboarding: highlight the "Add from template" dropdown until first use
    this._templatesHintSeen = false;
    try { this._templatesHintSeen = !!localStorage.getItem("atc-tpl-hint-seen"); } catch (_) {}
  }

  _onTimeInput(e) {
    const inp = e.target.shadowRoot?.querySelector("input") || e.target;
    const pos = inp.selectionStart;
    const raw = inp.value;
    const digits = raw.replace(/\D/g, "").slice(0, 4);
    let formatted = digits;
    if (digits.length > 2) formatted = digits.slice(0, 2) + ":" + digits.slice(2);
    if (inp.value !== formatted) {
      inp.value = formatted;
      // keep cursor after the colon when auto-inserted
      const newPos = formatted.length === 3 && pos === 2 ? 3 : Math.min(pos, formatted.length);
      try { inp.setSelectionRange(newPos, newPos); } catch (_) {}
    }
  }

  _saveTimeField(e, alert, index, field) {
    const inp = e.target.shadowRoot?.querySelector("input") || e.target;
    let val = (inp.value || "").trim();
    const m = val.match(/^(\d{1,2}):(\d{1,2})$/);
    if (m) {
      const h   = Math.min(parseInt(m[1], 10), 23);
      const min = Math.min(parseInt(m[2], 10), 59);
      val = String(h).padStart(2, "0") + ":" + String(min).padStart(2, "0");
      inp.value = val;
    } else {
      val = "";
      inp.value = "";
    }
    const cur = alert.time_range || {};
    const other = field === "from" ? "to" : "from";
    const updated = val ? { ...cur, [field]: val } : (cur[other] ? { [other]: cur[other] } : undefined);
    this._updateAlert(index, { time_range: updated });
  }

  async _fetchHaUsers() {
    if (this._haUsersFetching || !this._hass) return;
    this._haUsersFetching = true;
    try {
      const users = await this._hass.callWS({ type: "config/auth/list" });
      this._haUsers = (users || []).filter(u => u.is_active && !u.system_generated);
    } catch (_) {
      this._haUsers = [];
    }
    this._haUsersFetching = false;
  }

  // Select or deselect an alert for editing.
  // Uses a simple Number (_editingIndex) — no Set, no DOM attributes.
  // setConfig / _fireConfig / ha-service-control can never corrupt this.
  _editAlert(index) {
    const opening = this._editingIndex !== index;
    this._editingIndex = opening ? index : -1;
    if (opening) {
      // Suppress spurious ha-service-control value-changed events fired on
      // willUpdate when the new edit panel mounts (confirmed HA bug: oldValue
      // is undefined on first render). Re-use the same two-tick suppression
      // used in connectedCallback.
      this._initializing = true;
      Promise.resolve().then(() => Promise.resolve().then(() => {
        this._initializing = false;
      }));
    }
    if (this._config && this._config.test_mode && this._editingIndex === index) {
      this._fireConfig({ ...this._config, _preview_index: index });
    }
  }

  // -------------------------------------------------------------------------
  // HA lifecycle
  // -------------------------------------------------------------------------
  setConfig(config) {
    const defaults = {
      cycle_interval: 5,
      show_when_clear: false,
      clear_message: "",
      clear_theme: "success",
      alerts: [],
    };
    // Strip transient editor-only fields so they are NEVER permanently stored.
    // _preview_index / _preview_anim are ephemeral signals: the card uses them
    // for one render cycle but they must not end up saved in the user's YAML.
    // Leaving them in causes the JSON dedup in _fireConfig to malfunction.
    const { _preview_index, _preview_anim, ...cleanConfig } = config;
    const merged = { ...defaults, ...cleanConfig };
    // Preserve existing alert object references where the content is identical.
    // This prevents unnecessary re-renders caused by new object identity even
    // when the data hasn't changed (e.g. after ha-service-control normalizes).
    if (this._config && this._config.alerts) {
      merged.alerts = (merged.alerts || []).map((newAlert, i) => {
        const old = this._config.alerts[i];
        if (old && JSON.stringify(old) === JSON.stringify(newAlert)) return old;
        return newAlert;
      });
    }
    // Capture the current alert reference BEFORE overwriting _config.
    const prevAlert = this._editingIndex >= 0 ? this._config?.alerts?.[this._editingIndex] : null;
    this._config = merged;
    // If the alert edit panel is open and the alert content changed from outside
    // (e.g. YAML paste), force a full panel re-render by briefly closing and
    // reopening — MWC components (ha-input, ha-service-control) ignore
    // property updates after first render without this.
    if (this._editingIndex >= 0 && prevAlert !== merged.alerts?.[this._editingIndex]) {
      const idx = this._editingIndex;
      this._editingIndex = -1;
      this.updateComplete.then(() => { this._editingIndex = idx; });
    }
  }

  set hass(hass) {
    this._hass = hass;
    if (hass && hass.language) {
      // Serbian Latin ("sr-Latn") has its own tables; others use the base code
      const raw = hass.language.toLowerCase();
      const lang = raw.startsWith("sr-latn") ? "sr-Latn" : raw.split("-")[0];
      this._lang = ET[lang] ? lang : "en";
    }
  }

  async connectedCallback() {
    super.connectedCallback();
    // Suppress ha-service-control's spurious value-changed fired during willUpdate
    // on first render (confirmed HA bug: oldValue is undefined on first render so
    // the condition `oldValue?.action !== this.value?.action` is always true).
    // Two microtask ticks cover LitElement's update → willUpdate → render cycle.
    this._initializing = true;
    Promise.resolve().then(() => Promise.resolve().then(() => {
      this._initializing = false;
    }));
    // Force ha-entity-picker to load by requesting config element of hui-glance-card.
    // hui-glance-card depends on ha-entity-picker so this is the standard HA pattern.
    // See: https://community.home-assistant.io/t/re-using-existing-frontend-components-in-lovelace-card-editor/103415
    if (!customElements.get("ha-entity-picker")) {
      const GlanceCard = customElements.get("hui-glance-card");
      if (GlanceCard) {
        await GlanceCard.getConfigElement();
      } else {
        await Promise.race([
          customElements.whenDefined("hui-glance-card").then(async () => {
            const Card = customElements.get("hui-glance-card");
            if (Card) await Card.getConfigElement();
          }),
          new Promise((resolve) => setTimeout(resolve, 3000)),
        ]);
      }
      this.requestUpdate();
    }
  }

  // -------------------------------------------------------------------------
  // Translation helper
  // -------------------------------------------------------------------------
  _t(key) {
    return (ET[this._lang] && ET[this._lang][key]) || ET.en[key] || key;
  }

  /** Returns a translated label for a theme option entry */
  _themeLabel(opt) {
    const EMOJI = {
      emergency: "🚨", fire: "🔥", alarm: "🔴", lightning: "🌩️", nuclear: "☢️",
      flood: "🌊", motion: "👁️", intruder: "🚷", toxic: "☠️",
      warning: "⚠️", caution: "🟡", radar: "🎯", temperature: "🌡️",
      battery: "🔋", battery3d: "🔋", door: "🚪", window: "🪟", smoke: "🌫️", wind: "💨", leak: "💧",
      info: "ℹ️", notification: "🔔", aurora: "🌌", hologram: "🔷",
      presence: "🏠", update: "🔄", cloud: "☁️", satellite: "📡", tips: "💡", light: "🔆", music: "🎵",
      success: "✅", check: "🟢", confetti: "🎉", heartbeat: "💓",
      shield: "🛡️", power: "⚡", sunrise: "🌅", plant: "🌱", lock: "🔒",
      ticker: "📰", neon: "⚡", glass: "🔮", matrix: "💻", minimal: "📋",
      retro: "📺", cyberpunk: "🤖", vapor: "🌸", lava: "🌋",
      countdown: "⏱️", hourglass: "⏳", timer_pulse: "💥", timer_ring: "🔵",
      portal: "🌀", void: "⚫", volt: "⚡", nebula: "🌌",
      prism: "💎", arcade: "🕹️", diamond: "💠", quantum: "⚛️",
      storm: "⛈️", frost: "❄️",
    };
    const NAME = {
      timer_pulse: "Timer Pulse", timer_ring: "Timer Ring",
      battery3d: "Battery 3D",
    };
    const emoji = EMOJI[opt.value] || "";
    const name  = NAME[opt.value] || (opt.value.charAt(0).toUpperCase() + opt.value.slice(1));
    const descs = THEME_DESC_I18N[opt.value];
    if (!descs) return `${emoji} ${name}`;
    const lang = this._lang || "en";
    const desc = descs[lang] || descs.en;
    return `${emoji} ${name} (${desc})`;
  }

  /** Returns the translated label for a theme category group */
  _groupLabel(cat, emoji) {
    const lang = this._lang || "en";
    const g = THEME_GROUP_I18N[cat];
    const name = g ? (g[lang] || g.en) : cat;
    return `${emoji} ${name}`;
  }

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------
  render() {
    if (!this._config) return html``;
    const s = this._activeSection;
    return html`
      <div class="editor-wrapper">
        ${s === null       ? this._renderHub()        :
          s === "general"  ? this._renderGeneralTab()  :
          s === "layout"   ? this._renderLayoutTab()   :
          s === "overlay"  ? this._renderOverlayTab()  :
          s === "allclear" ? this._renderAllClearTab()  :
          this._renderAlertsTab()}
        <div class="version-badge">${this._t("version")}: ${CARD_VERSION}</div>
      </div>
    `;
  }

  _renderHub() {
    const cfg = this._config;
    const alertCount = (cfg.alerts || []).length;
    const overlayOn  = !!cfg.overlay_mode;
    const clearOn    = !!cfg.show_when_clear;
    return html`
      <div class="hub-header">
        <span class="hub-title">🚨 Alert Ticker Card</span>
        <span class="hub-version">v${CARD_VERSION}</span>
      </div>

      <div class="hub-welcome">
        <p class="hub-welcome-text">${this._t("hub_welcome")}</p>
      </div>

      <!-- Alerts — full width -->
      <button class="hub-tile hub-tile--wide" @click="${() => this._sectionChanged("alerts")}">
        <span class="hub-tile-icon">🚨</span>
        <div class="hub-tile-text">
          <span class="hub-tile-label">${this._t("tab_alerts")}</span>
          <span class="hub-tile-desc">${this._t("hub_desc_alerts")}</span>
        </div>
        ${alertCount > 0 ? html`<span class="hub-badge hub-badge--alerts">${alertCount}</span>` : ""}
      </button>

      <!-- 2×2 grid -->
      <div class="hub-grid">
        <button class="hub-tile" @click="${() => this._sectionChanged("general")}">
          <span class="hub-tile-icon">⚙️</span>
          <span class="hub-tile-label">${this._t("tab_general")}</span>
          <span class="hub-tile-desc">${this._t("hub_desc_general")}</span>
        </button>
        <button class="hub-tile" @click="${() => this._sectionChanged("layout")}">
          <span class="hub-tile-icon">🖼️</span>
          <span class="hub-tile-label">${this._t("tab_layout")}</span>
          <span class="hub-tile-desc">${this._t("hub_desc_layout")}</span>
        </button>
        <button class="hub-tile" @click="${() => this._sectionChanged("overlay")}">
          <span class="hub-tile-icon">🔔</span>
          <span class="hub-tile-label">${this._t("tab_overlay")}</span>
          <span class="hub-tile-desc">${this._t("hub_desc_overlay")}</span>
          ${overlayOn ? html`<span class="hub-badge hub-badge--on">ON</span>` : ""}
        </button>
<button class="hub-tile" @click="${() => this._sectionChanged("allclear")}">
          <span class="hub-tile-icon">✅</span>
          <span class="hub-tile-label">${this._t("tab_allclear")}</span>
          <span class="hub-tile-desc">${this._t("hub_desc_allclear")}</span>
          ${clearOn ? html`<span class="hub-badge hub-badge--on">ON</span>` : ""}
        </button>
      </div>

      <div class="hub-footer">
        <span class="hub-footer-love">Made with ❤️ by <strong>djdevil</strong></span>
        <a class="hub-footer-star" href="https://github.com/djdevil/AlertTicker-Card" target="_blank" rel="noopener">
          ⭐ ${this._t("hub_star_github")}
        </a>
        <span class="hub-footer-links">
          <a class="hub-footer-link" href="https://github.com/djdevil/AlertTicker-Card/issues" target="_blank" rel="noopener">🐛 ${this._t("hub_report_issue")}</a>
          <a class="hub-footer-bmc" href="https://www.buymeacoffee.com/divil17f" target="_blank" rel="noopener">
            <img src="https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png" alt="Buy Me A Coffee" />
          </a>
        </span>
      </div>
    `;
  }

  _renderSectionHeader(titleKey) {
    return html`
      <div class="section-header">
        <button class="section-back-btn" @click="${() => this._sectionChanged(null)}">
          &#8592; <span>${this._t("back")}</span>
        </button>
        <span class="section-header-title">${this._t(titleKey)}</span>
      </div>
    `;
  }

  /**
   * Renders a native <select> with <optgroup> for theme categories.
   * onlyOk=true   — only "ok" themes (clear_theme selector)
   * timerOnly=true — only "timer" themes (when entity is timer.*)
   */
  _renderThemeSelect(labelKey, currentValue, handler, onlyOk = false, timerOnly = false) {
    const GROUPS = [
      { cat: "critical", emoji: "🚨" },
      { cat: "warning",  emoji: "⚠️" },
      { cat: "info",     emoji: "ℹ️" },
      { cat: "ok",       emoji: "✅" },
      { cat: "style",    emoji: "🎨" },
    ];
    const TIMER_GROUP = { cat: "timer", label: `⏱️ ${this._t("timer_theme_category")}` };

    const groups = timerOnly
      ? [TIMER_GROUP]
      : onlyOk
        ? [{ cat: "ok", emoji: "✅" }]
        : [...GROUPS, TIMER_GROUP];

    return html`
      <div class="native-select-wrap">
        <label class="native-select-label">${this._t(labelKey)}</label>
        <select
          class="native-select"
          @change="${(e) => handler(e.target.value)}"
        >
          ${groups.map((g) => html`
            <optgroup label="${g.label || this._groupLabel(g.cat, g.emoji)}">
              ${THEME_OPTIONS
                .filter((o) => (THEME_META[o.value] || {}).category === g.cat)
                .map((o) => html`
                  <option value="${o.value}" ?selected="${currentValue === o.value}">
                    ${this._themeLabel(o)}
                  </option>
                `)}
            </optgroup>
          `)}
        </select>
      </div>
    `;
  }

  _renderLayoutTab() {
    const cfg = this._config;
    return html`
      ${this._renderSectionHeader("tab_layout")}

      <div class="section-divider">🖼️ ${this._t("section_layout")}</div>
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("ha_theme")}</span>
          <ha-switch
            .checked="${!!cfg.ha_theme}"
            @change="${(e) => this._fireConfig({ ...this._config, ha_theme: e.target.checked || undefined })}"
          ></ha-switch>
        </div>
      </div>
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("vertical")}</span>
          <ha-switch
            .checked="${!!cfg.vertical}"
            @change="${(e) => this._fireConfig({ ...this._config, vertical: e.target.checked || undefined })}"
          ></ha-switch>
        </div>
      </div>
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("text_align_center")}</span>
          <ha-switch
            .checked="${cfg.text_align === 'center'}"
            @change="${(e) => this._fireConfig({ ...this._config, text_align: e.target.checked ? 'center' : undefined })}"
          ></ha-switch>
        </div>
      </div>
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("large_buttons")}</span>
          <ha-switch
            .checked="${!!cfg.large_buttons}"
            @change="${(e) => this._fireConfig({ ...this._config, large_buttons: e.target.checked || undefined })}"
          ></ha-switch>
        </div>
      </div>
      <div class="form-row">
        <ha-input
          type="number"
          .label="${this._t("card_height")}"
          .value="${cfg.card_height ? String(cfg.card_height) : ""}"
          min="40"
          max="800"
          placeholder="auto"
          @change="${(e) => {
            const v = parseInt(e.target.value);
            this._fireConfig({ ...this._config, card_height: (v > 0 ? v : undefined) });
          }}"
        ></ha-input>
        <div class="helper-text">${this._t("card_height_help")}</div>
        ${cfg.card_height ? html`
          <div class="form-row-inline" style="margin-top:8px">
            <span>${this._t("card_height_fill")}</span>
            <ha-switch
              .checked="${!!cfg.card_height_fill}"
              @change="${(ev) => this._fireConfig({ ...this._config, card_height_fill: ev.target.checked || undefined })}"
            ></ha-switch>
          </div>
          <div class="helper-text">${this._t("card_height_fill_help")}</div>
        ` : ""}
      </div>
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("compact")}</span>
          <ha-switch
            .checked="${!!cfg.compact}"
            @change="${(e) => this._fireConfig({ ...this._config, compact: e.target.checked || undefined })}"
          ></ha-switch>
        </div>
        <div class="helper-text">${this._t("compact_help")}</div>
      </div>
      <div class="form-row">
        <ha-input
          type="number"
          .label="${this._t("font_scale")}"
          .value="${cfg.font_scale ? String(cfg.font_scale) : ""}"
          min="0.6"
          max="3"
          step="0.1"
          placeholder="1.0"
          @change="${(e) => {
            const v = parseFloat(e.target.value);
            this._fireConfig({ ...this._config, font_scale: (v > 0.5 && v !== 1 ? v : undefined) });
          }}"
        ></ha-input>
        <div class="helper-text">${this._t("font_scale_help")}</div>
      </div>
      <div class="form-row">
        <div class="toggle-row">
          <span>${this._t("card_border")}</span>
          <ha-switch
            .checked="${!!cfg.card_border}"
            @change="${(e) => this._fireConfig({ ...this._config, card_border: e.target.checked || undefined })}"
          ></ha-switch>
        </div>
        <div class="helper-text">${this._t("card_border_help")}</div>
      </div>
      <div class="form-row">
        <div class="toggle-row">
          <span>${this._t("severity_border")}</span>
          <ha-switch
            .checked="${cfg.severity_border !== false}"
            @change="${(e) => this._fireConfig({ ...this._config, severity_border: e.target.checked ? undefined : false })}"
          ></ha-switch>
        </div>
        <div class="helper-text">${this._t("severity_border_help")}</div>
      </div>
      <div class="form-row">
        <div class="toggle-row">
          <span>${this._t("card_background")}</span>
          <ha-switch
            .checked="${!!cfg.card_background}"
            @change="${(e) => {
              if (e.target.checked) {
                this._fireConfig({ ...this._config, card_background: true });
              } else {
                const { card_background, ...rest } = this._config;
                this._fireConfig(rest);
              }
            }}"
          ></ha-switch>
        </div>
        ${cfg.card_background ? (() => {
          const { hex, alpha } = this._parseBgValue(cfg.card_background);
          return html`
            <div class="icon-color-row" style="margin-top:6px">
              <input
                type="color"
                class="icon-color-swatch"
                .value="${hex}"
                @input="${(e) => {
                  const { alpha: a } = this._parseBgValue(cfg.card_background);
                  this._fireConfig({ ...this._config, card_background: this._hexAlphaToRgba(e.target.value, a) });
                }}"
                title="Base color"
              />
              <ha-input
                .label="${this._t("card_background")}"
                .value="${typeof cfg.card_background === 'string' ? cfg.card_background : ''}"
                placeholder="rgba(20, 20, 30, 0.7)"
                @change="${(e) => {
                  const v = e.target.value.trim();
                  this._fireConfig({ ...this._config, card_background: v || true });
                }}"
              ></ha-input>
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-top:4px">
              <span style="font-size:0.82rem;opacity:0.65;white-space:nowrap">Opacity</span>
              <input
                type="range" min="0" max="100" step="1"
                .value="${Math.round(alpha * 100)}"
                style="flex:1"
                @input="${(e) => {
                  const { hex: h } = this._parseBgValue(cfg.card_background);
                  this._fireConfig({ ...this._config, card_background: this._hexAlphaToRgba(h, e.target.value / 100) });
                }}"
              />
              <span style="font-size:0.82rem;min-width:34px;text-align:right">${Math.round(alpha * 100)}%</span>
            </div>
          `;
        })() : ""}
        <div class="helper-text">${this._t("card_background_help")}</div>
      </div>
    `;
  }

  _renderGeneralTab() {
    const cfg = this._config;

    return html`
      ${this._renderSectionHeader("tab_general")}

      <!-- ── CYCLING & ANIMATION ───────────────────────────────────────── -->
      <div class="section-divider">🔄 ${this._t("section_cycling")}</div>
      <div class="form-row">
        <ha-input
          .label="${this._t("cycle_interval")}"
          type="number"
          min="1"
          max="60"
          .value="${String(cfg.cycle_interval ?? 5)}"
          @change="${(e) => this._cycleIntervalChanged(e.target.value)}"
        ></ha-input>
        <div class="helper-text">${this._t("cycle_interval_help")}</div>
      </div>
      <div class="form-row">
        <div class="native-select-wrap">
          <label class="native-select-label">${this._t("cycle_animation")}</label>
          <select class="native-select" @change="${(e) => this._cycleAnimationChanged(e.target.value)}">
            ${["none", "fold", "slide", "fade", "flip", "zoom", "glitch", "bounce", "swing", "blur", "split", "roll", "curtain"].map((a) => html`
              <option value="${a}" ?selected="${(cfg.cycle_animation || "fold") === a}">
                ${this._t("anim_" + a)}
              </option>
            `)}
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("disable_animation")}</span>
          <ha-switch
            .checked="${!!cfg.disable_animation}"
            @change="${(e) => this._fireConfig({ ...this._config, disable_animation: e.target.checked || undefined })}"
          ></ha-switch>
        </div>
        <div class="helper-text">${this._t("disable_animation_help")}</div>
      </div>

      <!-- ── SNOOZE ────────────────────────────────────────────────────── -->
      <div class="section-divider">💤 ${this._t("section_snooze")}</div>
      <div class="form-row">
        <div class="native-select-wrap">
          <label class="native-select-label">${this._t("snooze_default_duration")}</label>
          <select class="native-select"
            @change="${(e) => this._fireConfig({ ...this._config, snooze_default_duration: e.target.value === "menu" ? undefined : parseFloat(e.target.value) })}"
          >
            <option value="menu" ?selected="${!cfg.snooze_default_duration}">${this._t("snooze_option_menu")}</option>
            ${[[0.5, "30 min"], [1, "1h"], [4, "4h"], [8, "8h"], [24, "24h"], [168, "1w"], [720, "1m"]].map(([v, label]) => html`
              <option value="${v}" ?selected="${cfg.snooze_default_duration === v}">${label}</option>
            `)}
          </select>
        </div>
        <div class="helper-text">${this._t("snooze_default_duration_help")}</div>
      </div>
      ${!cfg.snooze_default_duration ? html`
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("snooze_menu_dismiss")}</span>
          <ha-switch
            .checked="${!!cfg.snooze_menu_dismiss}"
            @change="${(e) => this._fireConfig({ ...this._config, snooze_menu_dismiss: e.target.checked || undefined })}"
          ></ha-switch>
        </div>
        <div class="helper-text">${this._t("snooze_menu_dismiss_help")}</div>
      </div>` : ""}
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("swipe_to_snooze")}</span>
          <ha-switch
            .checked="${!!cfg.swipe_to_snooze}"
            @change="${(e) => this._fireConfig({ ...this._config, swipe_to_snooze: e.target.checked || undefined })}"
          ></ha-switch>
        </div>
      </div>
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("show_snooze_bar")}</span>
          <ha-switch
            .checked="${cfg.show_snooze_bar !== false}"
            @change="${(e) => this._fireConfig({ ...this._config, show_snooze_bar: e.target.checked ? undefined : false })}"
          ></ha-switch>
        </div>
      </div>
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("show_snooze_button")}</span>
          <ha-switch
            .checked="${cfg.show_snooze_button !== false}"
            @change="${(e) => this._fireConfig({ ...this._config, show_snooze_button: e.target.checked ? undefined : false })}"
          ></ha-switch>
        </div>
      </div>
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("show_history_button")}</span>
          <ha-switch
            .checked="${cfg.show_history_button !== false}"
            @change="${(e) => this._fireConfig({ ...this._config, show_history_button: e.target.checked ? undefined : false })}"
          ></ha-switch>
        </div>
      </div>
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("show_counter")}</span>
          <ha-switch
            .checked="${cfg.show_counter !== false}"
            @change="${(e) => this._fireConfig({ ...this._config, show_counter: e.target.checked ? undefined : false })}"
          ></ha-switch>
        </div>
      </div>
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("show_dismiss_bar")}</span>
          <ha-switch
            .checked="${cfg.show_dismiss_bar !== false}"
            @change="${(e) => this._fireConfig({ ...this._config, show_dismiss_bar: e.target.checked ? undefined : false })}"
          ></ha-switch>
        </div>
      </div>

      <!-- ── TTS MASTER ───────────────────────────────────────────────── -->
      <div class="section-divider">${this._t("section_tts")}</div>
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("tts_master_toggle")}</span>
          <ha-switch
            .checked="${cfg.tts_enabled !== false}"
            @change="${(e) => this._fireConfig({ ...this._config, tts_enabled: e.target.checked ? undefined : false })}"
          ></ha-switch>
        </div>
        <div class="helper-text">${this._t("tts_master_toggle_help")}</div>
        <div class="helper-text" style="color:var(--warning-color,#f4a835);margin-top:4px">${this._t("client_side_warning")}</div>
      </div>

      <!-- ── PUSH NOTIFY MASTER ─────────────────────────────────────────── -->
      <div class="section-divider">${this._t("section_push_notify")}</div>
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("push_notify_master_toggle")}</span>
          <ha-switch
            .checked="${cfg.push_notify_enabled !== false}"
            @change="${(e) => this._fireConfig({ ...this._config, push_notify_enabled: e.target.checked ? undefined : false })}"
          ></ha-switch>
        </div>
        <div class="helper-text">${this._t("push_notify_master_toggle_help")}</div>
        <div class="helper-text" style="color:var(--warning-color,#f4a835);margin-top:4px">${this._t("client_side_warning")}</div>
      </div>

      <!-- ── HISTORY ───────────────────────────────────────────────────── -->
      <div class="section-divider">📋 ${this._t("section_history")}</div>
      <div class="form-row">
        <div class="native-select-wrap">
          <label class="native-select-label">${this._t("history_max_events")}</label>
          <select class="native-select"
            @change="${(e) => this._fireConfig({ ...this._config, history_max_events: parseInt(e.target.value) })}"
          >
            ${[25, 50, 100, 200].map((n) => html`
              <option value="${n}" ?selected="${(cfg.history_max_events || 50) === n}">${n}</option>
            `)}
          </select>
        </div>
        <div class="helper-text">${this._t("history_max_events_help")}</div>
      </div>

    `;
  }

  _renderAllClearTab() {
    const cfg = this._config;
    return html`
      ${this._renderSectionHeader("tab_allclear")}
      <div class="form-row">
        <div class="form-row-inline">
          <span>${this._t("show_when_clear")}</span>
          <ha-switch
            .checked="${cfg.show_when_clear === true}"
            @change="${(e) => this._showWhenClearChanged(e.target.checked)}"
          ></ha-switch>
        </div>
      </div>
      ${cfg.show_when_clear ? html`
        <!-- Display mode -->
        <div class="form-row">
          <div class="native-select-wrap">
            <label class="native-select-label">${this._t("clear_display_mode_label")}</label>
            <select class="native-select"
              @change="${(e) => this._fireConfig({ ...this._config, clear_display_mode: e.target.value })}"
            >
              <option value="message"          ?selected="${(cfg.clear_display_mode || 'message') === 'message'}">${this._t("clear_mode_message")}</option>
              <option value="clock"            ?selected="${cfg.clear_display_mode === 'clock'}">${this._t("clear_mode_clock")}</option>
              <option value="weather"          ?selected="${cfg.clear_display_mode === 'weather'}">${this._t("clear_mode_weather")}</option>
              <option value="weather_clock"    ?selected="${cfg.clear_display_mode === 'weather_clock'}">${this._t("clear_mode_weather_clock")}</option>
              <option value="forecast"         ?selected="${cfg.clear_display_mode === 'forecast'}">${this._t("clear_mode_forecast")}</option>
              <option value="weather_forecast" ?selected="${cfg.clear_display_mode === 'weather_forecast'}">${this._t("clear_mode_weather_forecast")}</option>
            </select>
          </div>
        </div>

        <!-- Weather entity (for weather/weather_clock/forecast/weather_forecast modes) -->
        ${(cfg.clear_display_mode === 'weather' || cfg.clear_display_mode === 'weather_clock' || cfg.clear_display_mode === 'forecast' || cfg.clear_display_mode === 'weather_forecast') ? html`
          <div class="form-row">
            <ha-entity-picker
              .hass="${this._hass}"
              .value="${cfg.clear_weather_entity || ''}"
              .includeDomains="${['weather']}"
              .label="${this._t("clear_weather_entity_label")}"
              allow-custom-entity
              @value-changed="${(e) => this._fireConfig({ ...this._config, clear_weather_entity: e.detail.value || undefined })}"
            ></ha-entity-picker>
          </div>
          <!-- Custom sensor overrides (visible when weather entity is set) -->
          ${cfg.clear_weather_entity ? html`
          <div class="form-section-title" style="font-size:0.78rem;opacity:0.6;padding:4px 0 2px;letter-spacing:0.04em;text-transform:uppercase;">${this._t("clear_weather_sensors_title")}</div>
          <div class="form-row">
            <ha-entity-picker .hass="${this._hass}" .value="${cfg.clear_weather_temperature_entity || ''}" .label="${this._t('clear_weather_temperature_entity')}" allow-custom-entity
              @value-changed="${(e) => this._fireConfig({ ...this._config, clear_weather_temperature_entity: e.detail.value || undefined })}"
            ></ha-entity-picker>
          </div>
          <div class="form-row">
            <ha-entity-picker .hass="${this._hass}" .value="${cfg.clear_weather_humidity_entity || ''}" .label="${this._t('clear_weather_humidity_entity')}" allow-custom-entity
              @value-changed="${(e) => this._fireConfig({ ...this._config, clear_weather_humidity_entity: e.detail.value || undefined })}"
            ></ha-entity-picker>
          </div>
          <div class="form-row">
            <ha-entity-picker .hass="${this._hass}" .value="${cfg.clear_weather_temp_high_entity || ''}" .label="${this._t('clear_weather_temp_high_entity')}" allow-custom-entity
              @value-changed="${(e) => this._fireConfig({ ...this._config, clear_weather_temp_high_entity: e.detail.value || undefined })}"
            ></ha-entity-picker>
          </div>
          <div class="form-row">
            <ha-entity-picker .hass="${this._hass}" .value="${cfg.clear_weather_temp_low_entity || ''}" .label="${this._t('clear_weather_temp_low_entity')}" allow-custom-entity
              @value-changed="${(e) => this._fireConfig({ ...this._config, clear_weather_temp_low_entity: e.detail.value || undefined })}"
            ></ha-entity-picker>
          </div>
          <div class="form-row">
            <ha-entity-picker .hass="${this._hass}" .value="${cfg.clear_weather_aqi_entity || ''}" .label="${this._t('clear_weather_aqi_entity')}" allow-custom-entity
              @value-changed="${(e) => this._fireConfig({ ...this._config, clear_weather_aqi_entity: e.detail.value || undefined })}"
            ></ha-entity-picker>
          </div>
          <!-- Extra values: any entity (#263) -->
          <div class="form-section-title" style="font-size:0.78rem;opacity:0.6;padding:4px 0 2px;letter-spacing:0.04em;text-transform:uppercase;">${this._t("clear_weather_extra_title")}</div>
          ${this._weatherExtraList().map((it, i) => html`
          <div class="form-row">
            <ha-entity-picker .hass="${this._hass}" .value="${it.entity || ''}" .label="${this._t('clear_weather_extra_entity')}" allow-custom-entity
              @value-changed="${(e) => this._weatherExtraChanged(i, { entity: e.detail.value })}"
            ></ha-entity-picker>
            <div style="display:flex;gap:8px;align-items:center;margin-top:6px;">
              <ha-icon-picker style="flex:1;min-width:0;" .label="${this._t('clear_weather_extra_icon')}" .value="${it.icon || ''}"
                @value-changed="${(e) => this._weatherExtraChanged(i, { icon: e.detail.value })}"
              ></ha-icon-picker>
              <ha-input style="flex:1;min-width:0;" .label="${this._t('clear_weather_extra_name')}" .value="${it.name || ''}"
                @change="${(e) => this._weatherExtraChanged(i, { name: e.target.value.trim() })}"
              ></ha-input>
              <button style="font-size:1rem;opacity:0.7;background:none;border:none;cursor:pointer;color:inherit;padding:6px;"
                title="${this._t('delete')}" aria-label="${this._t('delete')}"
                @click="${() => this._weatherExtraRemove(i)}">✕</button>
            </div>
          </div>`)}
          <div class="form-row">
            <button class="btn-add-alert" @click="${() => this._weatherExtraAdd()}">+ ${this._t("clear_weather_extra_add")}</button>
          </div>
          ` : ''}
        ` : ''}

        <!-- Date toggle + position (only for clock/weather_clock/weather_forecast modes) -->
        ${(cfg.clear_display_mode === 'clock' || cfg.clear_display_mode === 'weather_clock' || cfg.clear_display_mode === 'weather_forecast') ? html`
          <div class="form-row">
            <div class="switch-row">
              <span class="switch-label">${this._t("clear_clock_show_date")}</span>
              <ha-switch
                .checked="${cfg.clear_clock_show_date !== false}"
                @change="${(e) => this._fireConfig({ ...this._config, clear_clock_show_date: e.target.checked })}"
              ></ha-switch>
            </div>
          </div>
          ${cfg.clear_clock_show_date !== false ? html`
          <div class="form-row">
            <div class="native-select-wrap">
              <label class="native-select-label">${this._t("clear_clock_date_label")}</label>
              <select class="native-select"
                @change="${(e) => this._fireConfig({ ...this._config, clear_clock_date_position: e.target.value })}"
              >
                <option value="below" ?selected="${(cfg.clear_clock_date_position || 'below') === 'below'}">${this._t("date_position_below")}</option>
                <option value="above" ?selected="${cfg.clear_clock_date_position === 'above'}">${this._t("date_position_above")}</option>
              </select>
            </div>
          </div>
          ` : ''}
          <div class="form-row">
            <div class="switch-row">
              <span class="switch-label">${this._t("clear_clock_12h")}</span>
              <ha-switch
                .checked="${!!cfg.clear_clock_12h}"
                @change="${(e) => this._fireConfig({ ...this._config, clear_clock_12h: e.target.checked })}"
              ></ha-switch>
            </div>
          </div>
          <div class="form-row">
            <div class="switch-row">
              <span class="switch-label">${this._t("clear_clock_show_seconds")}</span>
              <ha-switch
                .checked="${cfg.clear_clock_show_seconds !== false}"
                @change="${(e) => this._fireConfig({ ...this._config, clear_clock_show_seconds: e.target.checked })}"
              ></ha-switch>
            </div>
          </div>
          <div class="form-row">
            <ha-input
              type="number"
              min="1"
              max="4"
              step="0.1"
              .label="${this._t("clear_clock_size")}"
              .value="${cfg.clear_clock_size != null ? String(cfg.clear_clock_size) : '1'}"
              @change="${(e) => {
                const v = parseFloat(e.target.value);
                this._fireConfig({ ...this._config, clear_clock_size: (isNaN(v) || v <= 0 || v === 1) ? undefined : Math.min(v, 4) });
              }}"
            ></ha-input>
            <div class="helper-text">${this._t("clear_clock_size_help")}</div>
          </div>

        ` : ''}

        <!-- Clock style (only for clock mode) -->
        ${cfg.clear_display_mode === 'clock' ? html`
          <div class="form-row">
            <div class="native-select-wrap">
              <label class="native-select-label">${this._t("clear_clock_style_label")}</label>
              <select class="native-select"
                @change="${(e) => this._fireConfig({ ...this._config, clear_clock_style: e.target.value })}"
              >
                <option value="default" ?selected="${!cfg.clear_clock_style || cfg.clear_clock_style === 'default'}">${this._t("style_default")}</option>
                <option value="aurora"  ?selected="${cfg.clear_clock_style === 'aurora'}">${this._t("style_aurora")}</option>
                <option value="gold"    ?selected="${cfg.clear_clock_style === 'gold'}">${this._t("style_gold")}</option>
                <option value="matrix"  ?selected="${cfg.clear_clock_style === 'matrix'}">${this._t("style_matrix")}</option>
              </select>
            </div>
          </div>
          <!-- Clock color customization -->
          <div class="form-section-title" style="font-size:0.78rem;opacity:0.6;padding:4px 0 2px;letter-spacing:0.04em;text-transform:uppercase;">${this._t("clear_clock_colors_title")}</div>
          <div class="form-row" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
            <div style="display:flex;flex-direction:column;gap:4px;flex:1;min-width:120px;">
              <label style="font-size:0.78rem;opacity:0.7;">${this._t("clear_clock_color")}</label>
              <div style="display:flex;gap:8px;align-items:center;">
                <input type="color" .value="${cfg.clear_clock_color || '#dce8ff'}"
                  @input="${(e) => this._fireConfig({ ...this._config, clear_clock_color: e.target.value })}"
                  style="width:36px;height:28px;border:none;border-radius:6px;cursor:pointer;padding:2px;">
                ${cfg.clear_clock_color ? html`<button style="font-size:0.7rem;opacity:0.6;background:none;border:none;cursor:pointer;color:inherit;"
                  @click="${() => this._fireConfig({ ...this._config, clear_clock_color: undefined })}">✕</button>` : ""}
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;flex:1;min-width:120px;">
              <label style="font-size:0.78rem;opacity:0.7;">${this._t("clear_clock_date_color")}</label>
              <div style="display:flex;gap:8px;align-items:center;">
                <input type="color" .value="${cfg.clear_clock_date_color || '#94affe'}"
                  @input="${(e) => this._fireConfig({ ...this._config, clear_clock_date_color: e.target.value })}"
                  style="width:36px;height:28px;border:none;border-radius:6px;cursor:pointer;padding:2px;">
                ${cfg.clear_clock_date_color ? html`<button style="font-size:0.7rem;opacity:0.6;background:none;border:none;cursor:pointer;color:inherit;"
                  @click="${() => this._fireConfig({ ...this._config, clear_clock_date_color: undefined })}">✕</button>` : ""}
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;flex:1;min-width:120px;">
              <label style="font-size:0.78rem;opacity:0.7;">${this._t("clear_clock_background")}</label>
              <div style="display:flex;gap:8px;align-items:center;">
                <input type="color" .value="${cfg.clear_clock_background || '#060c1c'}"
                  @input="${(e) => this._fireConfig({ ...this._config, clear_clock_background: e.target.value })}"
                  style="width:36px;height:28px;border:none;border-radius:6px;cursor:pointer;padding:2px;">
                ${cfg.clear_clock_background ? html`<button style="font-size:0.7rem;opacity:0.6;background:none;border:none;cursor:pointer;color:inherit;"
                  @click="${() => this._fireConfig({ ...this._config, clear_clock_background: undefined })}">✕</button>` : ""}
              </div>
            </div>
          </div>
        ` : ''}

        <!-- Weather badge style (for weather/weather_clock/weather_forecast) -->
        ${(cfg.clear_display_mode === 'weather' || cfg.clear_display_mode === 'weather_clock' || cfg.clear_display_mode === 'weather_forecast') ? html`
          <div class="form-row">
            <div class="native-select-wrap">
              <label class="native-select-label">${this._t("clear_weather_style_label")}</label>
              <select class="native-select"
                @change="${(e) => this._fireConfig({ ...this._config, clear_weather_style: e.target.value })}"
              >
                <option value="default"  ?selected="${!cfg.clear_weather_style || cfg.clear_weather_style === 'default'}">${this._t("style_default")}</option>
                <option value="frosted"  ?selected="${cfg.clear_weather_style === 'frosted'}">${this._t("style_frosted")}</option>
                <option value="solid"    ?selected="${cfg.clear_weather_style === 'solid'}">${this._t("style_solid")}</option>
                <option value="minimal"  ?selected="${cfg.clear_weather_style === 'minimal'}">${this._t("style_minimal")}</option>
                <option value="stage"    ?selected="${cfg.clear_weather_style === 'stage'}">${this._t("style_stage")}</option>
                <option value="split" ?selected="${cfg.clear_weather_style === 'split'}">${this._t("style_split")}</option>
                <option value="cinematic" ?selected="${cfg.clear_weather_style === 'cinematic'}">${this._t("style_cinematic")}</option>
                <option value="wallpanel" ?selected="${cfg.clear_weather_style === 'wallpanel'}">${this._t("style_wallpanel")}</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-row-inline">
              <span>${this._t("clear_disable_animation")}</span>
              <ha-switch
                .checked="${!!cfg.clear_disable_animation}"
                @change="${(e) => this._fireConfig({ ...this._config, clear_disable_animation: e.target.checked || undefined })}"
              ></ha-switch>
            </div>
            <div class="helper-text">${this._t("clear_disable_animation_help")}</div>
          </div>
        ` : ''}

        <!-- Weather+Forecast alternation interval (only for weather_forecast mode) -->
        ${cfg.clear_display_mode === 'weather_forecast' ? html`
          <div class="form-row">
            <ha-input
              type="number"
              min="1"
              max="60"
              .label="${this._t("weather_forecast_interval")}"
              .value="${cfg.weather_forecast_interval != null ? String(cfg.weather_forecast_interval) : '5'}"
              @change="${(e) => {
                const v = parseInt(e.target.value, 10);
                this._fireConfig({ ...this._config, weather_forecast_interval: (isNaN(v) || v < 1) ? undefined : v });
              }}"
            ></ha-input>
          </div>
          <div class="helper-text">${this._t("weather_forecast_interval_help")}</div>
        ` : ''}

        <!-- Forecast rows (forecast / weather_forecast modes, #243) -->
        ${(cfg.clear_display_mode === 'forecast' || cfg.clear_display_mode === 'weather_forecast') ? html`
          <div class="form-row">
            <div class="switch-row">
              <span class="switch-label">${this._t("clear_forecast_show_date")}</span>
              <ha-switch
                .checked="${cfg.clear_forecast_show_date !== false}"
                @change="${(e) => this._fireConfig({ ...this._config, clear_forecast_show_date: e.target.checked ? undefined : false })}"
              ></ha-switch>
            </div>
          </div>
          <div class="form-row">
            <div class="switch-row">
              <span class="switch-label">${this._t("clear_forecast_show_rain")}</span>
              <ha-switch
                .checked="${cfg.clear_forecast_show_rain !== false}"
                @change="${(e) => this._fireConfig({ ...this._config, clear_forecast_show_rain: e.target.checked ? undefined : false })}"
              ></ha-switch>
            </div>
          </div>
        ` : ''}

        <!-- Show widget in alert cycle -->
        ${(cfg.clear_display_mode && cfg.clear_display_mode !== 'message') ? html`
        <div class="form-row toggle-row">
          <span class="toggle-label">${this._t("show_widget_in_cycle")}</span>
          <ha-switch
            ?checked="${!!cfg.show_widget_in_cycle}"
            @change="${(e) => this._fireConfig({ ...this._config, show_widget_in_cycle: e.target.checked })}"
          ></ha-switch>
        </div>` : ''}

        <!-- Message fields (only for message mode) -->
        ${(!cfg.clear_display_mode || cfg.clear_display_mode === 'message') ? html`
        <div class="form-row">
          <ha-input
            .label="${this._t("clear_message")}"
            .value="${cfg.clear_message || ""}"
            @change="${(e) => this._clearMessageChanged(e.target.value)}"
          ></ha-input>
        </div>
        <div class="form-row">
          <ha-input
            .label="${this._t("clear_badge_label")}"
            .value="${cfg.clear_badge_label || ""}"
            @change="${(e) => this._fireConfig({ ...this._config, clear_badge_label: e.target.value.trim() || undefined })}"
          ></ha-input>
        </div>
        <div class="form-row">
          <div class="atc-ff">
            <ha-switch
              ?checked="${!!cfg.clear_use_ha_icon}"
              @change="${(e) => this._clearUseHaIconToggled(e.target.checked)}"
            ></ha-switch>
          <span class="atc-ff-label">${this._t("use_ha_icon")}</span>
          </div>
          ${cfg.clear_use_ha_icon ? html`
            <ha-icon-picker
              .label="${this._t("clear_icon_label")}"
              .value="${cfg.clear_icon || ""}"
              @value-changed="${(e) => this._fireConfig({ ...this._config, clear_icon: e.detail.value || undefined })}"
            ></ha-icon-picker>
            <div class="icon-color-row">
              <input
                type="color"
                class="icon-color-swatch"
                .value="${this._cssColorToHex(cfg.clear_icon_color)}"
                @input="${(e) => this._fireConfig({ ...this._config, clear_icon_color: e.target.value || undefined })}"
                title="${this._t("clear_icon_color_label")}"
              />
              <ha-input
                .label="${this._t("clear_icon_color_label")}"
                .value="${cfg.clear_icon_color || ""}"
                placeholder="inherit"
                @change="${(e) => {
                  const v = e.target.value.trim() || undefined;
                  this._fireConfig({ ...this._config, clear_icon_color: v });
                }}"
              ></ha-input>
            </div>
            <div class="helper-text">${this._t("icon_color_help")}</div>
            <ha-input
              .label="${this._t("clear_icon_size_label")}"
              .value="${cfg.clear_icon_size || ""}"
              placeholder="1.6em"
              @change="${(e) => {
                const v = e.target.value.trim() || undefined;
                this._fireConfig({ ...this._config, clear_icon_size: v });
              }}"
            ></ha-input>
            <div class="helper-text">${this._t("icon_size_help")}</div>
          ` : ""}
        </div>
        <div class="form-row">
          ${this._renderThemeSelect("clear_theme", cfg.clear_theme || "success", (v) => this._clearThemeChanged(v), true)}
        </div>
        ` : ''}
        ${(cfg.show_when_clear || cfg.show_widget_in_cycle) ? html`
        ${this._renderCardActionConfig("clear_tap_action",        this._t("clear_tap_action_section"))}
        ${this._renderCardActionConfig("clear_double_tap_action", this._t("clear_double_tap_action_section"))}
        ${this._renderCardActionConfig("clear_hold_action",       this._t("clear_hold_action_section"))}
        ` : ''}
      ` : html`
        <div class="helper-text" style="margin-top:8px">${this._t("all_clear_disabled_help")}</div>
      `}
    `;
  }

  _renderOverlayTab() {
    const cfg = this._config;
    const pos = cfg.overlay_position || "top";
    const isToast = cfg.overlay_layout === "toast";
    return html`
      ${this._renderSectionHeader("tab_overlay")}
      <div class="tab-content">
        <div class="overlay-box ${cfg.overlay_mode ? "overlay-box--active" : ""}">
          <div class="overlay-box-header">
            <div class="overlay-box-icon">🔔</div>
            <div class="overlay-box-text">
              <div class="overlay-box-title">
                ${this._t("section_overlay")}
                <span class="overlay-box-badge">NEW</span>
              </div>
              <div class="overlay-box-desc">${this._t("overlay_mode_help")}</div>
            </div>
            <ha-switch
              ?checked="${!!cfg.overlay_mode}"
              @change="${(e) => this._fireConfig({ ...this._config, overlay_mode: e.target.checked })}"
            ></ha-switch>
          </div>
          ${cfg.overlay_mode ? html`
          <div class="overlay-preview-wrap">
            <div class="overlay-preview-toast">
              <span style="font-size:22px">🚨</span>
              <div style="flex:1;min-width:0">
                <div class="overlay-preview-badge">CRITICAL</div>
                <div class="overlay-preview-msg">${this._t("overlay_mode")}</div>
              </div>
              <span style="opacity:.5;font-size:14px">✕</span>
            </div>
          </div>
          <div class="overlay-how-it-works">💡 ${this._t("overlay_how_works")}</div>
          <div class="overlay-controls">
            <div class="native-select-wrap">
              <label class="native-select-label">${this._t("overlay_layout")}</label>
              <select class="native-select"
                @change="${(e) => this._fireConfig({ ...this._config, overlay_layout: e.target.value === "toast" ? "toast" : undefined })}"
              >
                <option value="banner" ?selected="${!isToast}">${this._t("overlay_layout_banner")}</option>
                <option value="toast"  ?selected="${isToast}">${this._t("overlay_layout_toast")}</option>
              </select>
            </div>
            <div class="helper-text">${this._t("overlay_layout_help")}</div>
            <div class="native-select-wrap">
              <label class="native-select-label">${this._t("overlay_position")}</label>
              <select class="native-select"
                @change="${(e) => this._fireConfig({ ...this._config, overlay_position: e.target.value })}"
              >
                ${[["top-left", "overlay_pos_top_left"], ["top", "overlay_pos_top"], ["top-right", "overlay_pos_top_right"],
                   ["center", "overlay_pos_center"],
                   ["bottom-left", "overlay_pos_bottom_left"], ["bottom", "overlay_pos_bottom"], ["bottom-right", "overlay_pos_bottom_right"]].map(([v, k]) => html`
                  <option value="${v}" ?selected="${pos === v}">${this._t(k)}</option>
                `)}
              </select>
            </div>
            <ha-input
              type="number"
              .label="${this._t("overlay_duration")}"
              .value="${cfg.overlay_duration != null ? String(cfg.overlay_duration) : "8"}"
              min="0" max="60" placeholder="8"
              @change="${(e) => {
                const v = parseInt(e.target.value);
                this._fireConfig({ ...this._config, overlay_duration: (isNaN(v) || v < 0) ? 8 : v });
              }}"
            ></ha-input>
            <div class="helper-text">${this._t("overlay_duration_help")}</div>
            <div class="native-select-wrap" style="margin-top:8px">
              <label class="native-select-label">${this._t("overlay_scale")}</label>
              <select class="native-select"
                @change="${(e) => this._fireConfig({ ...this._config, overlay_scale: parseFloat(e.target.value) || undefined })}"
              >
                ${[["1", "1×"], ["1.5", "1.5×"], ["2", "2×"], ["3", "3×"]].map(([v, l]) => html`
                  <option value="${v}" ?selected="${String(cfg.overlay_scale || 1) === v}">${l}</option>
                `)}
              </select>
            </div>
            <div class="helper-text">${this._t("overlay_scale_help")}</div>
            <ha-input
              type="number"
              .label="${this._t("overlay_min_priority")}"
              .value="${cfg.overlay_min_priority != null ? String(cfg.overlay_min_priority) : ""}"
              min="1" max="4" placeholder="—"
              @change="${(e) => {
                const v = parseInt(e.target.value);
                this._fireConfig({ ...this._config, overlay_min_priority: (v >= 1 && v <= 4) ? v : undefined });
              }}"
            ></ha-input>
            <div class="helper-text">${this._t("overlay_min_priority_help")}</div>

            <div style="display:flex;align-items:center;gap:12px;margin-top:14px">
              <div style="flex:1;min-width:0">
                <div style="font-weight:500">${this._t("overlay_dismissible")}</div>
                <div class="helper-text">${this._t("overlay_dismissible_help")}</div>
              </div>
              <ha-switch
                ?checked="${cfg.overlay_dismissible !== false}"
                @change="${(e) => this._fireConfig({ ...this._config, overlay_dismissible: e.target.checked ? undefined : false })}"
              ></ha-switch>
            </div>

            <div style="display:flex;align-items:center;gap:12px;margin-top:10px">
              <div style="flex:1;min-width:0">
                <div style="font-weight:500">${this._t("overlay_rotation")}</div>
                <div class="helper-text">${this._t("overlay_rotation_help")}</div>
              </div>
              <ha-switch
                ?checked="${!!cfg.overlay_rotation}"
                @change="${(e) => this._fireConfig({ ...this._config, overlay_rotation: e.target.checked || undefined,
                  overlay_stack: e.target.checked ? undefined : this._config.overlay_stack })}"
              ></ha-switch>
            </div>

            ${cfg.overlay_rotation ? html`
              <ha-input
                type="number"
                .label="${this._t("overlay_rotation_interval")}"
                .value="${cfg.overlay_rotation_interval != null ? String(cfg.overlay_rotation_interval) : "5"}"
                min="1" max="60" placeholder="5"
                @change="${(e) => {
                  const v = parseInt(e.target.value);
                  this._fireConfig({ ...this._config, overlay_rotation_interval: (isNaN(v) || v < 1) ? undefined : v });
                }}"
              ></ha-input>
              <div class="helper-text">${this._t("overlay_rotation_interval_help")}</div>
            ` : ""}

            <div style="display:flex;align-items:center;gap:12px;margin-top:10px">
              <div style="flex:1;min-width:0">
                <div style="font-weight:500">${this._t("overlay_stack")}</div>
                <div class="helper-text">${this._t("overlay_stack_help")}</div>
              </div>
              <ha-switch
                ?checked="${!!cfg.overlay_stack}"
                @change="${(e) => this._fireConfig({ ...this._config, overlay_stack: e.target.checked || undefined,
                  overlay_rotation: e.target.checked ? undefined : this._config.overlay_rotation })}"
              ></ha-switch>
            </div>
            ${cfg.overlay_stack ? html`
              <ha-input
                type="number"
                .label="${this._t("overlay_stack_max")}"
                .value="${cfg.overlay_stack_max != null ? String(cfg.overlay_stack_max) : "3"}"
                min="1" max="6" placeholder="3"
                @change="${(e) => {
                  const v = parseInt(e.target.value);
                  this._fireConfig({ ...this._config, overlay_stack_max: (v >= 1 && v <= 6 && v !== 3) ? v : undefined });
                }}"
              ></ha-input>
            ` : ""}

            <div style="display:flex;align-items:center;gap:12px;margin-top:10px">
              <div style="flex:1;min-width:0">
                <div style="font-weight:500">${this._t("overlay_tap_action")}</div>
                <div class="helper-text">${this._t("overlay_tap_action_help")}</div>
              </div>
              <ha-switch
                ?checked="${!!cfg.overlay_tap_action}"
                @change="${(e) => this._fireConfig({ ...this._config, overlay_tap_action: e.target.checked || undefined })}"
              ></ha-switch>
            </div>

            <div class="section-divider">${this._t("overlay_appearance")}</div>
            <div style="display:flex;align-items:center;gap:12px">
              <div style="flex:1;min-width:0">
                <div style="font-weight:500">${this._t("overlay_ha_theme")}</div>
                <div class="helper-text">${this._t("overlay_ha_theme_help")}</div>
              </div>
              <ha-switch
                ?checked="${!!cfg.overlay_ha_theme}"
                @change="${(e) => this._fireConfig({ ...this._config, overlay_ha_theme: e.target.checked || undefined })}"
              ></ha-switch>
            </div>
            ${[["overlay_width", isToast ? "410" : "520"], ["overlay_height", isToast ? "70" : "auto"], ["overlay_margin", "16"],
               ["overlay_padding", isToast ? "8 12" : "12 16"], ["overlay_border_radius", "12"]].map(([k, ph]) => html`
              <ha-input
                .label="${this._t(k)}"
                .value="${cfg[k] != null ? String(cfg[k]) : ""}"
                placeholder="${ph}"
                @change="${(e) => this._fireConfig({ ...this._config, [k]: String(e.target.value || "").trim() || undefined })}"
              ></ha-input>
            `)}
            <div class="helper-text">${this._t("overlay_size_help")}</div>
            <ha-input
              type="number"
              .label="${this._t("overlay_opacity")}"
              .value="${cfg.overlay_opacity != null ? String(Math.round(cfg.overlay_opacity > 1 ? cfg.overlay_opacity : cfg.overlay_opacity * 100)) : ""}"
              min="5" max="100" placeholder="100"
              @change="${(e) => {
                const v = parseInt(e.target.value);
                this._fireConfig({ ...this._config, overlay_opacity: (v >= 5 && v < 100) ? v / 100 : undefined });
              }}"
            ></ha-input>
            <div class="helper-text">${this._t("overlay_opacity_help")}</div>
          </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  _renderAlertsTab() {
    const alerts = this._config.alerts || [];

    return html`
      ${this._renderSectionHeader("tab_alerts")}
      <div class="alerts-header">
        <span>${this._t("alerts_list")}</span>
        <span class="alerts-count">${alerts.length} ${alerts.length === 1 ? "item" : "items"}</span>
      </div>

      ${alerts.length === 0
        ? html`<div class="empty-alerts">${this._t("no_alerts")}</div>`
        : alerts.map((alert, index) => this._renderAlertItem(alert, index))}

      ${this._renderAlertEditPanel()}

      <div class="add-alert-row">
        <button class="btn-add-alert" @click="${() => this._addAlert()}">
          + ${this._t("add_alert")}
        </button>
        <div class="native-select-wrap add-alert-template-wrap ${this._templatesHintSeen ? '' : 'tpl-hint-glow'}">
          <select class="native-select" .value="${''}"
            @focus="${() => this._markTemplateHintSeen()}"
            @change="${(e) => { this._addFromTemplate(e.target.value); e.target.value = ''; }}"
          >
            <option value="">${this._t("add_from_template")}</option>
            ${Object.entries(ALERT_TEMPLATES).map(([key, t]) => {
              const lang = this._lang || 'en';
              const name = t.nameByLang[lang] || t.nameByLang.en;
              const desc = t.descByLang[lang] || t.descByLang.en;
              return html`<option value="${key}">${t.icon} ${name} — ${desc}</option>`;
            })}
          </select>
        </div>
      </div>

      <div class="test-mode-box${this._config.test_mode ? " test-mode-box--active" : ""}">
        <div class="test-mode-box-header">
          <span class="test-mode-box-icon">🧪</span>
          <div class="test-mode-box-text">
            <div class="test-mode-box-title">${this._t("test_mode")}</div>
            <div class="test-mode-box-desc">${this._t("test_mode_desc")}</div>
          </div>
          <ha-switch
            .checked="${!!this._config.test_mode}"
            @change="${(e) => this._fireConfig({ ...this._config, test_mode: e.target.checked || undefined })}"
          ></ha-switch>
        </div>
        ${this._config.test_mode ? html`
          <div class="test-mode-box-warning">⚠ ${this._t("test_mode_warning")}</div>
        ` : ""}
      </div>
    `;
  }

  _renderAlertItem(alert, index) {
    const isEditing = this._editingIndex === index;
    const prio = alert.priority || 1;
    const rawIcon = alert.icon || (THEME_META[alert.theme] || {}).icon || "🔔";
    const icon = (rawIcon && /^[\w-]+:/.test(rawIcon))
      ? html`<ha-icon icon="${rawIcon}" style="--mdc-icon-size:1.2em;vertical-align:middle;"></ha-icon>`
      : rawIcon;
    const entityLabel = alert.entity_filter
      ? `[${this._t("entity_filter")}: "${alert.entity_filter}"]`
      : alert.device_class
      ? `[${this._t("device_class")}: "${_atcAsList(alert.device_class).join(", ")}"]`
      : alert.entity || (this._lang === "it" ? "(non impostato)" : "(not set)");
    const msgSnippet = alert.message
      ? alert.message.length > 40
        ? alert.message.substring(0, 40) + "…"
        : alert.message
      : "";

    const total = (this._config.alerts || []).length;
    const disabled = alert.enabled === false;
    return html`
      <div class="${`alert-item${isEditing ? " is-editing" : ""}${disabled ? " alert-item--disabled" : ""}`}"
           @click="${() => this._editAlert(index)}">
        <div class="alert-move-col">
          <button
            class="btn-move-inline"
            title="${this._t("move_up")}"
            ?disabled="${index === 0}"
            @click="${(e) => { e.stopPropagation(); this._moveAlertUp(index); }}"
          >▲</button>
          <button
            class="btn-move-inline"
            title="${this._t("move_down")}"
            ?disabled="${index === total - 1}"
            @click="${(e) => { e.stopPropagation(); this._moveAlertDown(index); }}"
          >▼</button>
        </div>
        <span class="alert-icon-badge">${icon}</span>
        <div class="alert-summary-text">
          <div class="alert-entity-label">${this._t("alert_num")} ${index + 1}: ${alert.name || entityLabel}</div>
          ${!alert.name && msgSnippet ? html`<div class="alert-msg-label">${msgSnippet}</div>` : ""}
          ${alert.name ? html`<div class="alert-msg-label">${entityLabel}</div>` : ""}
        </div>
        ${disabled ? html`<span class="alert-off-badge">${this._t("alert_disabled")}</span>` : ""}
        <span class="alert-prio-badge prio-${prio}">P${prio}</span>
        <div class="alert-actions">
          <span class="alert-expand-indicator"></span>
          <button
            class="btn-icon"
            title="${disabled ? this._t("enable_alert") : this._t("disable_alert")}"
            @click="${(e) => { e.stopPropagation(); this._toggleAlertEnabled(index); }}"
          >${disabled ? "🚫" : "👁"}</button>
          <button
            class="btn-icon"
            title="${this._t("duplicate_alert")}"
            @click="${(e) => { e.stopPropagation(); this._duplicateAlert(index); }}"
          >⧉</button>
          <button
            class="btn-icon btn-delete"
            title="${this._t("delete")}"
            @click="${(e) => { e.stopPropagation(); this._deleteAlert(index); }}"
          >
            🗑 ${this._t("delete")}
          </button>
        </div>
      </div>
    `;
  }

  // Renders the full edit form for the currently selected alert (_editingIndex).
  // This lives OUTSIDE the alert list — completely immune to list re-renders.
  _renderAlertEditPanel() {
    const index = this._editingIndex;
    const alerts = this._config.alerts || [];
    if (index < 0 || index >= alerts.length) return "";
    const alert = alerts[index];
    return html`
      <div class="alert-edit-panel">
        <div class="alert-edit-panel-header">
          <span>${this._t("alert_num")} ${index + 1}</span>
          <button class="btn-icon alert-edit-close" @click="${() => { this._editingIndex = -1; }}">✕</button>
        </div>
        <div class="alert-form">

                <!-- ── TEMA + PRIORITÀ (in cima per anteprima immediata) ─── -->
                <div class="theme-priority-row">
                  <div class="theme-priority-theme">
                    ${this._renderThemeSelect(
                      "alert_theme",
                      alert.theme || this._pickDefaultTheme(alert.entity),
                      (v) => this._alertThemeChanged(v, index),
                      false,
                      this._isTimerLike(alert.entity) || (alert.entity_filter || "").startsWith("timer.")
                    )}
                  </div>
                  <div class="theme-priority-priority">
                    <!-- native select: HA's ha-select no longer takes mwc-list-item options (#258) -->
                    <div class="native-select-wrap">
                      <label class="native-select-label">${this._t("alert_priority")}</label>
                      <select class="native-select"
                        @change="${(e) => this._alertPriorityChanged(e.target.value, index)}"
                      >
                        ${[1, 2, 3, 4].map((p) => html`
                          <option value="${String(p)}" ?selected="${Number(alert.priority || 1) === p}">${this._t("priority_" + p)}</option>
                        `)}
                      </select>
                    </div>
                  </div>
                </div>
                ${this._isTimerLike(alert.entity) ? html`
                  <div class="helper-text">${this._t("timer_placeholder_hint")}</div>
                ` : ""}

                <!-- ── NOME / ETICHETTA (editor only) ───────────────────── -->
                <ha-input
                  .label="${this._t("alert_name")}"
                  .value="${alert.name || ""}"
                  .placeholder="${this._t("alert_name_placeholder")}"
                  @change="${(e) => this._updateAlert(index, { name: e.target.value.trim() || undefined })}"
                ></ha-input>
                <div class="helper-text">${this._t("alert_name_help")}</div>

                <!-- ── SELETTORE MODALITÀ ────────────────────────────────── -->
                ${(() => {
                  const mode = this._getAlertMode(index, alert);
                  return html`
                  <div class="alert-mode-selector">
                    <button class="alert-mode-btn ${mode === "entity" ? "active" : ""}" @click="${() => {
                      const next = new Set(this._alertModeFilter);
                      next.delete(index);
                      this._alertModeFilter = next;
                      this._updateAlert(index, { entity_filter: undefined, device_class: undefined, label_filter: undefined, label_filter_exclude: undefined, area_filter: undefined, entity_filter_exclude: undefined });
                    }}">${this._t("mode_entity")}</button>
                    <button class="alert-mode-btn ${mode === "filter" ? "active" : ""}" @click="${() => {
                      const next = new Set(this._alertModeFilter);
                      next.add(index);
                      this._alertModeFilter = next;
                      this._updateAlert(index, { entity: undefined });
                    }}">${this._t("mode_filter")}</button>
                  </div>
                  <div class="helper-text" style="margin-top:-4px;margin-bottom:4px">
                    ${mode === "entity" ? this._t("mode_entity_help") : this._t("mode_filter_help")}
                  </div>

                  ${mode === "entity" ? html`
                    <!-- ── MODALITÀ SINGOLA ENTITÀ ───────────────────────── -->
                    <ha-entity-picker
                      .label="${this._t("alert_entity")}"
                      .hass="${this._hass}"
                      .value="${alert.entity || ""}"
                      allow-custom-entity
                      @value-changed="${(e) => this._alertEntityChanged(e.detail.value, index)}"
                    ></ha-entity-picker>
                    <div>
                      <ha-input
                        .label="${this._t("alert_attribute")}"
                        .value="${alert.attribute || ""}"
                        @change="${(e) => this._alertAttributeChanged(e.target.value, index)}"
                      ></ha-input>
                      <div class="helper-text">${this._t("alert_attribute_help")}</div>
                    </div>
                  ` : html`
                    <!-- ── MODALITÀ FILTRO MULTI-ENTITÀ ──────────────────── -->
                  `}
                  `;
                })()}

                <!-- Entity filter (text) — visible only in filter mode; hidden when device_class is set -->
                ${this._getAlertMode(index, alert) === "filter" && !alert.device_class ? html`<div>
                  <ha-input
                    .label="${this._t("entity_filter")}"
                    .value="${alert.entity_filter || ""}"
                    @change="${(e) => {
                      if (e.target.value) {
                        const next = new Set(this._filterPreviewOpen);
                        next.add(index);
                        this._filterPreviewOpen = next;
                      }
                      this._alertFilterChanged(e.target.value, index);
                    }}"
                  ></ha-input>
                  <div class="helper-text">
                    ${alert.entity_filter && this._hass ? (() => {
                      const matchFn = this._buildFilterMatcher(alert.entity_filter);
                      const excluded = new Set(alert.entity_filter_exclude || []);
                      const labelFilter = alert.label_filter ? (Array.isArray(alert.label_filter) ? alert.label_filter : [alert.label_filter]) : null;
                      const areaFilter  = alert.area_filter  ? (Array.isArray(alert.area_filter)  ? alert.area_filter  : [alert.area_filter])  : null;
                      const allMatched = Object.entries(this._hass.states).filter(([id, s]) => {
                        if (!matchFn(id) && !matchFn(s.attributes.friendly_name || "")) return false;
                        if (_atcLabelExcluded(this._hass, alert, id)) return false;
                        if (labelFilter) {
                          const entityLabels = this._hass.entities?.[id]?.labels || [];
                          if (!labelFilter.some(l => entityLabels.includes(l))) return false;
                        }
                        if (areaFilter) {
                          const meta = this._hass.entities?.[id];
                          const entityArea = meta?.area_id;
                          const deviceArea = meta?.device_id ? this._hass.devices?.[meta.device_id]?.area_id : null;
                          if (!areaFilter.some(a => a === entityArea || a === deviceArea)) return false;
                        }
                        return true;
                      });
                      const activeCount = allMatched.filter(([id]) => !excluded.has(id)).length;
                      const excludedCount = excluded.size;
                      const previewOpen = this._filterPreviewOpen.has(index);
                      return allMatched.length === 0
                        ? html`<span style="color:var(--error-color,#db4437)">${this._t("entity_filter_zero")}</span>`
                        : html`
                          <button class="filter-count-btn" @click="${() => {
                            const next = new Set(this._filterPreviewOpen);
                            if (next.has(index)) next.delete(index); else next.add(index);
                            this._filterPreviewOpen = next;
                            this.requestUpdate();
                          }}">
                            <span style="color:var(--success-color,#43a047)"><b>${activeCount}</b> ${this._t("entity_filter_count")}</span>
                            ${excludedCount ? html`<span style="color:var(--error-color,#db4437);margin-left:4px">(${excludedCount} ${this._t("entity_filter_excluded")})</span>` : ""}
                            <span class="filter-count-chevron">${previewOpen ? "▲" : "▼"}</span>
                          </button>
                          ${previewOpen ? html`
                            <div class="filter-entity-list">
                              <div class="filter-entity-tip">${this._t("entity_filter_exclude_tip")}</div>
                              <button class="filter-invert-btn" @click="${() => {
                                const newExcluded = allMatched.filter(([id]) => !excluded.has(id)).map(([id]) => id);
                                this._updateAlert(index, { entity_filter_exclude: newExcluded.length ? newExcluded : undefined });
                              }}">⇄ ${this._t("entity_filter_invert")}</button>
                              ${allMatched.map(([id, s]) => {
                                const isExcluded = excluded.has(id);
                                return html`
                                  <div class="filter-entity-row ${isExcluded ? "filter-entity-excluded" : ""}"
                                    @click="${() => this._toggleFilterExclude(index, id)}">
                                    <span class="filter-entity-toggle">${isExcluded ? "✗" : "✓"}</span>
                                    <span class="filter-entity-name">${s.attributes.friendly_name || id}</span>
                                    <span class="filter-entity-id">${id}</span>
                                    <span class="filter-entity-state">${s.state}</span>
                                  </div>
                                `;
                              })}
                            </div>
                          ` : ""}
                        `;
                    })() : this._t("entity_filter_help")}
                  </div>
                </div>` : ""}

                <!-- Device class filter — visible only in filter mode, hidden when entity_filter is set -->
                ${this._getAlertMode(index, alert) === "filter" && !alert.entity_filter ? html`<div>
                  <div class="native-select-wrap">
                    <label class="native-select-label">${this._t("device_class")}</label>
                    <select class="native-select" .value="${""}" @change="${(e) => {
                      const v = e.target.value;
                      e.target.value = "";
                      if (!v) return;
                      const cur = _atcAsList(alert.device_class);
                      if (cur.includes(v)) return;
                      const list = [...cur, v];
                      const next = new Set(this._filterPreviewOpen);
                      next.add(`dc_${index}`);
                      this._filterPreviewOpen = next;
                      this._updateAlert(index, { device_class: list.length === 1 ? list[0] : list, entity: undefined });
                    }}">
                      <option value="" selected>${_atcAsList(alert.device_class).length ? "+" : "—"}</option>
                      ${this._hass ? [...new Set(Object.values(this._hass.states)
                          .map(s => s.attributes.device_class).filter(Boolean))].sort()
                        .filter(dc => !_atcAsList(alert.device_class).includes(dc))
                        .map(dc => html`<option value="${dc}">${dc}</option>`)
                      : ""}
                    </select>
                  </div>
                  ${_atcAsList(alert.device_class).length ? html`
                    <div class="atc-dc-chips">
                      ${_atcAsList(alert.device_class).map(dc => html`
                        <span class="atc-dc-chip">${dc}<button title="✕" @click="${() => {
                          const list = _atcAsList(alert.device_class).filter(x => x !== dc);
                          this._updateAlert(index, { device_class: list.length === 0 ? undefined : (list.length === 1 ? list[0] : list) });
                        }}">✕</button></span>`)}
                    </div>` : ""}
                  <div class="helper-text">
                    ${alert.device_class && this._hass ? (() => {
                      const excluded = new Set(alert.entity_filter_exclude || []);
                      const labelFilter = alert.label_filter ? (Array.isArray(alert.label_filter) ? alert.label_filter : [alert.label_filter]) : null;
                      const areaFilter  = alert.area_filter  ? (Array.isArray(alert.area_filter)  ? alert.area_filter  : [alert.area_filter])  : null;
                      const allMatched = Object.entries(this._hass.states).filter(([id, s]) => {
                        if (!_atcAsList(alert.device_class).includes(s.attributes.device_class)) return false;
                        if (_atcLabelExcluded(this._hass, alert, id)) return false;
                        if (labelFilter) {
                          const entityLabels = this._hass.entities?.[id]?.labels || [];
                          if (!labelFilter.some(l => entityLabels.includes(l))) return false;
                        }
                        if (areaFilter) {
                          const meta = this._hass.entities?.[id];
                          const entityArea = meta?.area_id;
                          const deviceArea = meta?.device_id ? this._hass.devices?.[meta.device_id]?.area_id : null;
                          if (!areaFilter.some(a => a === entityArea || a === deviceArea)) return false;
                        }
                        return true;
                      });
                      const activeCount = allMatched.filter(([id]) => !excluded.has(id)).length;
                      const excludedCount = excluded.size;
                      const previewKey = `dc_${index}`;
                      const previewOpen = this._filterPreviewOpen.has(previewKey);
                      return allMatched.length === 0
                        ? html`<span style="color:var(--error-color,#db4437)">${this._t("entity_filter_zero")}</span>`
                        : html`
                          <button class="filter-count-btn" @click="${() => {
                            const next = new Set(this._filterPreviewOpen);
                            if (next.has(previewKey)) next.delete(previewKey); else next.add(previewKey);
                            this._filterPreviewOpen = next;
                            this.requestUpdate();
                          }}">
                            <span style="color:var(--success-color,#43a047)"><b>${activeCount}</b> ${this._t("entity_filter_count")}</span>
                            ${excludedCount ? html`<span style="color:var(--error-color,#db4437);margin-left:4px">(${excludedCount} ${this._t("entity_filter_excluded")})</span>` : ""}
                            <span class="filter-count-chevron">${previewOpen ? "▲" : "▼"}</span>
                          </button>
                          ${previewOpen ? html`
                            <div class="filter-entity-list">
                              <div class="filter-entity-tip">${this._t("entity_filter_exclude_tip")}</div>
                              <button class="filter-invert-btn" @click="${() => {
                                const newExcluded = allMatched.filter(([id]) => !excluded.has(id)).map(([id]) => id);
                                this._updateAlert(index, { entity_filter_exclude: newExcluded.length ? newExcluded : undefined });
                              }}">⇄ ${this._t("entity_filter_invert")}</button>
                              ${allMatched.map(([id, s]) => {
                                const isExcluded = excluded.has(id);
                                return html`
                                  <div class="filter-entity-row ${isExcluded ? "filter-entity-excluded" : ""}"
                                    @click="${() => this._toggleFilterExclude(index, id)}">
                                    <span class="filter-entity-toggle">${isExcluded ? "✗" : "✓"}</span>
                                    <span class="filter-entity-name">${s.attributes.friendly_name || id}</span>
                                    <span class="filter-entity-id">${id}</span>
                                    <span class="filter-entity-state">${s.state}</span>
                                  </div>
                                `;
                              })}
                            </div>
                          ` : ""}
                        `;
                    })() : this._t("device_class_help")}
                  </div>
                </div>` : ""}

                <!-- Label filter — visible only in filter mode -->
                ${this._getAlertMode(index, alert) === "filter" ? html`
                <div>
                  <ha-selector
                    .hass="${this._hass}"
                    .selector="${{label: {multiple: true}}}"
                    .value="${Array.isArray(alert.label_filter) ? alert.label_filter : (alert.label_filter ? [alert.label_filter] : [])}"
                    .label="${this._t("label_filter")}"
                    @value-changed="${(e) => {
                      const v = e.detail.value;
                      this._updateAlert(index, { label_filter: v?.length ? v : undefined });
                    }}"
                  ></ha-selector>
                  <div class="helper-text">${this._t("label_filter_help")}</div>
                </div>

                <!-- Label exclude filter (#249) -->
                <div>
                  <ha-selector
                    .hass="${this._hass}"
                    .selector="${{label: {multiple: true}}}"
                    .value="${_atcAsList(alert.label_filter_exclude)}"
                    .label="${this._t("label_filter_exclude")}"
                    @value-changed="${(e) => {
                      const v = e.detail.value;
                      this._updateAlert(index, { label_filter_exclude: v?.length ? v : undefined });
                    }}"
                  ></ha-selector>
                  <div class="helper-text">${this._t("label_filter_exclude_help")}</div>
                </div>

                <!-- Area filter -->
                <div>
                  <ha-selector
                    .hass="${this._hass}"
                    .selector="${{area: {multiple: true}}}"
                    .value="${Array.isArray(alert.area_filter) ? alert.area_filter : (alert.area_filter ? [alert.area_filter] : [])}"
                    .label="${this._t("area_filter")}"
                    @value-changed="${(e) => {
                      const v = e.detail.value;
                      this._updateAlert(index, { area_filter: v?.length ? v : undefined });
                    }}"
                  ></ha-selector>
                  <div class="helper-text">${this._t("area_filter_help")}</div>
                </div>

                <!-- Attribute in filter mode -->
                <div>
                  <ha-input
                    .label="${this._t("alert_attribute")}"
                    .value="${alert.attribute || ""}"
                    @change="${(e) => this._alertAttributeChanged(e.target.value, index)}"
                  ></ha-input>
                  <div class="helper-text">${this._t("alert_attribute_help")}</div>
                </div>

                <!-- show_filter_name / show_filter_state toggles -->
                ${(alert.entity_filter || alert.device_class) ? html`
                  <div class="atc-ff">
                    <ha-switch
                      .checked="${alert.show_filter_name !== false}"
                      @change="${(e) => this._updateAlert(index, { show_filter_name: e.target.checked ? undefined : false })}"
                    ></ha-switch>
                  <span class="atc-ff-label">${this._t("show_filter_name")}</span>
                  </div>
                  <div class="atc-ff">
                    <ha-switch
                      .checked="${!!alert.show_filter_state}"
                      @change="${(e) => this._updateAlert(index, { show_filter_state: e.target.checked ? true : undefined })}"
                    ></ha-switch>
                  <span class="atc-ff-label">${this._t("show_filter_state")}</span>
                  </div>
                  ${alert.theme === "battery" ? html`
                    <div class="atc-ff">
                      <ha-switch
                        .checked="${!!alert.battery_trim_name}"
                        @change="${(e) => this._updateAlert(index, { battery_trim_name: e.target.checked ? true : undefined })}"
                      ></ha-switch>
                    <span class="atc-ff-label">${this._t("battery_trim_name")}</span>
                    </div>
                  ` : ""}
                ` : ""}
                ` : ""}

                <!-- ── MUSIC PLAYER OPTIONS ──────────────────────────────── -->
                ${alert.theme === 'music' ? html`
                  <div class="section-divider">🎵 ${this._t("music_player_controls")}</div>
                  <div>
                    <div class="atc-ff">
                      <ha-switch
                        .checked="${!!alert.show_player_controls}"
                        @change="${(e) => this._updateAlert(index, { show_player_controls: e.target.checked || undefined })}"
                      ></ha-switch>
                    <span class="atc-ff-label">${this._t("music_player_controls")}</span>
                    </div>
                    <div class="helper-text">${this._t("music_player_controls_help")}</div>
                  </div>
                  ${alert.show_player_controls ? html`
                    <div class="icon-color-row">
                      <input
                        type="color"
                        class="icon-color-swatch"
                        .value="${this._cssColorToHex(alert.music_player_color) || '#e040fb'}"
                        @input="${(e) => this._updateAlert(index, { music_player_color: e.target.value })}"
                        title="${this._t("music_player_color")}"
                      />
                      <ha-input
                        .label="${this._t("music_player_color")}"
                        .value="${alert.music_player_color || '#e040fb'}"
                        placeholder="#e040fb"
                        @change="${(e) => {
                          const v = e.target.value.trim() || undefined;
                          this._updateAlert(index, { music_player_color: v });
                        }}"
                      ></ha-input>
                    </div>
                  ` : ""}
                  <ha-input
                    .label="${this._t("badge_label")}"
                    .value="${alert.badge_label || ""}"
                    placeholder="NOW PLAYING"
                    @change="${(e) => this._updateAlert(index, { badge_label: e.target.value.trim() || undefined })}"
                  ></ha-input>
                  <div class="section-divider">${this._t("music_compact_layout")}</div>
                  <div>
                    <div class="atc-ff">
                      <ha-switch
                        .checked="${!!alert.music_compact_layout}"
                        @change="${(e) => this._updateAlert(index, { music_compact_layout: e.target.checked || undefined })}"
                      ></ha-switch>
                    <span class="atc-ff-label">${this._t("music_compact_layout")}</span>
                    </div>
                    ${alert.music_compact_layout ? html`
                    <div class="atc-ff">
                      <ha-switch
                        .checked="${alert.music_compact_show_badge !== false}"
                        @change="${(e) => this._updateAlert(index, { music_compact_show_badge: e.target.checked ? undefined : false })}"
                      ></ha-switch>
                    <span class="atc-ff-label">${this._t("music_compact_show_badge")}</span>
                    </div>` : ""}
                  </div>
                  <div class="section-divider">${this._t("music_player_controls")}</div>
                  <div>
                    <div class="atc-ff">
                      <ha-switch
                        .checked="${alert.music_show_art !== false}"
                        @change="${(e) => this._updateAlert(index, { music_show_art: e.target.checked ? undefined : false })}"
                      ></ha-switch>
                    <span class="atc-ff-label">${this._t("music_show_art")}</span>
                    </div>
                  </div>
                  <div>
                    <div class="atc-ff">
                      <ha-switch
                        .checked="${alert.music_show_title !== false}"
                        @change="${(e) => this._updateAlert(index, { music_show_title: e.target.checked ? undefined : false })}"
                      ></ha-switch>
                    <span class="atc-ff-label">${this._t("music_show_title")}</span>
                    </div>
                  </div>
                  <div>
                    <div class="atc-ff">
                      <ha-switch
                        .checked="${alert.music_show_artist !== false}"
                        @change="${(e) => this._updateAlert(index, { music_show_artist: e.target.checked ? undefined : false })}"
                      ></ha-switch>
                    <span class="atc-ff-label">${this._t("music_show_artist")}</span>
                    </div>
                  </div>
                  <div>
                    <div class="atc-ff">
                      <ha-switch
                        .checked="${alert.music_show_controls !== false}"
                        @change="${(e) => this._updateAlert(index, { music_show_controls: e.target.checked ? undefined : false })}"
                      ></ha-switch>
                    <span class="atc-ff-label">${this._t("music_show_controls")}</span>
                    </div>
                  </div>
                  <div>
                    <div class="atc-ff">
                      <ha-switch
                        .checked="${!!alert.music_show_power}"
                        @change="${(e) => this._updateAlert(index, { music_show_power: e.target.checked || undefined })}"
                      ></ha-switch>
                    <span class="atc-ff-label">${this._t("music_show_power")}</span>
                    </div>
                  </div>
                  <div>
                    <div class="atc-ff">
                      <ha-switch
                        .checked="${!!alert.music_show_player_picker}"
                        @change="${(e) => this._updateAlert(index, { music_show_player_picker: e.target.checked || undefined })}"
                      ></ha-switch>
                    <span class="atc-ff-label">${this._t("music_show_player_picker")}</span>
                    </div>
                  </div>
                ` : ""}

                <!-- Group settings — visible only for filter-mode alerts -->
                ${this._getAlertMode(index, alert) === "filter" ? html`
                <div class="section-divider">🗂️ ${this._t("group_section")}</div>
                <div class="form-row">
                  <div class="form-row-inline">
                    <span>${this._t("group")}</span>
                    <ha-switch
                      .checked="${!!alert.group}"
                      @change="${(e) => this._updateAlert(index, { group: e.target.checked || undefined })}"
                    ></ha-switch>
                  </div>
                </div>
                ${alert.group ? html`
                  <div class="form-row">
                    <ha-input
                      .label="${this._t("group_min")}"
                      .value="${alert.group_min != null ? String(alert.group_min) : ""}"
                      placeholder="3"
                      @change="${(e) => {
                        const v = parseInt(e.target.value, 10);
                        this._updateAlert(index, { group_min: (v >= 2 && !isNaN(v)) ? v : undefined });
                      }}"
                    ></ha-input>
                    <div class="helper-text">${this._t("group_min_help")}</div>
                  </div>
                  <div class="form-row">
                    <ha-input
                      .label="${this._t("group_message")}"
                      .value="${alert.group_message || ""}"
                      placeholder="{count} alerts active"
                      @change="${(e) => this._updateAlert(index, { group_message: e.target.value || undefined })}"
                    ></ha-input>
                    <div class="helper-text">${this._t("group_message_help")}</div>
                  </div>
                  <div class="form-row">
                    <ha-input
                      .label="${this._t("group_secondary_text")}"
                      .value="${alert.group_secondary_text || ""}"
                      placeholder="{names}"
                      @change="${(e) => this._updateAlert(index, { group_secondary_text: e.target.value || undefined })}"
                    ></ha-input>
                    <div class="helper-text">${this._t("group_secondary_text_help")}</div>
                  </div>
                  <div class="form-row">
                    <ha-input
                      .label="${this._t("group_expanded_message")}"
                      .value="${alert.group_expanded_message || ""}"
                      placeholder="{name}: {state}%"
                      @change="${(e) => this._updateAlert(index, { group_expanded_message: e.target.value || undefined })}"
                    ></ha-input>
                    <div class="helper-text">${this._t("group_expanded_message_help")}</div>
                  </div>
                  ${this._renderActionConfig(alert, index, "group_tap_action",  this._t("group_tap_action_section"))}
                  ${this._renderActionConfig(alert, index, "group_hold_action", this._t("group_hold_action_section"))}
                ` : ""}
                ` : ""}

                <!-- ── 2. CONDIZIONE ──────────────────────────────────────── -->
                <div class="section-divider">⚡ ${this._t("conditions_section")}</div>

                <!-- on_change toggle — when active hides only the primary operator/state fields -->
                <div>
                  <div class="atc-ff">
                    <ha-switch
                      .checked="${!!alert.on_change}"
                      @change="${(e) => this._updateAlert(index, { on_change: e.target.checked || undefined })}"
                    ></ha-switch>
                  <span class="atc-ff-label">${this._t("on_change")}</span>
                  </div>
                  <div class="helper-text">${this._t("on_change_help")}</div>
                </div>
                ${!alert.on_change ? html`
                <!-- Primary condition: operator + value (hidden when on_change is active) -->
                <div class="form-row-2col">
                  <div class="native-select-wrap">
                    <label class="native-select-label">${this._t("alert_operator")}</label>
                    <select
                      class="native-select"
                      @change="${(e) => this._alertOperatorChanged(e.target.value, index)}"
                    >
                      ${[
                        ["=",           "op_eq"],
                        ["!=",          "op_ne"],
                        [">",           "op_gt"],
                        ["<",           "op_lt"],
                        [">=",          "op_gte"],
                        ["<=",          "op_lte"],
                        ["contains",     "op_contains"],
                        ["not_contains", "op_not_contains"],
                        ["older",        "op_older"],
                        ["newer",        "op_newer"],
                      ].map(([op, key]) => html`
                        <option value="${op}" ?selected="${(alert.operator || "=") === op}">
                          ${this._t(key)}
                        </option>
                      `)}
                    </select>
                  </div>
                  <div>
                    <ha-input
                      .label="${this._t("alert_state")}"
                      .value="${Array.isArray(alert.state) ? alert.state.join(", ") : (alert.state || "on")}"
                      @change="${(e) => this._alertStateChanged(e.target.value, index)}"
                    ></ha-input>
                    <div class="helper-text">${this._t("alert_state_help")}</div>
                    ${alert.entity && this._hass && this._hass.states[alert.entity]
                      ? (() => {
                          const es = this._hass.states[alert.entity];
                          const attrVal = alert.attribute
                            ? es.attributes[alert.attribute]
                            : undefined;
                          const displayVal = alert.attribute
                            ? (attrVal !== undefined ? String(attrVal) : null)
                            : es.state;
                          return displayVal !== null
                            ? html`<div class="helper-text current-state-hint">
                                ${this._t("current_state")}${alert.attribute ? html` <em>(${alert.attribute})</em>` : ""}: <strong>"${displayVal}"</strong>
                              </div>`
                            : html`<div class="helper-text current-state-hint" style="color:var(--error-color,#f44336)">
                                attribute <strong>"${alert.attribute}"</strong> not found
                              </div>`;
                        })()
                      : ""}
                  </div>
                </div>

                ` : ""} <!-- end !alert.on_change primary condition -->

                <!-- Extra AND/OR conditions: always visible (work with both on_change and normal mode) -->
                <div class="form-row">
                  <div class="native-select-wrap">
                    <label class="native-select-label">${this._t("conditions_logic")}</label>
                    <select
                      class="native-select"
                      @change="${(e) => this._updateAlert(index, { conditions_logic: e.target.value })}"
                    >
                      <option value="and" ?selected="${(alert.conditions_logic || "and") === "and"}">${this._t("logic_and")}</option>
                      <option value="or"  ?selected="${alert.conditions_logic === "or"}">${this._t("logic_or")}</option>
                    </select>
                  </div>
                </div>
                ${(alert.conditions || []).map((cond, ci) => html`
                  <div class="extra-row">
                    <div class="extra-row-header">
                      <span class="extra-row-label">⚙ ${this._t("condition_entity")} ${ci + 1}</span>
                      <button class="btn-delete-small" @click="${() => this._deleteCondition(index, ci)}">
                        🗑 ${this._t("delete_item")}
                      </button>
                    </div>
                    <ha-entity-picker
                      .label="${this._t("condition_entity")}"
                      .hass="${this._hass}"
                      .value="${cond.entity || ""}"
                      allow-custom-entity
                      @value-changed="${(e) => this._updateCondition(index, ci, { entity: e.detail.value })}"
                    ></ha-entity-picker>
                    <ha-input
                      .label="${this._t("condition_attribute")}"
                      .value="${cond.attribute || ""}"
                      @change="${(e) => this._updateCondition(index, ci, { attribute: e.target.value || undefined })}"
                    ></ha-input>
                    <div class="form-row-2col">
                      <div class="native-select-wrap">
                        <label class="native-select-label">${this._t("alert_operator")}</label>
                        <select
                          class="native-select"
                          @change="${(e) => this._updateCondition(index, ci, { operator: e.target.value })}"
                        >
                          ${[["=","op_eq"],["!=","op_ne"],[">","op_gt"],["<","op_lt"],[">=","op_gte"],["<=","op_lte"],["contains","op_contains"],["not_contains","op_not_contains"],["older","op_older"],["newer","op_newer"]].map(([op, key]) => html`
                            <option value="${op}" ?selected="${(cond.operator || "=") === op}">${this._t(key)}</option>
                          `)}
                        </select>
                      </div>
                      <ha-input
                        .label="${this._t("alert_state")}"
                        .value="${cond.state || "on"}"
                        @change="${(e) => this._updateCondition(index, ci, { state: e.target.value.trim() })}"
                      ></ha-input>
                    </div>
                  </div>
                `)}
                <button class="btn-add-small" @click="${() => this._addCondition(index)}">
                  + ${this._t("add_condition")}
                </button>
                <!-- ── TRIGGER DELAY + AUTO-DISMISS ─────────────────────── -->
                <div class="section-divider">⏱ ${this._t("auto_dismiss_section")}</div>

                <div>
                  <ha-input
                    type="number"
                    .label="${this._t("trigger_delay")}"
                    .value="${alert.trigger_delay != null ? String(alert.trigger_delay) : ""}"
                    placeholder=""
                    min="1"
                    @change="${(e) => {
                      const v = parseInt(e.target.value, 10);
                      this._updateAlert(index, { trigger_delay: v > 0 ? v : undefined });
                    }}"
                  ></ha-input>
                  <div class="helper-text">${this._t("trigger_delay_help")}</div>
                </div>

                <div>
                  <ha-input
                    type="number"
                    .label="${this._t("auto_dismiss_after")}"
                    .value="${alert.auto_dismiss_after != null ? String(alert.auto_dismiss_after) : ""}"
                    placeholder=""
                    min="1"
                    @change="${(e) => {
                      const v = parseInt(e.target.value, 10);
                      this._updateAlert(index, { auto_dismiss_after: v > 0 ? v : undefined });
                    }}"
                  ></ha-input>
                  <div class="helper-text">${this._t("auto_dismiss_after_help")}</div>
                </div>

                ${!(alert.theme === 'music' && alert.show_player_controls) ? html`

                <!-- ── 4. MESSAGGIO ──────────────────────────────────────── -->
                <div class="section-divider">💬 ${this._t("alert_message")}</div>

                <ha-input
                  .label="${this._t("alert_message")}"
                  .value="${alert.message || ""}"
                  @change="${(e) => this._alertMessageChanged(e.target.value, index)}"
                ></ha-input>
                <div class="helper-text">${this._t("alert_message_help")}</div>


                <!-- Icon override -->
                <div>
                  <div class="atc-ff">
                    <ha-switch
                      .checked="${!!alert.use_ha_icon}"
                      @change="${(e) => this._alertHaIconToggled(e.target.checked, index)}"
                    ></ha-switch>
                  <span class="atc-ff-label">${this._t("use_ha_icon")}</span>
                  </div>
                  <div class="atc-ff">
                    <ha-switch
                      .checked="${!!alert.use_entity_picture}"
                      @change="${(e) => this._updateAlert(index, { use_entity_picture: e.target.checked || undefined })}"
                    ></ha-switch>
                  <span class="atc-ff-label">${this._t("use_entity_picture")}</span>
                  </div>
                  <ha-input
                    .label="${this._t("icon_image")}"
                    .value="${alert.icon_image || ""}"
                    placeholder="/local/images/icon.png"
                    @change="${(e) => this._updateAlert(index, { icon_image: e.target.value.trim() || undefined })}"
                  ></ha-input>
                  <div class="helper-text">${this._t("icon_image_help")}</div>
                  ${(alert.icon_image || alert.use_entity_picture) ? html`
                    <ha-input
                      .label="${this._t("icon_size")}"
                      .value="${alert.icon_size || ""}"
                      placeholder="2rem"
                      @change="${(e) => {
                        const v = e.target.value.trim() || undefined;
                        this._updateAlert(index, { icon_size: v });
                      }}"
                    ></ha-input>
                    <div class="helper-text">${this._t("icon_size_help")}</div>
                  ` : ""}
                  ${alert.use_ha_icon ? html`
                      <ha-icon-picker
                        .label="${this._t("alert_icon")}"
                        .value="${alert.icon || ""}"
                        @value-changed="${(e) => this._alertIconChanged(e.detail.value, index)}"
                      ></ha-icon-picker>
                      ${(() => {
                        if (alert.icon) return "";
                        const stateObj = this._hass?.states?.[alert.entity];
                        if (!stateObj) return "";
                        return html`<div class="auto-icon-preview">
                          <ha-state-icon .hass="${this._hass}" .stateObj="${stateObj}"></ha-state-icon>
                          <span>${this._t("auto_icon_preview")}</span>
                        </div>`;
                      })()}
                      <div class="icon-color-row">
                        <input
                          type="color"
                          class="icon-color-swatch"
                          .value="${this._cssColorToHex(alert.icon_color)}"
                          @input="${(e) => this._updateAlert(index, { icon_color: e.target.value || undefined })}"
                          title="${this._t("icon_color")}"
                        />
                        <ha-input
                          .label="${this._t("icon_color")}"
                          .value="${alert.icon_color || ""}"
                          placeholder="inherit"
                          @change="${(e) => {
                            const v = e.target.value.trim() || undefined;
                            this._updateAlert(index, { icon_color: v });
                          }}"
                        ></ha-input>
                      </div>
                      <div class="helper-text">${this._t("icon_color_help")}</div>
                      <ha-input
                        .label="${this._t("icon_size")}"
                        .value="${alert.icon_size || ""}"
                        placeholder="1.6em"
                        @change="${(e) => {
                          const v = e.target.value.trim() || undefined;
                          this._updateAlert(index, { icon_size: v });
                        }}"
                      ></ha-input>
                      <div class="helper-text">${this._t("icon_size_help")}</div>
                      <div class="helper-text">${this._t("alert_icon_help")}</div>
                  ` : ""}
                  <div class="icon-color-row">
                    <input
                      type="color"
                      class="icon-color-swatch"
                      .value="${this._cssColorToHex(alert.color)}"
                      @input="${(e) => this._updateAlert(index, { color: e.target.value || undefined })}"
                      title="${this._t("accent_color")}"
                    />
                    <ha-input
                      .label="${this._t("accent_color")}"
                      .value="${alert.color || ""}"
                      placeholder="inherit"
                      @change="${(e) => {
                        const v = e.target.value.trim() || undefined;
                        this._updateAlert(index, { color: v });
                      }}"
                    ></ha-input>
                  </div>
                  <div class="helper-text">${this._t("accent_color_help")}</div>
                </div>

                <!-- Badge -->
                <div>
                  <div class="atc-ff">
                    <ha-switch
                      .checked="${alert.show_badge !== false}"
                      @change="${(e) => this._updateAlert(index, { show_badge: e.target.checked ? undefined : false })}"
                    ></ha-switch>
                  <span class="atc-ff-label">${this._t("show_badge")}</span>
                  </div>
                  ${alert.show_badge !== false ? html`
                    <ha-input
                      .label="${this._t("badge_label")}"
                      .value="${alert.badge_label || ""}"
                      .placeholder="${this._getDefaultBadgeLabel(alert)}"
                      @change="${(e) => this._updateAlert(index, { badge_label: e.target.value.trim() || undefined })}"
                    ></ha-input>
                    <div class="helper-text">${this._t("badge_label_help")}</div>
                  ` : ""}
                </div>

                <!-- ── 4. VALORI SECONDARI ────────────────────────────────── -->
                <div class="section-divider">📊 ${this._t("secondary_entity")}</div>

                <!-- Secondary entity — live value shown on card below message -->
                <div>
                  <ha-entity-picker
                    .label="${this._t("secondary_entity")}"
                    .hass="${this._hass}"
                    .value="${alert.secondary_entity || ""}"
                    allow-custom-entity
                    @value-changed="${(e) => this._updateAlert(index, { secondary_entity: e.detail.value || undefined })}"
                  ></ha-entity-picker>
                  <div class="helper-text">${this._t("secondary_entity_help")}</div>
                </div>
                ${alert.secondary_entity ? html`
                  <ha-input
                    .label="${this._t("secondary_attribute")}"
                    .value="${alert.secondary_attribute || ""}"
                    @change="${(e) => this._updateAlert(index, { secondary_attribute: e.target.value.trim() || undefined })}"
                  ></ha-input>
                  <div class="atc-ff">
                    <ha-switch
                      .checked="${!!alert.show_secondary_name}"
                      @change="${(e) => this._updateAlert(index, { show_secondary_name: e.target.checked ? true : undefined })}"
                    ></ha-switch>
                  <span class="atc-ff-label">${this._t("show_secondary_name")}</span>
                  </div>
                ` : ""}

                <!-- Secondary static text -->
                <div>
                  <ha-input
                    .label="${this._t("secondary_text")}"
                    .value="${alert.secondary_text || ""}"
                    @change="${(e) => this._updateAlert(index, { secondary_text: e.target.value || undefined })}"
                  ></ha-input>
                  <div class="helper-text">${this._t("secondary_text_help")}</div>
                </div>
                <div class="form-row">
                  <div class="native-select-wrap">
                    <label class="native-select-label">${this._t("secondary_value_align")}</label>
                    <select class="native-select"
                      @change="${(e) => {
                        const v = e.target.value;
                        this._updateAlert(index, { secondary_value_align: v === 'below' ? undefined : v });
                      }}"
                    >
                      ${["below","right"].map(opt => html`
                        <option value="${opt}" ?selected="${(alert.secondary_value_align || 'below') === opt}">${this._t("secondary_value_align_" + opt)}</option>
                      `)}
                    </select>
                  </div>
                </div>
                ` : ""}

                <!-- ── 5. OPZIONI ─────────────────────────────────────────── -->
                <div class="section-divider">⚙️ ${this._t("snooze_duration")}</div>

                <!-- Persistent alarm toggle -->
                <div class="form-row">
                  <div class="form-row-inline">
                    <span>${this._t("persistent")}</span>
                    <ha-switch
                      .checked="${!!alert.persistent}"
                      @change="${(e) => this._updateAlert(index, { persistent: e.target.checked || undefined })}"
                    ></ha-switch>
                  </div>
                </div>

                <!-- Overlay toggle — visible only when overlay_mode is enabled globally -->
                ${this._config?.overlay_mode ? html`
                <div class="form-row">
                  <div class="form-row-inline">
                    <span>${this._t("alert_overlay")}</span>
                    <ha-switch
                      .checked="${alert.overlay !== false}"
                      @change="${(e) => this._updateAlert(index, { overlay: e.target.checked ? undefined : false })}"
                    ></ha-switch>
                  </div>
                  <div class="helper-text">${this._t("alert_overlay_help")}</div>
                </div>
                ${alert.overlay !== false ? html`
                  <!-- Banner content (#257): source row and thumbnail -->
                  <div class="section-divider">🔔 ${this._t("overlay_alert_section")}</div>
                  ${[["overlay_source_name", "Mediarr · Plex", true], ["overlay_source_icon", "mdi:movie-open-outline", true],
                     ["overlay_source_logo", "/local/logo.png", true], ["overlay_thumbnail", "{{ state_attr('sensor.x', 'entity_picture') }}", true],
                     ["overlay_thumbnail_width", "auto", false], ["overlay_thumbnail_height", "54", false]].map(([k, ph, help]) => html`
                    <div class="form-row">
                      <ha-input
                        .label="${this._t(k)}"
                        .value="${alert[k] != null ? String(alert[k]) : ""}"
                        placeholder="${ph}"
                        @change="${(e) => this._updateAlert(index, { [k]: String(e.target.value || "").trim() || undefined })}"
                      ></ha-input>
                      ${help ? html`<div class="helper-text">${this._t(k + "_help")}</div>` : ""}
                    </div>
                  `)}
                ` : ""}
                ` : ""}
                <!-- Per-alert disable_animation toggle -->
                <div class="form-row">
                  <div class="form-row-inline">
                    <span>${this._t("disable_animation")}</span>
                    <ha-switch
                      .checked="${!!alert.disable_animation}"
                      @change="${(e) => this._updateAlert(index, { disable_animation: e.target.checked || undefined })}"
                    ></ha-switch>
                  </div>
                  <div class="helper-text">${this._t("disable_animation_alert_help")}</div>
                </div>
                <div class="helper-text">${this._t("persistent_help")}</div>

                <!-- Per-alert snooze duration override (hidden when persistent) -->
                ${alert.persistent ? "" : html`
                <div class="native-select-wrap">
                  <select class="native-select"
                    @change="${(e) => {
                      const v = e.target.value;
                      this._updateAlert(index, { snooze_duration: v === "__global__" ? undefined : v === "__menu__" ? null : Number(v) });
                    }}"
                  >
                    <option value="__global__" ?selected="${alert.snooze_duration === undefined}">${this._t("snooze_duration_global")}</option>
                    <option value="__menu__"   ?selected="${alert.snooze_duration === null}">${this._t("snooze_duration_menu")}</option>
                    <option value="1"   ?selected="${alert.snooze_duration === 1}">1h</option>
                    <option value="4"   ?selected="${alert.snooze_duration === 4}">4h</option>
                    <option value="8"   ?selected="${alert.snooze_duration === 8}">8h</option>
                    <option value="24"  ?selected="${alert.snooze_duration === 24}">24h</option>
                    <option value="168" ?selected="${alert.snooze_duration === 168}">1w</option>
                    <option value="720" ?selected="${alert.snooze_duration === 720}">1m</option>
                  </select>
                </div>
                <div class="helper-text">${this._t("snooze_duration_help")}</div>
                `}

                <!-- Sound per alert -->
                <div class="section-divider">🔊 ${this._t("alert_sound")}</div>
                <div class="form-row">
                  <div class="form-row-inline">
                    <span>${this._t("alert_sound")}</span>
                    <ha-switch
                      .checked="${!!alert.sound}"
                      @change="${(e) => this._updateAlert(index, { sound: e.target.checked || undefined })}"
                    ></ha-switch>
                  </div>
                  <div class="helper-text">${this._t("sound_enabled_help")}</div>
                </div>
                ${alert.sound ? html`
                  <div class="form-row">
                    <ha-input
                      .label="${this._t("alert_sound_url")}"
                      .value="${alert.sound_url || ""}"
                      placeholder="https://example.com/alert.mp3"
                      @change="${(e) => this._updateAlert(index, { sound_url: e.target.value || undefined })}"
                    ></ha-input>
                    <div class="helper-text">${this._t("alert_sound_url_help")}</div>
                  </div>
                ` : ""}

                <!-- TTS per alert -->
                <div class="section-divider">${this._t("section_tts")}</div>
                <div class="form-row">
                  <div class="form-row-inline">
                    <span>${this._t("alert_tts")}</span>
                    <ha-switch
                      .checked="${!!alert.tts}"
                      @change="${(e) => this._updateAlert(index, { tts: e.target.checked || undefined })}"
                    ></ha-switch>
                  </div>
                  <div class="helper-text">${this._t("alert_tts_help")}</div>
                  ${alert.tts ? html`
                    <div class="helper-text" style="color:var(--warning-color,#f4a835);margin-top:4px">${this._t("client_side_warning")}</div>
                  ` : ""}
                </div>
                ${alert.tts ? html`
                  <div class="form-row">
                    <ha-entity-picker
                      .hass="${this._hass}"
                      .value="${alert.tts_entity || ''}"
                      .includeDomains="${['media_player']}"
                      .label="${this._t('alert_tts_entity')}"
                      allow-custom-entity
                      @value-changed="${(e) => this._updateAlert(index, { tts_entity: e.detail.value || undefined })}"
                    ></ha-entity-picker>
                  </div>
                  <div class="form-row">
                    <ha-entity-picker
                      .hass="${this._hass}"
                      .value="${alert.tts_engine || ''}"
                      .includeDomains="${['tts']}"
                      .label="${this._t('alert_tts_engine')}"
                      allow-custom-entity
                      @value-changed="${(e) => this._updateAlert(index, { tts_engine: e.detail.value || undefined })}"
                    ></ha-entity-picker>
                  </div>
                  <div class="form-row">
                    <div class="native-select-wrap">
                      <label class="native-select-label">${this._t('alert_tts_notify_service')}</label>
                      <select class="native-select"
                        @change="${(e) => this._updateAlert(index, { tts_notify_service: e.target.value || undefined })}"
                      >
                        <option value="" ?selected="${!alert.tts_notify_service}">—</option>
                        ${Object.keys(this._hass?.services?.notify || {}).sort().map((svc) => html`
                          <option value="${svc}" ?selected="${alert.tts_notify_service === svc}">notify.${svc}</option>
                        `)}
                      </select>
                    </div>
                  </div>
                  ${alert.tts_notify_service ? html`
                  <div class="form-row">
                    <div class="native-select-wrap">
                      <label class="native-select-label">${this._t('alert_tts_notify_type')}</label>
                      <select class="native-select"
                        @change="${(e) => this._updateAlert(index, { tts_notify_type: e.target.value || undefined })}"
                      >
                        <option value="" ?selected="${!alert.tts_notify_type}">${this._t('tts_notify_type_tts')}</option>
                        <option value="announce" ?selected="${alert.tts_notify_type === 'announce'}">${this._t('tts_notify_type_announce')}</option>
                      </select>
                    </div>
                  </div>
                  ` : ''}
                  <div class="form-row">
                    <ha-input
                      .label="${this._t("alert_tts_message")}"
                      .value="${alert.tts_message || ''}"
                      @change="${(e) => this._updateAlert(index, { tts_message: e.target.value || undefined })}"
                    ></ha-input>
                    <div class="helper-text">${this._t("alert_tts_message_help")}</div>
                  </div>
                ` : ""}

                <!-- Push notify per alert -->
                <div class="section-divider">${this._t("section_push_notify")}</div>
                <div class="form-row">
                  <div class="form-row-inline">
                    <span>${this._t("alert_push_notify")}</span>
                    <ha-switch
                      .checked="${!!alert.push_notify}"
                      @change="${(e) => this._updateAlert(index, { push_notify: e.target.checked || undefined })}"
                    ></ha-switch>
                  </div>
                  <div class="helper-text">${this._t("alert_push_notify_help")}</div>
                  ${alert.push_notify ? html`
                    <div class="helper-text" style="color:var(--warning-color,#f4a835);margin-top:4px">${this._t("client_side_warning")}</div>
                  ` : ""}
                </div>
                ${alert.push_notify ? html`
                  <div class="form-row">
                    <ha-input
                      .label="${this._t('alert_push_notify_title')}"
                      .value="${alert.push_notify_title || ''}"
                      @change="${(e) => this._updateAlert(index, { push_notify_title: e.target.value || undefined })}"
                    ></ha-input>
                    <div class="helper-text">${this._t("alert_push_notify_title_help")}</div>
                  </div>
                  <div class="form-row">
                    <ha-input
                      .label="${this._t('alert_push_notify_message')}"
                      .value="${alert.push_notify_message || ''}"
                      @change="${(e) => this._updateAlert(index, { push_notify_message: e.target.value || undefined })}"
                    ></ha-input>
                    <div class="helper-text">${this._t("alert_push_notify_message_help")}</div>
                  </div>
                  <div class="form-row">
                    <div class="native-select-wrap">
                      <label class="native-select-label">${this._t('alert_push_notify_service')}</label>
                      <select class="native-select"
                        @change="${(e) => this._updateAlert(index, { push_notify_service: e.target.value || undefined })}"
                      >
                        <option value="" ?selected="${!alert.push_notify_service}">—</option>
                        ${Object.keys(this._hass?.services?.notify || {}).sort().map((svc) => html`
                          <option value="${svc}" ?selected="${alert.push_notify_service === svc}">notify.${svc}</option>
                        `)}
                      </select>
                    </div>
                  </div>
                  <div class="form-row">
                    <div class="helper-text" style="margin-bottom:6px">${this._t("alert_push_notify_data_help")}</div>
                    <ha-yaml-editor
                      .label="${this._t('alert_push_notify_data')}"
                      .value="${alert.push_notify_data || {}}"
                      @value-changed="${(e) => {
                        const v = e.detail.value;
                        this._updateAlert(index, {
                          push_notify_data: (v && typeof v === 'object' && Object.keys(v).length) ? v : undefined
                        });
                      }}"
                    ></ha-yaml-editor>
                  </div>
                ` : ""}

                <!-- Camera in overlay — hidden for music player theme -->
                ${alert.theme !== 'music' ? html`
                <div class="section-divider">${alert.camera_live ? "📹" : "📷"} ${this._t("alert_camera_entity")}</div>
                <div class="form-row">
                  <ha-entity-picker
                    .hass="${this._hass}"
                    .value="${alert.camera_entity || ''}"
                    .includeDomains="${['camera']}"
                    .label="${this._t('alert_camera_entity')}"
                    allow-custom-entity
                    @value-changed="${(e) => this._updateAlert(index, { camera_entity: e.detail.value || undefined })}"
                  ></ha-entity-picker>
                  <div class="helper-text">${this._t("alert_camera_entity_help")}</div>
                </div>
                ${alert.camera_entity ? html`
                <div class="form-row">
                  <div class="form-row-inline">
                    <span>${this._t("alert_camera_live")}</span>
                    <ha-switch
                      .checked="${!!alert.camera_live}"
                      @change="${(e) => this._updateAlert(index, { camera_live: e.target.checked || undefined })}"
                    ></ha-switch>
                  </div>
                  <div class="helper-text">${this._t("alert_camera_live_help")}</div>
                </div>
                <div class="form-row">
                  <div class="form-row-inline">
                    <span>${this._t("alert_camera_in_card")}</span>
                    <ha-switch
                      .checked="${!!alert.camera_in_card}"
                      @change="${(e) => this._updateAlert(index, { camera_in_card: e.target.checked || undefined })}"
                    ></ha-switch>
                  </div>
                  <div class="helper-text">${this._t("alert_camera_in_card_help")}</div>
                </div>
                ` : ""}
                ` : ""}

                <!-- User visibility filter -->
                ${(() => {
                  const vt = alert.visible_to;
                  const isCustom = vt && vt !== "admin" && vt !== "non_admin";
                  const selectVal = !vt ? "all" : isCustom ? "custom" : vt;
                  // Trigger user list fetch when custom is active
                  if (selectVal === "custom" && this._haUsers === null) this._fetchHaUsers();
                  const selectedNames = isCustom
                    ? (Array.isArray(vt) ? vt : (vt ? [vt] : []))
                    : [];
                  return html`
                    <div class="section-divider">${this._t("visible_to_section")}</div>
                    <div class="form-row">
                      <div class="native-select-wrap">
                        <label class="native-select-label">${this._t("visible_to_label")}</label>
                        <select class="native-select"
                          @change="${(e) => {
                            const v = e.target.value;
                            if (v === "custom" && this._haUsers === null) this._fetchHaUsers();
                            const newVal = v === "all" ? null : v === "custom" ? [] : v;
                            this._updateAlert(index, { visible_to: newVal });
                          }}"
                        >
                          ${["all","admin","non_admin","custom"].map(opt => html`
                            <option value="${opt}" ?selected="${selectVal === opt}">${this._t("visible_to_" + opt)}</option>
                          `)}
                        </select>
                      </div>
                      <div class="helper-text">${this._t("visible_to_help")}</div>
                    </div>
                    ${selectVal === "custom" ? html`
                      <div class="form-row">
                        ${this._haUsers === null ? html`
                          <div class="helper-text">⏳ ${this._t("visible_to_loading")}</div>
                        ` : this._haUsers.length === 0 ? html`
                          <ha-input
                            .label="${this._t("visible_to_users_label")}"
                            .value="${selectedNames.join(", ")}"
                            @change="${(e) => {
                              const parts = e.target.value.split(",").map(s => s.trim()).filter(Boolean);
                              this._updateAlert(index, { visible_to: parts.length === 1 ? parts[0] : parts.length > 1 ? parts : undefined });
                            }}"
                          ></ha-input>
                        ` : html`
                          <div class="visible-to-user-list">
                            ${this._haUsers.map(u => {
                              const checked = selectedNames.includes(u.name);
                              return html`
                                <div class="atc-ff">
                                  <ha-checkbox
                                    ?checked="${checked}"
                                    @change="${(e) => {
                                      const names = [...selectedNames];
                                      if (e.target.checked) { if (!names.includes(u.name)) names.push(u.name); }
                                      else { const i = names.indexOf(u.name); if (i !== -1) names.splice(i, 1); }
                                      this._updateAlert(index, { visible_to: names.length === 0 ? undefined : names.length === 1 ? names[0] : names });
                                    }}"
                                  ></ha-checkbox>
                                <span class="atc-ff-label">${u.name}${u.is_admin ? " ★" : ""}</span>
                                </div>
                              `;
                            })}
                          </div>
                        `}
                      </div>
                    ` : ""}
                  `;
                })()}

                <!-- Time range -->
                <div class="section-divider">${this._t("time_range_section")}</div>
                <div class="form-row form-row--two-col">
                  <ha-input
                    .label="${this._t("time_range_from")}"
                    .value="${alert.time_range?.from || ""}"
                    placeholder="HH:MM"
                    maxlength="5"
                    inputmode="numeric"
                    @input="${(e) => this._onTimeInput(e)}"
                    @blur="${(e) => this._saveTimeField(e, alert, index, "from")}"
                  ></ha-input>
                  <ha-input
                    .label="${this._t("time_range_to")}"
                    .value="${alert.time_range?.to || ""}"
                    placeholder="HH:MM"
                    maxlength="5"
                    inputmode="numeric"
                    @input="${(e) => this._onTimeInput(e)}"
                    @blur="${(e) => this._saveTimeField(e, alert, index, "to")}"
                  ></ha-input>
                </div>
                <div class="helper-text">${this._t("time_range_help")}</div>

                <!-- Tap action / Hold action / Snooze action -->
                ${this._renderActionConfig(alert, index, "tap_action",        this._t("tap_action_section"))}
                ${this._renderActionConfig(alert, index, "double_tap_action", this._t("double_tap_action_section"))}
                ${this._renderActionConfig(alert, index, "hold_action",       this._t("hold_action_section"))}
                ${this._renderActionConfig(alert, index, "snooze_action", this._t("snooze_action_section"))}

                <!-- ── AUTOMATION ───────────────────────────────────────── -->
                <div class="section-divider">🔗 ${this._t("section_automation")}</div>
                <div class="form-row">
                  <ha-entity-picker
                    .hass="${this._hass}"
                    .value="${alert.active_state_entity || ''}"
                    .includeDomains="${['input_boolean']}"
                    .label="${this._t('active_state_entity')}"
                    allow-custom-entity
                    @value-changed="${(e) => this._updateAlert(index, { active_state_entity: e.detail.value || undefined })}"
                  ></ha-entity-picker>
                  <div class="helper-text">${this._t("active_state_entity_help")}</div>
                  <div class="helper-text" style="color:var(--warning-color,#f4a835);margin-top:4px">${this._t("active_state_entity_warning")}</div>
                </div>

                <!-- ── CARD OVERRIDE ────────────────────────────────────── -->
                <div class="section-divider">🃏 ${this._t("card_override_section")}</div>
                <div class="helper-text">${this._t("card_override_help")}</div>
                <ha-yaml-editor
                  .label="${this._t("card_override_section")}"
                  .value="${alert.card || {}}"
                  @value-changed="${(e) => {
                    const v = e.detail.value;
                    this._updateAlert(index, {
                      card: (v && typeof v === 'object' && Object.keys(v).length) ? v : undefined
                    });
                  }}"
                ></ha-yaml-editor>

        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------------------
  // Config change helpers
  // -------------------------------------------------------------------------
  _fireConfig(newConfig) {
    // Skip if config is unchanged — prevents ha-service-control's init
    // value-changed events from triggering needless re-renders.
    if (this._config && JSON.stringify(this._config) === JSON.stringify(newConfig)) return;
    this._config = newConfig;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: newConfig },
        bubbles: true,
        composed: true,
      })
    );
  }

  _updateAlert(index, changes) {
    const alerts = [...(this._config.alerts || [])];
    alerts[index] = { ...alerts[index], ...changes };
    // Re-attach _preview_index when editing in test mode so the card stays
    // on the correct alert after every field change (otherwise the card
    // loses _preview_index and may jump back to the first alert).
    const extra = (this._config.test_mode && this._editingIndex === index)
      ? { _preview_index: index }
      : {};
    this._fireConfig({ ...this._config, alerts, ...extra });
  }

  _getAlertMode(index, alert) {
    if (alert.entity_filter || alert.device_class || alert.label_filter || alert.area_filter) return "filter";
    return this._alertModeFilter.has(index) ? "filter" : "entity";
  }

  _toggleFilterExclude(alertIndex, entityId) {
    const alert = (this._config.alerts || [])[alertIndex] || {};
    const excluded = new Set(alert.entity_filter_exclude || []);
    if (excluded.has(entityId)) excluded.delete(entityId);
    else excluded.add(entityId);
    this._updateAlert(alertIndex, {
      entity_filter_exclude: excluded.size > 0 ? [...excluded] : undefined,
    });
  }

  // -------------------------------------------------------------------------
  // Event handlers — tabs & general
  // -------------------------------------------------------------------------
  _sectionChanged(section) {
    this._activeSection = section;
    this.requestUpdate();
  }

  _clearThemeChanged(value) {
    if (!value) return;
    this._fireConfig({ ...this._config, clear_theme: value });
  }

  _cycleIntervalChanged(value) {
    const parsed = parseInt(value, 10);
    if (isNaN(parsed)) return;
    const clamped = Math.min(60, Math.max(1, parsed));
    this._fireConfig({ ...this._config, cycle_interval: clamped });
  }

  _cycleAnimationChanged(value) {
    if (!value) return;
    // Fire with _preview_anim so the card plays one animation cycle as preview
    this._fireConfig({ ...this._config, cycle_animation: value, _preview_anim: true });
    setTimeout(() => {
      this._fireConfig({ ...this._config, cycle_animation: value, _preview_anim: undefined });
    }, 800);
  }

  _showWhenClearChanged(checked) {
    this._fireConfig({ ...this._config, show_when_clear: checked });
  }

  _clearMessageChanged(value) {
    this._fireConfig({ ...this._config, clear_message: value });
  }

  // -------------------------------------------------------------------------
  // Event handlers — alert list
  // -------------------------------------------------------------------------
  _addAlert() {
    const alerts = [...(this._config.alerts || [])];
    const newIndex = alerts.length;
    const defaultTheme = "emergency";
    const defaultMsg = (DEFAULT_MSG[this._lang] || DEFAULT_MSG.en)[defaultTheme] || "";
    alerts.push({ entity: "", operator: "=", state: "on", message: defaultMsg, priority: 1, theme: defaultTheme, icon: "" });
    // Open the new alert in the edit panel immediately
    this._editingIndex = newIndex;
    const newConfig = this._config.test_mode
      ? { ...this._config, alerts, _preview_index: newIndex }
      : { ...this._config, alerts };
    this._fireConfig(newConfig);
  }

  /**
   * Instantiate a preset bundle (see ALERT_TEMPLATES). Appends the template's
   * alerts to the current list. Messages use simple placeholders like
   * `{name}` and `{state}` which stay language-neutral — the theme icon and
   * colour palette convey the alert type.
   *
   * Some advanced templates (security_camera, doorbell) also carry a
   * `cardConfig` payload with card-level defaults (e.g. overlay_mode) —
   * these are applied ONLY where the user hasn't already set a value, so
   * existing config is never silently overwritten.
   *
   * The first added alert is opened in the edit panel so the user can tweak
   * entities / thresholds immediately.
   */
  _addFromTemplate(templateKey) {
    if (!templateKey) return;
    const template = ALERT_TEMPLATES[templateKey];
    if (!template) return;
    this._markTemplateHintSeen(); // remove first-time glow if still on

    const currentAlerts = [...(this._config.alerts || [])];
    const firstNewIndex = currentAlerts.length;
    const newAlerts = template.alerts.map((tplAlert) => ({ ...tplAlert }));

    // Merge cardConfig defaults, but never overwrite what the user already set
    let mergedCardCfg = {};
    if (template.cardConfig) {
      for (const [k, v] of Object.entries(template.cardConfig)) {
        if (this._config[k] === undefined) mergedCardCfg[k] = v;
      }
    }

    this._editingIndex = firstNewIndex;
    const nextConfig = { ...this._config, ...mergedCardCfg, alerts: [...currentAlerts, ...newAlerts] };
    if (this._config.test_mode) nextConfig._preview_index = firstNewIndex;
    this._fireConfig(nextConfig);
  }

  /**
   * Onboarding hint: highlight the "Add from template" dropdown the first
   * time the user opens the editor, until they interact with it once.
   * Persisted in localStorage as `atc-tpl-hint-seen` so it appears exactly
   * once per browser.
   */
  _markTemplateHintSeen() {
    if (this._templatesHintSeen) return;
    this._templatesHintSeen = true;
    try { localStorage.setItem("atc-tpl-hint-seen", "1"); } catch (_) {}
    this.requestUpdate();
  }

  _deleteAlert(index) {
    const alerts = [...(this._config.alerts || [])];
    alerts.splice(index, 1);
    // Adjust _editingIndex
    if (this._editingIndex === index) {
      this._editingIndex = -1;
    } else if (this._editingIndex > index) {
      this._editingIndex = this._editingIndex - 1;
    }
    // Clean up filterPreviewOpen
    const next = new Set(this._filterPreviewOpen);
    next.delete(index);
    this._filterPreviewOpen = next;
    this._fireConfig({ ...this._config, alerts });
  }

  // #233 — insert a copy right below the original and open it for editing
  _duplicateAlert(index) {
    const alerts = [...(this._config.alerts || [])];
    if (!alerts[index]) return;
    const copy = JSON.parse(JSON.stringify(alerts[index]));
    if (copy.name) copy.name = `${copy.name} (2)`;
    alerts.splice(index + 1, 0, copy);
    this._filterPreviewOpen = new Set();
    this._editingIndex = index + 1;
    this._fireConfig({ ...this._config, alerts });
  }

  // #232 — enabled: false keeps the alert in the config but switches it off
  _toggleAlertEnabled(index) {
    const alerts = [...(this._config.alerts || [])];
    if (!alerts[index]) return;
    const { enabled, ...rest } = alerts[index];
    alerts[index] = enabled === false ? rest : { ...rest, enabled: false };
    this._fireConfig({ ...this._config, alerts });
  }

  // -------------------------------------------------------------------------
  // Helper — true for timer.* entities, device_class:timestamp sensors, and remaining-time sensors (unit s/min)
  // -------------------------------------------------------------------------
  _isTimerLike(entityId) {
    if (!entityId) return false;
    if (entityId.startsWith("timer.")) return true;
    const attrs = this._hass?.states[entityId]?.attributes;
    if (!attrs) return false;
    if (attrs.device_class === "timestamp") return true;
    const uom = attrs.unit_of_measurement;
    return uom === "s" || uom === "min";
  }

  /**
   * Pick the smartest default theme for a new alert based on the entity type.
   * Battery entities → battery3d (dedicated theme). Other %/timer/timestamp
   * entities → countdown (progress bar). Everything else → emergency.
   */
  _pickDefaultTheme(entityId) {
    if (!entityId) return "emergency";
    if (this._isTimerLike(entityId)) return "countdown";
    const attrs = this._hass?.states[entityId]?.attributes;
    if (!attrs) return "emergency";
    if (attrs.unit_of_measurement === "%") {
      return attrs.device_class === "battery" ? "battery3d" : "countdown";
    }
    return "emergency";
  }

  // -------------------------------------------------------------------------
  // Event handlers — individual alert fields
  // -------------------------------------------------------------------------
  _alertEntityChanged(value, index) {
    const alert = (this._config.alerts || [])[index] || {};
    const changes = { entity: value };
    const isTimer     = value && value.startsWith("timer.");
    const isTimestamp = value && !isTimer && this._hass?.states[value]?.attributes?.device_class === "timestamp";
    const isPct       = value && !isTimer && !isTimestamp && this._hass?.states[value]?.attributes?.unit_of_measurement === "%";
    const _newUom     = value && !isTimer && !isTimestamp && !isPct && this._hass?.states[value]?.attributes?.unit_of_measurement;
    const isRemaining = _newUom === "s" || _newUom === "min";
    const wasTimerLike = this._isTimerLike(alert.entity);

    // timer.* entity → auto-set state "active" and switch to first timer theme
    if (isTimer) {
      changes.state = "active";
      changes.operator = "=";
      const prevThemeCat = (THEME_META[alert.theme] || {}).category;
      if (prevThemeCat !== "timer") {
        changes.theme = "countdown";
        changes.icon = THEME_META.countdown.icon;
      }
    }

    // device_class:timestamp sensor — alert when timer IS running (state is a datetime).
    // Alexa next_timer reports "unknown" when idle (most common), "unavailable" when
    // device is offline, and "none" on some integrations. AND all three to be safe.
    if (isTimestamp) {
      changes.state = "unknown";
      changes.operator = "!=";
      changes.conditions = [
        { entity: value, operator: "!=", state: "unavailable" },
        { entity: value, operator: "!=", state: "none" },
      ];
      changes.conditions_logic = "and";
      const prevThemeCat = (THEME_META[alert.theme] || {}).category;
      if (prevThemeCat !== "timer") {
        changes.theme = "countdown";
        changes.icon = THEME_META.countdown.icon;
      }
    }

    // % sensor (battery, progress…) — auto-switch theme, no state conditions needed.
    // Battery entities (device_class: "battery") get the dedicated battery3d theme
    // with fill icon + progress bar + charging support. Other % sensors get the
    // generic countdown progress bar as before.
    if (isPct) {
      const prevThemeCat = (THEME_META[alert.theme] || {}).category;
      if (prevThemeCat !== "timer") {
        const isBattery = this._hass?.states[value]?.attributes?.device_class === "battery";
        if (isBattery) {
          changes.theme = "battery3d";
          changes.icon = THEME_META.battery3d.icon;
        } else {
          changes.theme = "countdown";
          changes.icon = THEME_META.countdown.icon;
        }
      }
    }

    // Remaining-time sensor (unit: s or min) — auto-switch to countdown theme
    if (isRemaining) {
      const prevThemeCat = (THEME_META[alert.theme] || {}).category;
      if (prevThemeCat !== "timer") {
        changes.theme = "countdown";
        changes.icon = THEME_META.countdown.icon;
      }
    }

    // Leaving a timer-like entity → reset theme to emergency if it was a timer theme
    if (!isTimer && !isTimestamp && !isPct && !isRemaining && wasTimerLike) {
      const prevThemeCat = (THEME_META[alert.theme] || {}).category;
      if (prevThemeCat === "timer") {
        changes.theme = "emergency";
        changes.icon = THEME_META.emergency.icon;
      }
    }

    // media_player.* entity → auto-set theme to "music" + player controls
    const isMediaPlayer = !!(value && value.startsWith("media_player."));
    const wasMediaPlayer = !!(alert.entity && alert.entity.startsWith("media_player."));
    if (isMediaPlayer && !isTimer && !isTimestamp && alert.theme !== "music") {
      changes.theme = "music";
      changes.icon = THEME_META.music.icon;
      changes.show_player_controls = true;
      changes.state = "playing";
      changes.operator = "=";
    }
    // Leaving a media_player entity → reset theme/controls if it was music
    if (!isMediaPlayer && wasMediaPlayer && alert.theme === "music") {
      changes.theme = "emergency";
      changes.icon = THEME_META.emergency.icon;
      changes.show_player_controls = undefined;
    }

    // Auto-fill message with friendly name if message is still empty or the theme default
    if (value && this._hass) {
      const msgs = DEFAULT_MSG[this._lang] || DEFAULT_MSG.en;
      const currentDefault = msgs[alert.theme] || "";
      const isDefaultMsg = !alert.message || alert.message === currentDefault;
      if (isDefaultMsg) {
        const friendlyName = this._hass.states[value]?.attributes?.friendly_name || "";
        if (friendlyName) changes.message = friendlyName;
      }
    }

    this._updateAlert(index, changes);
  }

  _alertFilterChanged(value, index) {
    const alert = (this._config.alerts || [])[index] || {};
    const changes = { entity_filter: value || undefined, entity: value ? undefined : alert.entity };
    const isTimerFilter = !!(value && value.startsWith("timer."));
    const wasTimerFilter = !!(alert.entity_filter && alert.entity_filter.startsWith("timer."));
    const prevThemeCat = (THEME_META[alert.theme] || {}).category;
    if (isTimerFilter && prevThemeCat !== "timer") {
      changes.theme = "countdown";
      changes.icon = THEME_META.countdown.icon;
      changes.state = "active";
      changes.operator = "=";
    } else if (!isTimerFilter && wasTimerFilter && prevThemeCat === "timer") {
      changes.theme = "emergency";
      changes.icon = THEME_META.emergency.icon;
    }
    this._updateAlert(index, changes);
  }

  _alertOperatorChanged(value, index) {
    if (!value) return;
    this._updateAlert(index, { operator: value });
  }

  _alertStateChanged(value, index) {
    this._updateAlert(index, { state: value.trim() });
  }

  _alertMessageChanged(value, index) {
    this._updateAlert(index, { message: value });
  }

  _alertPriorityChanged(value, index) {
    if (!value) return;
    this._updateAlert(index, { priority: parseInt(value, 10) });
  }

  _alertIconChanged(value, index) {
    this._updateAlert(index, { icon: value });
  }

  _alertHaIconToggled(checked, index) {
    const alert = (this._config.alerts || [])[index] || {};
    if (checked) {
      // Pre-fill icon from entity registry or state attributes; leave empty if none found
      const entityIcon = this._hass?.entities?.[alert.entity]?.icon
                      || this._hass?.states?.[alert.entity]?.attributes?.icon
                      || "";
      this._updateAlert(index, { use_ha_icon: true, icon: entityIcon || undefined });
    } else {
      // Restore the theme default emoji, clear icon_color
      const themeIcon = (THEME_META[alert.theme] || {}).icon || "";
      this._updateAlert(index, { use_ha_icon: false, icon: themeIcon, icon_color: undefined });
    }
  }

  // Extra values of the weather badge (#263): a list of { entity, icon, name }
  _weatherExtraList() {
    const l = this._config?.clear_weather_extra;
    return (Array.isArray(l) ? l : l ? [l] : []).map((r) => typeof r === "string" ? { entity: r } : { ...(r || {}) });
  }

  _weatherExtraChanged(i, patch) {
    const l = this._weatherExtraList();
    const it = { ...l[i], ...patch };
    for (const k of Object.keys(it)) if (it[k] === undefined || it[k] === "" || it[k] === null) delete it[k];
    l[i] = it;
    this._fireConfig({ ...this._config, clear_weather_extra: l });
  }

  _weatherExtraAdd() {
    this._fireConfig({ ...this._config, clear_weather_extra: [...this._weatherExtraList(), {}] });
  }

  _weatherExtraRemove(i) {
    const l = this._weatherExtraList();
    l.splice(i, 1);
    this._fireConfig({ ...this._config, clear_weather_extra: l.length ? l : undefined });
  }

  _clearUseHaIconToggled(checked) {
    if (checked) {
      this._fireConfig({ ...this._config, clear_use_ha_icon: true });
    } else {
      this._fireConfig({ ...this._config, clear_use_ha_icon: false, clear_icon: undefined, clear_icon_color: undefined, clear_icon_size: undefined });
    }
  }

  /** Converts a CSS color string to a hex value for <input type="color">.
   *  Returns #000000 for anything that cannot be parsed (CSS vars, named colors etc.). */
  _parseBgValue(val) {
    if (!val || val === true) return { hex: "#141e1e", alpha: 0.7 };
    const m = String(val).match(/rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/);
    if (m) {
      const hex = "#" + [m[1], m[2], m[3]].map(n => parseInt(n).toString(16).padStart(2, "0")).join("");
      return { hex, alpha: parseFloat(m[4] ?? "1") };
    }
    return { hex: this._cssColorToHex(val), alpha: 1 };
  }

  _hexAlphaToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
  }

  _cssColorToHex(color) {
    if (!color) return "#000000";
    if (/^#[0-9a-fA-F]{6}$/.test(color)) return color;
    if (/^#[0-9a-fA-F]{3}$/.test(color)) {
      const [, r, g, b] = color.match(/^#(.)(.)(.)$/);
      return `#${r}${r}${g}${g}${b}${b}`;
    }
    // For rgb/named/var — try canvas trick; fallback to black
    try {
      const c = document.createElement("canvas").getContext("2d");
      c.fillStyle = color;
      const filled = c.fillStyle;
      return /^#[0-9a-fA-F]{6}$/.test(filled) ? filled : "#000000";
    } catch (_) { return "#000000"; }
  }

  /** Builds a matcher function for entity_filter (mirrors card logic). */
  /** Returns all [entityId, state] pairs matching the alert's active filters (entity_filter, device_class, label_filter, area_filter) */
  _getFilteredEntities(alert) {
    if (!this._hass) return [];
    const matchFn = alert.entity_filter ? this._buildFilterMatcher(alert.entity_filter) : null;
    const labelFilter = alert.label_filter ? (Array.isArray(alert.label_filter) ? alert.label_filter : [alert.label_filter]) : null;
    const areaFilter  = alert.area_filter  ? (Array.isArray(alert.area_filter)  ? alert.area_filter  : [alert.area_filter])  : null;
    return Object.entries(this._hass.states).filter(([id, s]) => {
      const dcs = _atcAsList(alert.device_class);
      if (dcs.length && !dcs.includes(s.attributes?.device_class)) return false;
      if (_atcLabelExcluded(this._hass, alert, id)) return false;
      if (matchFn && !matchFn(id) && !matchFn(s.attributes?.friendly_name || "")) return false;
      if (labelFilter) {
        const labels = this._hass.entities?.[id]?.labels || [];
        if (!labelFilter.some(l => labels.includes(l))) return false;
      }
      if (areaFilter) {
        const meta = this._hass.entities?.[id];
        const entityArea = meta?.area_id;
        const deviceArea = meta?.device_id ? this._hass.devices?.[meta.device_id]?.area_id : null;
        if (!areaFilter.some(ar => ar === entityArea || ar === deviceArea)) return false;
      }
      return true;
    });
  }

  _buildFilterMatcher(filter) {
    const f = filter.toLowerCase();
    if (f.includes("*")) {
      const pattern = f.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
      const re = new RegExp(pattern);
      return (text) => re.test(text.toLowerCase());
    }
    return (text) => text.toLowerCase().includes(f);
  }

  /** Returns the default badge label for a given alert based on its theme category */
  _getDefaultBadgeLabel(alert) {
    const cat = (THEME_META[alert.theme] || {}).category || "info";
    const map = { critical: "critical", warning: "warning_label", info: "info_label", ok: "success_label", timer: "info_label" };
    return this._t(map[cat] || "info_label");
  }

  _alertAttributeChanged(value, index) {
    this._updateAlert(index, { attribute: value.trim() || undefined });
  }

  // -------------------------------------------------------------------------
  // Condition helpers
  // -------------------------------------------------------------------------
  _addCondition(alertIndex) {
    const alerts = [...(this._config.alerts || [])];
    const conditions = [...(alerts[alertIndex].conditions || [])];
    conditions.push({ entity: "", operator: "=", state: "on" });
    alerts[alertIndex] = { ...alerts[alertIndex], conditions };
    this._fireConfig({ ...this._config, alerts });
  }

  _deleteCondition(alertIndex, condIndex) {
    const alerts = [...(this._config.alerts || [])];
    const conditions = [...(alerts[alertIndex].conditions || [])];
    conditions.splice(condIndex, 1);
    alerts[alertIndex] = { ...alerts[alertIndex], conditions };
    this._fireConfig({ ...this._config, alerts });
  }

  _updateCondition(alertIndex, condIndex, changes) {
    const alerts = [...(this._config.alerts || [])];
    const conditions = [...(alerts[alertIndex].conditions || [])];
    conditions[condIndex] = { ...conditions[condIndex], ...changes };
    alerts[alertIndex] = { ...alerts[alertIndex], conditions };
    this._fireConfig({ ...this._config, alerts });
  }

  // -------------------------------------------------------------------------
  // Action helpers — tap_action / hold_action
  // -------------------------------------------------------------------------
  _setActionConfig(alertIndex, key, field, value) {
    const alerts = [...(this._config.alerts || [])];
    alerts[alertIndex] = {
      ...alerts[alertIndex],
      [key]: { ...(alerts[alertIndex][key] || { action: "none" }), [field]: value },
    };
    this._fireConfig({ ...this._config, alerts });
  }

  /** Converts our action config format to ha-service-control value format */
  _toServiceControlValue(cfg) {
    return {
      action: cfg.service || "",
      target: cfg.target || {},
      data: cfg.service_data || {},
    };
  }

  /** Handles ha-service-control value-changed and saves back to our format */
  _onServiceControlChanged(alertIndex, key, val) {
    // ha-service-control always fires value-changed on first render (HA bug:
    // willUpdate fires when oldValue is undefined even if nothing changed).
    // Ignore these spurious init events.
    if (this._initializing) return;
    const alerts = [...(this._config.alerts || [])];
    const current = alerts[alertIndex][key] || { action: "call-service" };
    alerts[alertIndex] = {
      ...alerts[alertIndex],
      [key]: {
        ...current,
        action: "call-service",
        service: val.action || val.service || current.service || "",
        target: (val.target && Object.keys(val.target).length) ? val.target : undefined,
        service_data: (val.data && Object.keys(val.data).length) ? val.data : undefined,
      },
    };
    this._fireConfig({ ...this._config, alerts });
  }

  /** Renders the action config form for tap_action or hold_action */
  _renderActionConfig(alert, index, key, sectionLabel) {
    const cfg = alert[key] || { action: "none" };
    const type = cfg.action || "none";
    return html`
      <div class="section-divider">${sectionLabel}</div>
      <div class="native-select-wrap">
        <label class="native-select-label">${this._t("action_type")}</label>
        <select class="native-select"
          @change="${(e) => this._setActionConfig(index, key, "action", e.target.value)}"
        >
          ${["none","call-service","navigate","more-info","url","assist","dismiss","undismiss",
             ...(key.startsWith("group_") ? ["dismiss-group"] : [])].map((t) => html`
            <option value="${t}" ?selected="${type === t}">
              ${this._t("action_" + t.replace("-","_")) || t}
            </option>
          `)}
        </select>
      </div>
      ${type === "call-service" ? html`
        <ha-service-control
          .hass="${this._hass}"
          .value="${this._toServiceControlValue(cfg)}"
          .showAdvanced="${true}"
          @value-changed="${(e) => { e.stopPropagation(); this._onServiceControlChanged(index, key, e.detail.value); }}"
        ></ha-service-control>
      ` : ""}
      ${type === "navigate" ? html`
        <ha-input
          .label="${this._t("action_navigate_path")}"
          .value="${cfg.navigation_path || ""}"
          @change="${(e) => this._setActionConfig(index, key, "navigation_path", e.target.value)}"
        ></ha-input>
      ` : ""}
      ${type === "more-info" ? html`
        <ha-entity-picker
          .label="${this._t("action_target")}"
          .hass="${this._hass}"
          .value="${cfg.entity_id || ""}"
          allow-custom-entity
          @value-changed="${(e) => this._setActionConfig(index, key, "entity_id", e.detail.value || "")}"
        ></ha-entity-picker>
      ` : ""}
      ${type === "url" ? html`
        <ha-input
          .label="${this._t("action_url_path")}"
          .value="${cfg.url_path || ""}"
          @change="${(e) => this._setActionConfig(index, key, "url_path", e.target.value)}"
        ></ha-input>
      ` : ""}
      ${type === "assist" ? html`
        <ha-input
          .label="${this._t("action_pipeline_id")}"
          .value="${cfg.pipeline_id || ""}"
          @change="${(e) => this._setActionConfig(index, key, "pipeline_id", e.target.value)}"
        ></ha-input>
        <div class="helper-text">${this._t("action_pipeline_id_help")}</div>
        <div class="form-row">
          <div class="form-row-inline">
            <span>${this._t("action_start_listening")}</span>
            <ha-switch
              .checked="${cfg.start_listening ?? false}"
              @change="${(e) => this._setActionConfig(index, key, "start_listening", e.target.checked)}"
            ></ha-switch>
          </div>
        </div>
      ` : ""}
      ${type !== "none" ? html`
        <div class="form-row" style="margin-top:10px">
          <div class="form-row-inline">
            <span>${this._t("action_confirmation")}</span>
            <ha-switch
              .checked="${!!cfg.confirmation}"
              @change="${(e) => this._setActionConfirmation(index, key, e.target.checked)}"
            ></ha-switch>
          </div>
          <div class="helper-text">${this._t("action_confirmation_help")}</div>
          ${cfg.confirmation ? html`
            <ha-input
              style="margin-top:6px"
              .label="${this._t('action_confirmation_text')}"
              .value="${(typeof cfg.confirmation === 'object' && cfg.confirmation.text) || ''}"
              placeholder="${this._t('action_confirmation_placeholder')}"
              @change="${(e) => this._setActionConfirmationText(index, key, e.target.value)}"
            ></ha-input>
          ` : ""}
        </div>
      ` : ""}
    `;
  }

  /** Enable/disable confirmation on a per-alert action */
  _setActionConfirmation(index, key, enabled) {
    const alert = this._config.alerts[index];
    const cfg = { ...(alert[key] || { action: 'none' }) };
    if (enabled) {
      cfg.confirmation = typeof cfg.confirmation === 'object' ? cfg.confirmation : true;
    } else {
      delete cfg.confirmation;
    }
    this._updateAlert(index, { [key]: cfg });
  }

  /** Set custom confirmation text on a per-alert action */
  _setActionConfirmationText(index, key, text) {
    const alert = this._config.alerts[index];
    const cfg = { ...(alert[key] || { action: 'none' }) };
    const trimmed = (text || '').trim();
    if (trimmed) {
      const existing = (typeof cfg.confirmation === 'object' && cfg.confirmation) || {};
      cfg.confirmation = { ...existing, text: trimmed };
    } else if (typeof cfg.confirmation === 'object' && cfg.confirmation.text) {
      const { text: _, ...rest } = cfg.confirmation;
      cfg.confirmation = Object.keys(rest).length ? rest : true;
    }
    this._updateAlert(index, { [key]: cfg });
  }

  /** Card-level action config (clear_tap_action / clear_hold_action) */
  _renderCardActionConfig(configKey, sectionLabel) {
    const cfg = this._config[configKey] || { action: "none" };
    const type = cfg.action || "none";
    return html`
      <div class="section-divider">${sectionLabel}</div>
      <div class="native-select-wrap">
        <label class="native-select-label">${this._t("action_type")}</label>
        <select class="native-select"
          @change="${(e) => this._setCardActionConfig(configKey, "action", e.target.value)}"
        >
          ${["none","call-service","navigate","more-info","url","assist"].map((t) => html`
            <option value="${t}" ?selected="${type === t}">
              ${this._t("action_" + t.replace("-","_")) || t}
            </option>
          `)}
        </select>
      </div>
      ${type === "call-service" ? html`
        <ha-service-control
          .hass="${this._hass}"
          .value="${this._toServiceControlValue(cfg)}"
          .showAdvanced="${true}"
          @value-changed="${(e) => { e.stopPropagation(); this._onClearServiceControlChanged(configKey, e.detail.value); }}"
        ></ha-service-control>
      ` : ""}
      ${type === "navigate" ? html`
        <ha-input
          .label="${this._t("action_navigate_path")}"
          .value="${cfg.navigation_path || ""}"
          @change="${(e) => this._setCardActionConfig(configKey, "navigation_path", e.target.value)}"
        ></ha-input>
      ` : ""}
      ${type === "more-info" ? html`
        <ha-entity-picker
          .label="${this._t("action_target")}"
          .hass="${this._hass}"
          .value="${cfg.entity_id || ""}"
          allow-custom-entity
          @value-changed="${(e) => this._setCardActionConfig(configKey, "entity_id", e.detail.value || "")}"
        ></ha-entity-picker>
      ` : ""}
      ${type === "url" ? html`
        <ha-input
          .label="${this._t("action_url_path")}"
          .value="${cfg.url_path || ""}"
          @change="${(e) => this._setCardActionConfig(configKey, "url_path", e.target.value)}"
        ></ha-input>
      ` : ""}
      ${type === "assist" ? html`
        <ha-input
          .label="${this._t("action_pipeline_id")}"
          .value="${cfg.pipeline_id || ""}"
          @change="${(e) => this._setCardActionConfig(configKey, "pipeline_id", e.target.value)}"
        ></ha-input>
        <div class="helper-text">${this._t("action_pipeline_id_help")}</div>
        <div class="form-row">
          <div class="form-row-inline">
            <span>${this._t("action_start_listening")}</span>
            <ha-switch
              .checked="${cfg.start_listening ?? false}"
              @change="${(e) => this._setCardActionConfig(configKey, "start_listening", e.target.checked)}"
            ></ha-switch>
          </div>
        </div>
      ` : ""}
      ${type !== "none" ? html`
        <div class="form-row" style="margin-top:10px">
          <div class="form-row-inline">
            <span>${this._t("action_confirmation")}</span>
            <ha-switch
              .checked="${!!cfg.confirmation}"
              @change="${(e) => this._setCardActionConfirmation(configKey, e.target.checked)}"
            ></ha-switch>
          </div>
          <div class="helper-text">${this._t("action_confirmation_help")}</div>
          ${cfg.confirmation ? html`
            <ha-input
              style="margin-top:6px"
              .label="${this._t('action_confirmation_text')}"
              .value="${(typeof cfg.confirmation === 'object' && cfg.confirmation.text) || ''}"
              placeholder="${this._t('action_confirmation_placeholder')}"
              @change="${(e) => this._setCardActionConfirmationText(configKey, e.target.value)}"
            ></ha-input>
          ` : ""}
        </div>
      ` : ""}
    `;
  }

  /** Enable/disable confirmation on a card-level action (clear_*_action) */
  _setCardActionConfirmation(configKey, enabled) {
    const cfg = { ...(this._config[configKey] || { action: 'none' }) };
    if (enabled) {
      cfg.confirmation = typeof cfg.confirmation === 'object' ? cfg.confirmation : true;
    } else {
      delete cfg.confirmation;
    }
    this._fireConfig({ ...this._config, [configKey]: cfg });
  }

  /** Set custom confirmation text on a card-level action */
  _setCardActionConfirmationText(configKey, text) {
    const cfg = { ...(this._config[configKey] || { action: 'none' }) };
    const trimmed = (text || '').trim();
    if (trimmed) {
      const existing = (typeof cfg.confirmation === 'object' && cfg.confirmation) || {};
      cfg.confirmation = { ...existing, text: trimmed };
    } else if (typeof cfg.confirmation === 'object' && cfg.confirmation.text) {
      const { text: _, ...rest } = cfg.confirmation;
      cfg.confirmation = Object.keys(rest).length ? rest : true;
    }
    this._fireConfig({ ...this._config, [configKey]: cfg });
  }

  _setCardActionConfig(configKey, field, value) {
    this._fireConfig({
      ...this._config,
      [configKey]: { ...(this._config[configKey] || { action: "none" }), [field]: value },
    });
  }

  _onClearServiceControlChanged(configKey, val) {
    if (this._initializing) return;
    const current = this._config[configKey] || { action: "call-service" };
    this._fireConfig({
      ...this._config,
      [configKey]: {
        ...current,
        action: "call-service",
        service: val.action || val.service || current.service || "",
        target: (val.target && Object.keys(val.target).length) ? val.target : undefined,
        service_data: (val.data && Object.keys(val.data).length) ? val.data : undefined,
      },
    });
  }

  _alertThemeChanged(value, index) {
    if (!value) return;
    const alert = (this._config.alerts || [])[index] || {};
    const changes = { theme: value };
    // Auto-update icon if it's still the previous theme's default (or empty)
    const prevDefaultIcon = (THEME_META[alert.theme] || {}).icon || "";
    if (!alert.icon || alert.icon === prevDefaultIcon) {
      changes.icon = (THEME_META[value] || {}).icon || "";
    }
    // Auto-update message if it's still the previous theme's default (or empty)
    const msgs = DEFAULT_MSG[this._lang] || DEFAULT_MSG.en;
    const prevDefaultMsg = msgs[alert.theme] || "";
    if (!alert.message || alert.message === prevDefaultMsg) {
      changes.message = msgs[value] || "";
    }
    this._updateAlert(index, changes);
  }

  // -------------------------------------------------------------------------
  // Event handlers — reorder
  // -------------------------------------------------------------------------
  _moveAlertUp(index) {
    if (index === 0) return;
    const alerts = [...(this._config.alerts || [])];
    [alerts[index - 1], alerts[index]] = [alerts[index], alerts[index - 1]];
    // Follow the moved alert in the edit panel
    if (this._editingIndex === index) this._editingIndex = index - 1;
    else if (this._editingIndex === index - 1) this._editingIndex = index;
    this._fireConfig({ ...this._config, alerts });
  }

  _moveAlertDown(index) {
    const alerts = this._config.alerts || [];
    if (index >= alerts.length - 1) return;
    const copy = [...alerts];
    [copy[index], copy[index + 1]] = [copy[index + 1], copy[index]];
    // Follow the moved alert in the edit panel
    if (this._editingIndex === index) this._editingIndex = index + 1;
    else if (this._editingIndex === index + 1) this._editingIndex = index;
    this._fireConfig({ ...this._config, alerts: copy });
  }

  // -------------------------------------------------------------------------
  // Styles
  // -------------------------------------------------------------------------
  static get styles() {
    return css`
      :host {
        --mdc-text-field-fill-color: var(--input-fill-color, var(--secondary-background-color, transparent));
        --mdc-select-fill-color: var(--input-fill-color, var(--secondary-background-color, transparent));
        --mdc-text-field-ink-color: var(--primary-text-color);
        --mdc-text-field-label-ink-color: var(--secondary-text-color);
        --mdc-select-ink-color: var(--primary-text-color);
        --mdc-select-label-ink-color: var(--secondary-text-color);
      }

      .editor-wrapper {
        padding: 16px;
        font-family: var(--paper-font-body1_-_font-family, sans-serif);
      }

      /* ---- Tabs ---- */
      .tabs {
        display: flex;
        border-bottom: 2px solid var(--divider-color, #e0e0e0);
        margin-bottom: 20px;
        gap: 0;
      }
      .tab-btn {
        flex: 1;
        padding: 10px;
        border: none;
        background: none;
        cursor: pointer;
        font-size: 1rem;
        font-weight: 500;
        color: var(--secondary-text-color, #888);
        border-bottom: 2px solid transparent;
        margin-bottom: -2px;
        transition: all 0.2s;
      }
      .tab-btn.active {
        color: var(--primary-color, #03a9f4);
        border-bottom-color: var(--primary-color, #03a9f4);
      }
      .tab-count {
        margin-left: 4px;
        font-size: 0.9rem;
        opacity: 0.75;
      }
      .tab-count--on {
        background: var(--primary-color, #03a9f4);
        color: #fff;
        border-radius: 8px;
        padding: 1px 6px;
        font-size: 0.7rem;
        font-weight: 700;
        opacity: 1;
        letter-spacing: 0.5px;
      }

      /* ---- Hub welcome ---- */
      .hub-welcome {
        padding: 10px 2px 6px;
      }
      .hub-welcome-text {
        font-size: 0.82rem;
        color: var(--secondary-text-color, #888);
        line-height: 1.5;
        margin: 0;
      }

      /* ---- Hub header & footer ---- */
      .hub-header {
        display: flex;
        align-items: baseline;
        gap: 8px;
        padding: 4px 0 12px;
        border-bottom: 2px solid var(--primary-color, #03a9f4);
        margin-bottom: 4px;
      }
      .hub-title {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--primary-text-color, #212121);
        letter-spacing: 0.3px;
      }
      .hub-version {
        font-size: 0.75rem;
        font-weight: 600;
        color: var(--primary-color, #03a9f4);
        background: color-mix(in srgb, var(--primary-color, #03a9f4) 12%, transparent);
        padding: 1px 7px;
        border-radius: 10px;
      }
      .hub-footer {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        padding: 14px 0 4px;
        margin-top: 8px;
        border-top: 1px solid var(--divider-color, #ddd);
      }
      .hub-footer-love {
        font-size: 0.8rem;
        color: var(--secondary-text-color, #888);
      }
      .hub-footer-love strong {
        color: var(--primary-text-color, #212121);
      }
      .hub-footer-links {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
        justify-content: center;
      }
      .hub-footer-link {
        font-size: 0.78rem;
        color: var(--primary-color, #03a9f4);
        text-decoration: none;
        padding: 4px 10px;
        border: 1px solid var(--primary-color, #03a9f4);
        border-radius: 14px;
        transition: background 0.15s;
      }
      .hub-footer-link:hover {
        background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
      }
      .hub-footer-star {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 0.82rem;
        font-weight: 600;
        color: #fff;
        background: linear-gradient(90deg, #f7a92b 0%, #f4731a 100%);
        text-decoration: none;
        padding: 6px 18px;
        border-radius: 20px;
        box-shadow: 0 2px 8px rgba(244,115,26,0.35);
        transition: filter 0.15s, transform 0.15s;
        letter-spacing: 0.01em;
      }
      .hub-footer-star:hover {
        filter: brightness(1.1);
        transform: scale(1.04);
      }
      .hub-footer-bmc img {
        height: 32px;
        display: block;
        border-radius: 6px;
      }

      /* ---- Hub & spoke navigation ---- */
      .hub-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        padding: 8px 0 4px;
      }
      .hub-tile {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 18px 8px;
        border: 1px solid var(--divider-color, #ddd);
        border-radius: 12px;
        background: var(--card-background-color, #fff);
        cursor: pointer;
        transition: background 0.15s, border-color 0.15s;
        font-family: inherit;
      }
      .hub-tile:hover {
        background: var(--secondary-background-color, #f5f5f5);
        border-color: var(--primary-color, #03a9f4);
      }
      .hub-tile--wide {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        gap: 14px;
        padding: 14px 16px;
        width: 100%;
        margin-top: 6px;
        margin-bottom: 10px;
        border-color: var(--primary-color, #03a9f4);
        background: color-mix(in srgb, var(--primary-color, #03a9f4) 6%, var(--card-background-color, #fff));
        box-sizing: border-box;
      }
      .hub-tile--wide:hover {
        background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, var(--card-background-color, #fff));
      }
      .hub-tile--wide .hub-tile-icon {
        font-size: 2rem;
        flex-shrink: 0;
      }
      .hub-tile-text {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
        flex: 1;
        min-width: 0;
      }
      .hub-tile--wide .hub-tile-label {
        text-align: left;
        font-size: 0.95rem;
      }
      .hub-tile--wide .hub-tile-desc {
        text-align: left;
      }
      .hub-badge--alerts {
        position: relative;
        top: auto;
        right: auto;
        min-width: 22px;
        height: 22px;
        padding: 0 7px;
        border-radius: 11px;
        background: var(--primary-color, #03a9f4);
        color: #fff;
        font-size: 0.78rem;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .hub-tile-icon {
        font-size: 1.8rem;
        line-height: 1;
      }
      .hub-tile-label {
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--primary-text-color, #212121);
        text-align: center;
      }
      .hub-tile-desc {
        font-size: 0.7rem;
        color: var(--secondary-text-color, #888);
        text-align: center;
        line-height: 1.3;
      }
      .hub-badge {
        position: absolute;
        top: 6px;
        right: 8px;
        min-width: 18px;
        height: 18px;
        padding: 0 5px;
        border-radius: 9px;
        background: var(--secondary-text-color, #888);
        color: #fff;
        font-size: 0.7rem;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
      }
      .hub-badge--on {
        background: var(--success-color, #4caf50);
      }

      /* ---- Section header (back button) ---- */
      .section-header {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 16px;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--divider-color, #ddd);
      }
      .section-back-btn {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        border: 1px solid var(--divider-color, #ddd);
        border-radius: 20px;
        background: none;
        cursor: pointer;
        font-size: 0.85rem;
        color: var(--primary-color, #03a9f4);
        font-family: inherit;
        transition: background 0.15s;
      }
      .section-back-btn:hover {
        background: var(--secondary-background-color, #f5f5f5);
      }
      .section-header-title {
        font-size: 1rem;
        font-weight: 600;
        color: var(--primary-text-color, #212121);
      }

      /* ---- Form rows ---- */
      .form-row {
        margin-bottom: 16px;
      }
      .form-row ha-select,
      .form-row ha-input {
        width: 100%;
      }

      .form-row--two-col {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      .form-row--two-col ha-input { width: 100%; }

      .form-row-inline {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 0;
      }
      .helper-text {
        font-size: 0.85rem;
        color: var(--secondary-text-color, #888);
        margin-top: 4px;
      }
      .auto-icon-preview {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-top: 6px;
        padding: 4px 10px 4px 6px;
        border-radius: 12px;
        background: var(--primary-color, #03a9f4);
        color: var(--text-primary-color, #fff);
        font-size: 0.8rem;
        opacity: 0.85;
      }
      .auto-icon-preview ha-icon {
        --mdc-icon-size: 16px;
      }
      .icon-color-row {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 8px;
      }
      .icon-color-row ha-input {
        flex: 1;
      }
      .icon-color-swatch {
        width: 38px;
        height: 38px;
        padding: 2px;
        border: 1px solid var(--divider-color, #ccc);
        border-radius: 6px;
        cursor: pointer;
        background: none;
        flex-shrink: 0;
      }
      .current-state-hint {
        color: var(--primary-color, #03a9f4);
        margin-top: 2px;
      }
      .current-state-hint strong {
        font-family: monospace;
      }

      /* ---- Alert list ---- */
      .alerts-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      .alerts-count {
        font-size: 0.9rem;
        color: var(--secondary-text-color, #888);
      }
      .alert-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 14px;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 10px;
        margin-bottom: 6px;
        cursor: pointer;
        background: var(--card-background-color, #fff);
        user-select: none;
      }
      .alert-item:hover {
        background: var(--secondary-background-color, #f5f5f5);
      }
      .alert-item--disabled .alert-icon-badge,
      .alert-item--disabled .alert-summary-text {
        opacity: 0.45;
      }
      .alert-off-badge {
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.5px;
        padding: 2px 6px;
        border-radius: 6px;
        color: var(--secondary-text-color, #888);
        border: 1px solid var(--divider-color, #e0e0e0);
        white-space: nowrap;
      }
      /* Control + label row. Replaces ha-formfield, which Home Assistant removed
         from its frontend (2026.11), leaving the toggles without labels (#246). */
      .atc-ff {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 40px;
      }
      .atc-ff-label {
        font-size: 0.9rem;
        line-height: 1.3;
        color: var(--primary-text-color, #212121);
      }
      .alert-item.is-editing {
        border-color: var(--primary-color, #03a9f4);
        background: color-mix(in srgb, var(--primary-color, #03a9f4) 8%, var(--card-background-color, #fff));
      }
      /* ▼ indicator — purely decorative on the compact row */
      .alert-expand-indicator::before {
        content: "▼";
        font-size: 0.85rem;
        color: var(--secondary-text-color, #888);
      }
      .alert-item.is-editing .alert-expand-indicator::before {
        content: "▲";
      }
      /* Edit panel — appears below the list for the selected alert */
      .alert-edit-panel {
        border: 2px solid var(--primary-color, #03a9f4);
        border-radius: 10px;
        margin-bottom: 12px;
        overflow: hidden;
      }
      .alert-edit-panel-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 14px;
        background: color-mix(in srgb, var(--primary-color, #03a9f4) 12%, var(--card-background-color, #fff));
        font-weight: 600;
        font-size: 0.95rem;
      }
      .alert-edit-close {
        font-size: 1rem;
        line-height: 1;
      }
      .alert-expand-indicator {
        flex-shrink: 0;
        pointer-events: none;
      }
      .alert-icon-badge {
        font-size: 1.3rem;
        flex-shrink: 0;
      }
      .alert-summary-text {
        flex: 1;
        min-width: 0;
      }
      .alert-entity-label {
        font-size: 0.95rem;
        font-weight: 600;
        color: var(--primary-text-color, #212121);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .alert-msg-label {
        font-size: 0.85rem;
        color: var(--secondary-text-color, #888);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .alert-prio-badge {
        font-size: 0.75rem;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 20px;
        flex-shrink: 0;
        white-space: nowrap;
      }
      .prio-1 { background: #ffebee; color: #e53935; }
      .prio-2 { background: #fff3e0; color: #e65100; }
      .prio-3 { background: #e3f2fd; color: #1565c0; }
      .prio-4 { background: #f5f5f5; color: #757575; }

      .alert-actions {
        display: flex;
        gap: 4px;
        flex-shrink: 0;
      }
      .btn-icon {
        background: none;
        border: none;
        cursor: pointer;
        padding: 4px 6px;
        border-radius: 6px;
        font-size: 0.9rem;
        color: var(--secondary-text-color, #888);
      }
      .btn-icon:hover {
        background: var(--secondary-background-color, #f0f0f0);
        color: var(--primary-text-color, #212121);
      }
      .btn-delete {
        color: #e53935 !important;
      }

      .alert-form {
        padding: 14px;
        background: var(--secondary-background-color, #f9f9f9);
        border-top: 1px solid var(--divider-color, #e0e0e0);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .alert-form ha-entity-picker,
      .alert-form ha-input,
      .alert-form ha-select {
        width: 100%;
      }
      .theme-priority-row {
        display: flex;
        gap: 10px;
        align-items: flex-start;
      }
      .theme-priority-theme {
        flex: 2;
        min-width: 0;
      }
      .theme-priority-priority {
        flex: 1;
        min-width: 0;
      }
      .theme-priority-theme ha-select,
      .theme-priority-priority ha-select {
        width: 100%;
      }
      .alert-mode-selector {
        display: flex;
        background: var(--secondary-background-color, #f5f5f5);
        border-radius: 10px;
        padding: 3px;
        gap: 3px;
        margin-bottom: 8px;
      }
      .alert-mode-btn {
        flex: 1;
        padding: 8px 10px;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-size: 0.82rem;
        font-weight: 500;
        background: transparent;
        color: var(--secondary-text-color, #888);
        transition: background 0.18s, color 0.18s, box-shadow 0.18s;
        white-space: nowrap;
      }
      .alert-mode-btn.active {
        background: var(--card-background-color, #fff);
        color: var(--primary-color, #03a9f4);
        box-shadow: 0 1px 4px rgba(0,0,0,0.13);
      }
      .atc-dc-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0 2px; }
      .atc-dc-chip {
        display: inline-flex; align-items: center; gap: 4px;
        padding: 2px 4px 2px 10px; border-radius: 12px; font-size: 0.82rem;
        background: var(--secondary-background-color, #eee); color: var(--primary-text-color, #212121);
        border: 1px solid var(--divider-color, rgba(0,0,0,0.12));
      }
      .atc-dc-chip button {
        border: none; background: none; cursor: pointer; padding: 0 4px;
        color: var(--secondary-text-color, #727272); font-size: 0.8rem; line-height: 1;
      }
      .filter-count-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: none;
        border: none;
        padding: 2px 0;
        cursor: pointer;
        font-size: 0.85rem;
      }
      .filter-count-chevron {
        font-size: 0.7rem;
        color: var(--secondary-text-color, #888);
      }
      .visible-to-user-list {
        margin-top: 4px;
        display: flex;
        flex-direction: column;
        gap: 2px;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 6px;
        padding: 4px 8px;
        max-height: 200px;
        overflow-y: auto;
      }
      .filter-entity-list {
        margin-top: 6px;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 6px;
        overflow: hidden;
        max-height: 200px;
        overflow-y: auto;
      }
      .filter-invert-btn {
        display: block;
        width: 100%;
        margin: 4px 0;
        padding: 4px 8px;
        background: var(--secondary-background-color, #f5f5f5);
        border: 1px solid var(--divider-color, #ddd);
        border-radius: 4px;
        font-size: 0.8rem;
        cursor: pointer;
        text-align: center;
        color: var(--primary-text-color);
      }
      .filter-invert-btn:hover {
        background: var(--primary-color, #03a9f4);
        color: white;
        border-color: var(--primary-color, #03a9f4);
      }
      .filter-entity-tip {
        font-size: 0.75rem;
        color: var(--secondary-text-color, #888);
        padding: 5px 10px;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
        font-style: italic;
      }
      .filter-entity-row {
        display: grid;
        grid-template-columns: auto 1fr 1.4fr auto;
        gap: 8px;
        padding: 5px 10px;
        font-size: 0.8rem;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
        align-items: center;
        cursor: pointer;
        transition: background 0.15s;
      }
      .filter-entity-row:last-child { border-bottom: none; }
      .filter-entity-row:hover { background: var(--secondary-background-color, #f5f5f5); }
      .filter-entity-excluded {
        opacity: 0.4;
        text-decoration: line-through;
      }
      .filter-entity-toggle {
        font-size: 0.85rem;
        font-weight: 700;
        width: 16px;
        text-align: center;
      }
      .filter-entity-row:not(.filter-entity-excluded) .filter-entity-toggle { color: var(--success-color, #43a047); }
      .filter-entity-excluded .filter-entity-toggle { color: var(--error-color, #db4437); }
      .filter-entity-name {
        font-weight: 500;
        color: var(--primary-text-color, #212121);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .filter-entity-id {
        color: var(--secondary-text-color, #888);
        font-family: monospace;
        font-size: 0.75rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .filter-entity-state {
        color: var(--primary-color, #03a9f4);
        font-weight: 600;
        white-space: nowrap;
      }
      .form-row-2col {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      .move-btns {
        display: flex;
        gap: 6px;
        margin-top: 4px;
      }
      .btn-move {
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 6px;
        padding: 4px 10px;
        cursor: pointer;
        font-size: 0.9rem;
        color: var(--secondary-text-color, #888);
      }
      .btn-move:disabled {
        opacity: 0.4;
        cursor: default;
      }

      /* ---- Inline move col (▲▼ on alert row) ---- */
      .alert-move-col {
        display: flex;
        flex-direction: column;
        gap: 2px;
        flex-shrink: 0;
        margin-right: 6px;
      }
      .btn-move-inline {
        background: var(--secondary-background-color, #f0f0f0);
        border: 1px solid var(--divider-color, #ddd);
        border-radius: 4px;
        cursor: pointer;
        padding: 3px 7px;
        font-size: 0.85rem;
        line-height: 1;
        color: var(--secondary-text-color, #555);
        transition: background 0.15s, color 0.15s;
      }
      .btn-move-inline:hover:not(:disabled) {
        background: var(--primary-color, #03a9f4);
        color: #fff;
        border-color: transparent;
      }
      .btn-move-inline:disabled {
        opacity: 0.25;
        cursor: default;
      }

      /* ---- Add button + template dropdown row ---- */
      .add-alert-row {
        display: flex;
        gap: 8px;
        align-items: stretch;
        margin-top: 8px;
      }
      .add-alert-row .btn-add-alert { margin-top: 0; flex: 1; }
      .add-alert-template-wrap { flex: 1; margin-top: 0; position: relative; border-radius: 8px; }
      .add-alert-template-wrap .native-select { height: 100%; min-height: 40px; }
      @media (max-width: 480px) {
        .add-alert-row { flex-direction: column; }
      }
      /* First-time onboarding glow — draws attention to the templates dropdown */
      .add-alert-template-wrap.tpl-hint-glow {
        animation: tplHintPulse 2.2s ease-in-out infinite;
      }
      .add-alert-template-wrap.tpl-hint-glow::before {
        content: "✨";
        position: absolute;
        top: -8px; right: -6px;
        z-index: 2;
        font-size: 1rem;
        pointer-events: none;
        animation: tplHintSparkle 2.2s ease-in-out infinite;
      }
      @keyframes tplHintPulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(3, 169, 244, 0);   }
        50%      { box-shadow: 0 0 0 6px rgba(3, 169, 244, 0.35), 0 0 16px 2px rgba(3,169,244,0.55); }
      }
      @keyframes tplHintSparkle {
        0%, 100% { opacity: 0.55; transform: scale(0.9) rotate(-8deg); }
        50%      { opacity: 1;    transform: scale(1.15) rotate(8deg); }
      }

      /* ---- Add button ---- */
      .btn-add-alert {
        width: 100%;
        padding: 10px;
        background: var(--primary-color, #03a9f4);
        color: #fff;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-size: 1rem;
        font-weight: 500;
        margin-top: 8px;
        transition: opacity 0.2s;
      }
      .btn-add-alert:hover {
        opacity: 0.9;
      }

      /* ---- Test mode box ---- */
      .test-mode-box {
        margin-top: 16px;
        border-radius: 10px;
        border: 2px solid rgba(255, 180, 0, 0.35);
        background: rgba(255, 180, 0, 0.07);
        overflow: hidden;
      }
      .test-mode-box--active {
        border-color: rgba(255, 180, 0, 0.80);
        background: rgba(255, 180, 0, 0.15);
      }
      .test-mode-box-header {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 14px;
      }
      .test-mode-box-icon {
        font-size: 1.4rem;
        flex-shrink: 0;
      }
      .test-mode-box-text {
        flex: 1;
      }
      .test-mode-box-title {
        font-weight: 700;
        font-size: 0.95rem;
        color: var(--primary-text-color);
      }
      .test-mode-box-desc {
        font-size: 0.78rem;
        color: var(--secondary-text-color, #888);
        margin-top: 2px;
      }
      .test-mode-box-warning {
        background: rgba(255, 130, 0, 0.85);
        color: #fff;
        font-size: 0.78rem;
        font-weight: 700;
        padding: 6px 14px;
        text-align: center;
        letter-spacing: 0.02em;
      }

      /* ---- Overlay feature box ---- */
      .overlay-box {
        margin: 16px 0;
        border-radius: 12px;
        border: 2px solid rgba(3,169,244,0.25);
        background: linear-gradient(135deg, rgba(3,169,244,0.06), rgba(3,169,244,0.02));
        overflow: hidden;
        transition: border-color 0.2s, background 0.2s;
      }
      .overlay-box--active {
        border-color: rgba(3,169,244,0.6);
        background: linear-gradient(135deg, rgba(3,169,244,0.12), rgba(3,169,244,0.04));
      }
      .overlay-box-header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px 16px;
      }
      .overlay-box-icon {
        font-size: 1.6rem;
        flex-shrink: 0;
      }
      .overlay-box-text {
        flex: 1;
        min-width: 0;
      }
      .overlay-box-title {
        font-weight: 700;
        font-size: 0.95rem;
        color: var(--primary-text-color);
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .overlay-box-badge {
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 1.2px;
        background: var(--primary-color, #03a9f4);
        color: #fff;
        padding: 2px 6px;
        border-radius: 4px;
        line-height: 1.6;
      }
      .overlay-box-desc {
        font-size: 0.78rem;
        color: var(--secondary-text-color, #888);
        margin-top: 3px;
        line-height: 1.4;
      }
      .overlay-preview-wrap {
        background: rgba(0,0,0,0.1);
        padding: 10px 16px;
        display: flex;
        justify-content: center;
      }
      .overlay-preview-toast {
        display: flex;
        align-items: center;
        gap: 10px;
        background: linear-gradient(135deg,#b71c1c,#c62828);
        border-left: 3px solid #ff5252;
        border-radius: 8px;
        padding: 8px 12px;
        color: #fff;
        font-size: 12px;
        max-width: 340px;
        width: 100%;
      }
      .overlay-preview-badge {
        font-size: 9px;
        opacity: 0.75;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 2px;
      }
      .overlay-preview-msg {
        font-weight: 600;
        font-size: 12px;
        line-height: 1.3;
      }
      .overlay-how-it-works {
        font-size: 0.8rem;
        color: var(--primary-color, #03a9f4);
        padding: 8px 16px;
        line-height: 1.4;
        border-top: 1px solid rgba(3,169,244,0.15);
      }
      .overlay-controls {
        padding: 12px 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        border-top: 1px solid rgba(3,169,244,0.15);
      }
      .overlay-controls ha-input {
        width: 100%;
      }

      /* ---- Empty state ---- */
      .empty-alerts {
        text-align: center;
        padding: 24px 16px;
        color: var(--secondary-text-color, #888);
        font-size: 0.95rem;
        border: 2px dashed var(--divider-color, #e0e0e0);
        border-radius: 10px;
        margin-bottom: 12px;
      }

      /* ---- Native theme select ---- */
      .native-select-wrap {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .native-select-label {
        font-size: 0.85rem;
        color: var(--secondary-text-color, #888);
        font-weight: 500;
      }
      .native-select {
        width: 100%;
        padding: 10px 12px;
        border: 1px solid var(--divider-color, #ccc);
        border-radius: 6px;
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #212121);
        font-size: 1rem;
        cursor: pointer;
        appearance: auto;
      }
      .native-select:focus {
        outline: none;
        border-color: var(--primary-color, #03a9f4);
      }

      /* ---- Version badge ---- */
      .version-badge {
        font-size: 0.7rem;
        color: var(--secondary-text-color, #aaa);
        text-align: right;
        margin-top: 20px;
        padding-top: 12px;
        border-top: 1px solid var(--divider-color, #f0f0f0);
      }

      /* ---- Section divider (Conditions / Actions) ---- */
      .section-divider {
        font-size: 0.70rem;
        font-weight: 700;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        color: var(--secondary-text-color, #888);
        margin: 16px 0 8px;
        padding-bottom: 4px;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
      }

      /* ---- Extra row (condition / action) ---- */
      .extra-row {
        background: var(--secondary-background-color, #f8f8f8);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 8px;
        padding: 10px 12px;
        margin-bottom: 8px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .extra-row-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .extra-row-label {
        font-size: 0.75rem;
        font-weight: 600;
        color: var(--secondary-text-color, #666);
        letter-spacing: 0.5px;
      }
      .btn-delete-small {
        background: none;
        border: 1px solid var(--error-color, #f44336);
        color: var(--error-color, #f44336);
        border-radius: 4px;
        padding: 2px 8px;
        font-size: 0.72rem;
        cursor: pointer;
        transition: background 0.15s;
      }
      .btn-delete-small:hover {
        background: rgba(244, 67, 54, 0.08);
      }
      .btn-add-small {
        background: rgba(3, 169, 244, 0.08);
        border: 1px dashed var(--primary-color, #03a9f4);
        color: var(--primary-color, #03a9f4);
        border-radius: 6px;
        padding: 6px 12px;
        font-size: 0.80rem;
        cursor: pointer;
        width: 100%;
        margin-top: 2px;
        transition: background 0.15s;
      }
      .btn-add-small:hover {
        background: rgba(3, 169, 244, 0.16);
      }
    `;
  }
}

// ---------------------------------------------------------------------------
// Registration
// ---------------------------------------------------------------------------
if (!customElements.get("alert-ticker-card-editor")) {
  customElements.define("alert-ticker-card-editor", AlertTickerCardEditor);
}
