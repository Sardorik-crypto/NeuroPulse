import React, { useState, useEffect, useRef } from 'react';
import {
  Activity,
  Brain,
  Moon,
  Sun,
  Zap,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Shield,
  Plus,
  Pencil,
  Trash2,
  Search,
  BarChart3,
  Clock,
  Sparkles,
  ArrowRight,
  Globe,
  Sliders,
  BookOpen,
  Users,
  X,
  Check,
  TrendingUp,
  Coffee,
  BatteryCharging,
  Award,
  ChevronRight
} from 'lucide-react';

const TRANSLATIONS = {
  ru: {
    brandTag: 'Когнитивная гигиена и восстановление',
    nav: {
      checkin: 'Чек-ин',
      test: 'Тест реакции',
      protocols: 'Практики',
      analytics: 'Аналитика',
      science: 'База знаний',
      pricing: 'Тарифы',
      admin: 'Админ-панель'
    },
    hero: {
      badge: 'Без дорогих браслетов • 30 секунд в день',
      title: 'Верните ясность ума за 5 минут, когда голова перегружена',
      subtitle:
        'NeuroPulse связывает качество вашего сна, дневную когнитивную нагрузку и уровень стресса — и сразу подбирает короткий научно обоснованный протокол восстановления.',
      ctaPrimary: 'Пройти 30-сек чек-ин',
      ctaSecondary: 'Тест скорости реакции',
      stat1Val: '+28%',
      stat1Label: 'к дневной концентрации',
      stat2Val: '-22 мин',
      stat2Label: 'быстрее засыпание вечером',
      stat3Val: '3–7 мин',
      stat3Label: 'длительность протокола'
    },
    checkin: {
      title: 'Быстрый чек-ин состояния',
      subtitle: 'Отметьте сон и текущую нагрузку — алгоритм подберет точечную практику прямо сейчас',
      sleepLabel: 'Сколько часов вы спали?',
      hoursUnit: 'ч',
      loadLabel: 'Когнитивная нагрузка и «туман в голове»',
      stressLabel: 'Уровень внутреннего напряжения / стресса',
      low: 'Низкий',
      high: 'Высокий',
      submitBtn: 'Рассчитать индекс и подобрать практику',
      scoreTitle: 'Индекс восстановления',
      recommendedTitle: 'Рекомендованный протокол сейчас',
      startPractice: 'Запустить практику',
      savedNotice: 'Чек-ин сохранен в журнал и доступен в админ-панели'
    },
    reaction: {
      title: '15-секундный тест нейроутомления',
      subtitle: 'Объективная проверка скорости реакции (5 раундов) без угадывания',
      idleTitle: 'Проверьте скорость отклика нервной системы',
      idleDesc: 'Нажимайте на экран сразу, как только круг станет изумрудно-зеленым.',
      startBtn: 'Начать тест (5 раундов)',
      waitTitle: 'Ждите зеленый сигнал...',
      waitDesc: 'Не нажимайте раньше времени',
      goTitle: 'ЖМИТЕ СЕЙЧАС!',
      tooEarlyTitle: 'Слишком рано!',
      tooEarlyDesc: 'Дождитесь зеленого цвета. Нажмите, чтобы продолжить.',
      round: 'Раунд',
      of: 'из',
      resultTitle: 'Ваш средний отклик',
      ms: 'мс',
      retryBtn: 'Пройти заново',
      verdictFresh: 'Отличная нейропластичность! Мозг в высоком тонусе.',
      verdictNormal: 'Умеренная нагрузка. Подойдет 4-минутная визуальная разгрузка.',
      verdictTired: 'Признаки когнитивного утомления. Рекомендуем протокол NSDR на 5 минут.'
    },
    protocols: {
      title: 'Библиотека микропрактик',
      subtitle: 'Прикладные протоколы без эзотерики: дыхание, NSDR, циркадная активация и вечернее торможение',
      filterAll: 'Все',
      filterFocus: 'Фокус',
      filterStress: 'Антистресс',
      filterEnergy: 'Энергия',
      filterSleep: 'Сон',
      minutes: 'мин',
      launch: 'Запустить',
      playerTitle: 'Активная сессия',
      inhale: 'Глубокий вдох',
      hold: 'Пауза',
      exhale: 'Медленный выдох',
      beforeState: 'Состояние ДО практики (1–10)',
      afterState: 'Состояние ПОСЛЕ практики (1–10)',
      completeBtn: 'Завершить и зафиксировать эффект',
      completedToast: 'Отлично! Эффект восстановления зафиксирован.'
    },
    analytics: {
      title: 'Аналитика связей «Сон → Нагрузка → Эффект»',
      subtitle: 'Понятные выводы вместо перегруженных графиков фаз сна',
      insightTitle: 'Главный инсайт недели',
      insightText:
        'В дни, когда вы выполняли 5-минутную разгрузку до 16:00, вечернее засыпание происходило на 22 минуты быстрее, а утренний индекс бодрости был выше на 19%.',
      chartTitle: 'Динамика индекса восстановления за 7 дней',
      caffeineTitle: 'Окно кофеина сегодня',
      caffeineDesc: 'Чтобы не нарушить глубокий сон, последний эспрессо лучше выпить до 14:30.',
      days: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
    },
    science: {
      title: 'Научная база и протоколы',
      subtitle: 'Почему короткие дневные переключения работают эффективнее лишней чашки кофе'
    },
    pricing: {
      title: 'Тарифы и ранний доступ',
      subtitle: 'Начните бесплатно или оформите Pro-доступ для команды и личной продуктивности',
      freeName: 'Старт (Freemium)',
      freePrice: '$0',
      freePeriod: 'навсегда',
      freeFeatures: [
        'Утренний и дневной чек-ин за 30 секунд',
        'Базовый журнал сна и нагрузки',
        '3 универсальные практики по 3 минуты'
      ],
      proName: 'NeuroPulse Pro',
      proPrice: '$6',
      proPeriod: '/ месяц',
      proFeatures: [
        'Полная библиотека из 15+ протоколов (NSDR, дыхание, сон)',
        '15-секундный тест нейроутомления без ограничений',
        'Еженедельные отчеты корреляций и окно кофеина'
      ],
      b2bName: 'Команды / B2B',
      b2bPrice: '$4',
      b2bPeriod: '/ сотрудник',
      b2bFeatures: [
        'Профилактика выгорания для IT и продуктовых команд',
        'Анонимный дашборд уровня нагрузки отдела',
        'Интеграция со Slack и Telegram-ботом'
      ],
      selectPlan: 'Оставить заявку',
      modalTitle: 'Заявка на подключение',
      namePlaceholder: 'Ваше имя',
      emailPlaceholder: 'Email или @telegram',
      sendBtn: 'Отправить заявку',
      sentSuccess: 'Заявка принята! Она уже отображается в админ-панели.'
    },
    admin: {
      title: 'Панель управления (CRUD)',
      subtitle: 'Управление протоколами, базой знаний, заявками пользователей и журналом чек-инов',
      tabs: {
        protocols: 'Протоколы практик',
        articles: 'База знаний',
        leads: 'Заявки на доступ',
        logs: 'Журнал чек-инов'
      },
      addBtn: 'Добавить запись',
      searchPlaceholder: 'Поиск по названию или категории...',
      actions: 'Действия',
      edit: 'Изменить',
      delete: 'Удалить',
      save: 'Сохранить',
      cancel: 'Отмена',
      modalCreate: 'Создать новую запись',
      modalEdit: 'Редактировать запись',
      fieldTitleRu: 'Название (RU)',
      fieldTitleUz: 'Название (OʻZ)',
      fieldDescRu: 'Описание / Инструкция (RU)',
      fieldDescUz: 'Описание / Инструкция (OʻZ)',
      fieldCategory: 'Категория',
      fieldDuration: 'Длительность (мин)',
      fieldTriggerRu: 'Триггер (RU)',
      fieldTriggerUz: 'Триггер (OʻZ)',
      emptyList: 'Записи не найдены'
    },
    footer: {
      rights: '© 2026 NeuroPulse. Когнитивная гигиена и восстановление.',
      note: 'Прототип стартапа с двуязычным интерфейсом (RU / OʻZ) и CRUD-админкой'
    }
  },
  uz: {
    brandTag: 'Kognitiv gigiyena va tiklanish',
    nav: {
      checkin: 'Chek-in',
      test: 'Reaksiya testi',
      protocols: 'Amaliyotlar',
      analytics: 'Tahlil',
      science: 'Bilimlar bazasi',
      pricing: 'Tariflar',
      admin: 'Admin-panel'
    },
    hero: {
      badge: 'Qimmat bilaguzuklarsiz • Kuniga 30 soniya',
      title: 'Bosh charchaganda 5 daqiqada fikr tiniqligini qaytaring',
      subtitle:
        'NeuroPulse uyqu sifati, kunduzgi kognitiv yuklama va stress darajasini bogʻlaydi — va shu zahoti qisqa ilmiy asoslangan tiklanish protokolini tanlab beradi.',
      ctaPrimary: '30 soniyalik chek-indan oʻtish',
      ctaSecondary: 'Reaksiya tezligi testi',
      stat1Val: '+28%',
      stat1Label: 'kunduzgi diqqat jamlanishi',
      stat2Val: '-22 daq',
      stat2Label: 'kechqurun tezroq uxlash',
      stat3Val: '3–7 daq',
      stat3Label: 'protokol davomiyligi'
    },
    checkin: {
      title: 'Holatni tezkor tekshirish (Chek-in)',
      subtitle: 'Uyqu va joriy yuklamani belgilang — algoritm hozirning oʻzida mos amaliyotni tanlaydi',
      sleepLabel: 'Necha soat uxladingiz?',
      hoursUnit: 'soat',
      loadLabel: 'Kognitiv yuklama va boshdagi charchoq',
      stressLabel: 'Ichki zoʻriqish / stress darajasi',
      low: 'Past',
      high: 'Yuqori',
      submitBtn: 'Indeksni hisoblash va amaliyot tanlash',
      scoreTitle: 'Tiklanish indeksi',
      recommendedTitle: 'Hozir uchun tavsiya etilgan protokol',
      startPractice: 'Amaliyotni boshlash',
      savedNotice: 'Chek-in jurnalga saqlandi va admin-panelda koʻrinadi'
    },
    reaction: {
      title: '15 soniyalik neyrocharchoq testi',
      subtitle: 'Taxminlarsiz reaksiya tezligini obyektiv tekshirish (5 raund)',
      idleTitle: 'Asab tizimi javob tezligini tekshiring',
      idleDesc: 'Doira zumrad-yashil rangga kirishi bilanoq ekranga bosing.',
      startBtn: 'Testni boshlash (5 raund)',
      waitTitle: 'Yashil signalni kuting...',
      waitDesc: 'Vaqtidan oldin bosmang',
      goTitle: 'HOZIR BOSING!',
      tooEarlyTitle: 'Juda erta!',
      tooEarlyDesc: 'Yashil rangni kuting. Davom etish uchun bosing.',
      round: 'Raund',
      of: 'dan',
      resultTitle: 'Oʻrtacha javob tezligingiz',
      ms: 'ms',
      retryBtn: 'Qayta topshirish',
      verdictFresh: 'Ajoyib neyroplastiklik! Miya yuqori tonusda.',
      verdictNormal: 'Oʻrtacha yuklama. 4 daqiqalik vizual dam olish mos keladi.',
      verdictTired: 'Kognitiv charchoq belgilari. 5 daqiqalik NSDR protokolini tavsiya qilamiz.'
    },
    protocols: {
      title: 'Mikroamaliyotlar kutubxonasi',
      subtitle: 'Ezoterikasiz amaliy protokollar: nafas olish, NSDR, sirkad faollashtirish va kechki tinchlanish',
      filterAll: 'Barchasi',
      filterFocus: 'Diqqat',
      filterStress: 'Antistress',
      filterEnergy: 'Energiya',
      filterSleep: 'Uyqu',
      minutes: 'daq',
      launch: 'Boshlash',
      playerTitle: 'Faol sessiya',
      inhale: 'Chuqur nafas olish',
      hold: 'Pauza',
      exhale: 'Sekin nafas chiqarish',
      beforeState: 'Amaliyotdan OLDINGI holat (1–10)',
      afterState: 'Amaliyotdan KEYINGI holat (1–10)',
      completeBtn: 'Yakunlash va natijani saqlash',
      completedToast: 'Ajoyib! Tiklanish samarasi qayd etildi.'
    },
    analytics: {
      title: '«Uyqu → Yuklama → Samara» bogʻliqlik tahlili',
      subtitle: 'Murakkab uyqu fazalari grafiklari oʻrniga aniq xulosalar',
      insightTitle: 'Haftaning asosiy xulosasi',
      insightText:
        'Soat 16:00 gacha 5 daqiqalik yengillashish amaliyotini bajargan kunlaringizda kechqurun uxlash 22 daqiqa tezroq sodir boʻldi, ertalabki tetiklik indeksi esa 19% yuqori boʻldi.',
      chartTitle: '7 kunlik tiklanish indeksi dinamikasi',
      caffeineTitle: 'Bugungi kofein oynasi',
      caffeineDesc: 'Chuqur uyquga xalaqit bermaslik uchun oxirgi qahvani soat 14:30 gacha ichgan maʼqul.',
      days: ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya']
    },
    science: {
      title: 'Ilmiy baza va protokollar',
      subtitle: 'Nima uchun qisqa kunduzgi tanaffuslar ortiqcha bir finjon qahvadan samaraliroq ishlaydi'
    },
    pricing: {
      title: 'Tariflar va erta kirish',
      subtitle: 'Bepul boshlang yoki jamoa va shaxsiy samaradorlik uchun Pro-tarifni tanlang',
      freeName: 'Start (Freemium)',
      freePrice: '$0',
      freePeriod: 'doimiy',
      freeFeatures: [
        '30 soniyalik ertalabki va kunduzgi chek-in',
        'Uyqu va yuklama asosiy jurnali',
        '3 daqiqalik 3 ta universal amaliyot'
      ],
      proName: 'NeuroPulse Pro',
      proPrice: '$6',
      proPeriod: '/ oyiga',
      proFeatures: [
        '15+ protokollardan iborat toʻliq kutubxona (NSDR, nafas, uyqu)',
        'Cheklovsiz 15 soniyalik neyrocharchoq testi',
        'Haftalik bogʻliqlik hisobotlari va kofein oynasi'
      ],
      b2bName: 'Jamoalar / B2B',
      b2bPrice: '$4',
      b2bPeriod: '/ xodim',
      b2bFeatures: [
        'IT va mahsulot jamoalari uchun charchashning oldini olish',
        'Boʻlim yuklamasi darajasining anonim dashbordi',
        'Slack va Telegram-bot bilan integratsiya'
      ],
      selectPlan: 'Ariza qoldirish',
      modalTitle: 'Ulanish uchun ariza',
      namePlaceholder: 'Ismingiz',
      emailPlaceholder: 'Email yoki @telegram',
      sendBtn: 'Arizani yuborish',
      sentSuccess: 'Ariza qabul qilindi! U allaqachon admin-panelda koʻrinmoqda.'
    },
    admin: {
      title: 'Boshqaruv paneli (CRUD)',
      subtitle: 'Protokollar, bilimlar bazasi, foydalanuvchi arizalari va chek-in jurnalini boshqarish',
      tabs: {
        protocols: 'Amaliyot protokollari',
        articles: 'Bilimlar bazasi',
        leads: 'Ulanish arizalari',
        logs: 'Chek-in jurnali'
      },
      addBtn: 'Yozuv qoʻshish',
      searchPlaceholder: 'Nomi yoki toifasi boʻyicha qidirish...',
      actions: 'Amallar',
      edit: 'Tahrirlash',
      delete: 'Oʻchirish',
      save: 'Saqlash',
      cancel: 'Bekor qilish',
      modalCreate: 'Yangi yozuv yaratish',
      modalEdit: 'Yozuvni tahrirlash',
      fieldTitleRu: 'Nomi (RU)',
      fieldTitleUz: 'Nomi (OʻZ)',
      fieldDescRu: 'Tavsif / Koʻrsatma (RU)',
      fieldDescUz: 'Tavsif / Koʻrsatma (OʻZ)',
      fieldCategory: 'Toifa',
      fieldDuration: 'Davomiyligi (daq)',
      fieldTriggerRu: 'Trigger (RU)',
      fieldTriggerUz: 'Trigger (OʻZ)',
      emptyList: 'Yozuvlar topilmadi'
    },
    footer: {
      rights: '© 2026 NeuroPulse. Kognitiv gigiyena va tiklanish.',
      note: 'Ikki tilli interfeys (RU / OʻZ) va CRUD admin-panelli startap prototipi'
    }
  }
};

const INITIAL_PROTOCOLS = [
  {
    id: 'p1',
    category: 'stress',
    duration: 3,
    title_ru: 'Физиологический вздох (Double Inhale)',
    title_uz: 'Fiziologik nafas (Double Inhale)',
    trigger_ru: 'Острый стресс, раздражение, скачок пульса',
    trigger_uz: 'Oʻtkir stress, asabiylashish, yurak urishi tezlashishi',
    desc_ru: 'Двойной вдох носом (глубокий + короткий довдох) и длинный, плавный выдох ртом. Мгновенно снижает активность симпатической нервной системы.',
    desc_uz: 'Burun orqali ikki marta nafas olish (chuqur + qisqa qoʻshimcha) va ogʻiz orqali uzun, ravon nafas chiqarish. Simpatik asab tizimi faolligini darhol pasaytiradi.'
  },
  {
    id: 'p2',
    category: 'focus',
    duration: 5,
    title_ru: 'Протокол NSDR (Неглубокий сон без засыпания)',
    title_uz: 'NSDR protokoli (Uxlamasdan chuqur dam olish)',
    trigger_ru: 'Послеобеденный «туман в голове» и перегруз памяти',
    trigger_uz: 'Tushlikdan keyingi bosh charchogʻi va xotira zoʻriqishi',
    desc_ru: 'Направленное сканирование тела с замедлением дыхания. Восстанавливает уровень дофамина в полосатом теле и возвращает способность к глубокой работе.',
    desc_uz: 'Nafasni sekinlashtirgan holda tanani yoʻnaltirilgan skanerlash. Dofamin darajasini tiklaydi va chuqur ishlash qobiliyatini qaytaradi.'
  },
  {
    id: 'p3',
    category: 'energy',
    duration: 4,
    title_ru: 'Панорамная расфокусировка + циркадный свет',
    title_uz: 'Panoramali nigoh + sirkad yorugʻlik',
    trigger_ru: 'Сонливость после 3+ часов непрерывного экрана',
    trigger_uz: '3+ soatlik uzluksiz ekrandan keyingi uyquchanlik',
    desc_ru: 'Перевод взгляда из туннельного фокуса монитора в панорамное зрение (180°) у окна + ритмичное дыхание для мягкой активации без кофеина.',
    desc_uz: 'Nigohni monitorning tor fokusidan deraza oldida panoramali koʻrishga (180°) oʻtkazish + kofeinsiz yumshoq faollashish uchun ritmik nafas olish.'
  },
  {
    id: 'p4',
    category: 'sleep',
    duration: 6,
    title_ru: 'Вечерняя выгрузка задач и торможение 4-7-8',
    title_uz: 'Vazifalarni kechki tushirish va 4-7-8 tinchlanish',
    trigger_ru: '«Мысленная жвачка» перед сном, трудности с засыпанием',
    trigger_uz: 'Uyqudan oldingi tinimsiz oʻylar, uxlab qolish qiyinligi',
    desc_ru: 'Фиксация 3 главных задач на завтра на бумаге и дыхательный цикл 4-7-8 для снижения кортизола и плавного перехода ко сну.',
    desc_uz: 'Ertangi 3 ta asosiy vazifani qogʻozga tushirish va kortizolni pasaytirib uyquga ravon oʻtish uchun 4-7-8 nafas sikli.'
  }
];

const INITIAL_ARTICLES = [
  {
    id: 'a1',
    category: 'focus',
    duration: 4,
    title_ru: 'Почему кофе после 15:00 крадет глубокий сон даже если вы легко засыпаете',
    title_uz: 'Nima uchun soat 15:00 dan keyingi qahva oson uxlasangiz ham chuqur uyquni oʻgʻirlaydi',
    trigger_ru: 'Период полувыведения кофеина: 5–7 часов',
    trigger_uz: 'Kofeinning yarim chiqarilish davri: 5–7 soat',
    desc_ru: 'Кофеин блокирует аденозиновые рецепторы. Даже если вы засыпаете вовремя, архитектура медленноволнового сна сокращается на 15–20%, вызывая утреннюю разбитость.',
    desc_uz: 'Kofein adenozin retseptorlarini bloklaydi. Vaqtida uxlasangiz ham, sekin toʻlqinli chuqur uyqu ulushi 15–20% ga qisqaradi va ertalabki lanjlikka olib keladi.'
  },
  {
    id: 'a2',
    category: 'stress',
    duration: 3,
    title_ru: 'Как 5 минут NSDR компенсируют 1 час недосыпа',
    title_uz: '5 daqiqalik NSDR qanday qilib 1 soatlik uyqu yetishmovchiligini qoplaydi',
    trigger_ru: 'Нейробиология восстановления внимания',
    trigger_uz: 'Diqqatni tiklash neyrobiologiyasi',
    desc_ru: 'Исследования показывают, что короткие протоколы осознанного глубокого расслабления снижают частоту сердечных сокращений и восстанавливают когнитивный контроль без сонливости.',
    desc_uz: 'Tadqiqotlar shuni koʻrsatadiki, ongli chuqur boʻshashishning qisqa protokollari yurak urish tezligini pasaytiradi va uyquchanliksiz kognitiv nazoratni tiklaydi.'
  }
];

const INITIAL_LEADS = [
  { id: 'l1', name: 'Азиз Каримов', contact: '@aziz_pm', plan: 'NeuroPulse Pro', status: 'new', date: '2026-12-13 11:20' },
  { id: 'l2', name: 'Мадина Юсупова', contact: 'madina@techlab.uz', plan: 'Команды / B2B', status: 'contacted', date: '2026-12-12 17:45' }
];

const INITIAL_LOGS = [
  { id: 'c1', sleep: 6.5, load: 8, stress: 7, score: 54, protocol: 'Протокол NSDR', time: 'Сегодня, 14:15' },
  { id: 'c2', sleep: 7.5, load: 4, stress: 3, score: 84, protocol: 'Панорамная расфокусировка', time: 'Вчера, 15:00' }
];

export default function App() {
  const [lang, setLang] = useState('ru');
  const [activeTab, setActiveTab] = useState('app');
  const t = TRANSLATIONS[lang];

  // Data state (CRUD)
  const [protocols, setProtocols] = useState(INITIAL_PROTOCOLS);
  const [articles, setArticles] = useState(INITIAL_ARTICLES);
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [logs, setLogs] = useState(INITIAL_LOGS);

  // Check-in state
  const [sleepHours, setSleepHours] = useState(7.0);
  const [cognitiveLoad, setCognitiveLoad] = useState(6);
  const [stressLevel, setStressLevel] = useState(5);
  const [checkinResult, setCheckinResult] = useState(null);

  // Reaction test state
  const [reactionPhase, setReactionPhase] = useState('idle'); // idle | waiting | ready | early | done
  const [reactionTimes, setReactionTimes] = useState([]);
  const [startTime, setStartTime] = useState(0);
  const timerRef = useRef(null);

  // Protocols filter & interactive player
  const [protocolFilter, setProtocolFilter] = useState('all');
  const [activeProtocol, setActiveProtocol] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [breathStage, setBreathStage] = useState('inhale'); // inhale | hold | exhale
  const [beforeScore, setBeforeScore] = useState(4);
  const [afterScore, setAfterScore] = useState(8);
  const [sessionToast, setSessionToast] = useState('');

  // Pricing modal
  const [selectedPlanModal, setSelectedPlanModal] = useState(null);
  const [leadName, setLeadName] = useState('');
  const [leadContact, setLeadContact] = useState('');
  const [leadSuccess, setLeadSuccess] = useState(false);

  // Admin panel state
  const [adminSubTab, setAdminSubTab] = useState('protocols');
  const [adminSearch, setAdminSearch] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formState, setFormState] = useState({
    category: 'focus',
    duration: 5,
    title_ru: '',
    title_uz: '',
    trigger_ru: '',
    trigger_uz: '',
    desc_ru: '',
    desc_uz: ''
  });

  // Breathing timer effect
  useEffect(() => {
    if (!isPlaying || !activeProtocol) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsPlaying(false);
          return 0;
        }
        const cycle = (activeProtocol.duration * 60 - prev) % 12;
        if (cycle < 4) setBreathStage('inhale');
        else if (cycle < 7) setBreathStage('hold');
        else setBreathStage('exhale');
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, activeProtocol]);

  // Cleanup reaction timer
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCalculateCheckin = () => {
    const sleepScore = Math.min(100, Math.round((sleepHours / 8) * 100));
    const loadPenalty = cognitiveLoad * 3.5;
    const stressPenalty = stressLevel * 3.5;
    const totalScore = Math.max(15, Math.min(98, Math.round(sleepScore * 0.55 + (100 - loadPenalty - stressPenalty) * 0.45)));

    let targetCategory = 'focus';
    if (stressLevel >= 7) targetCategory = 'stress';
    else if (cognitiveLoad >= 7) targetCategory = 'focus';
    else if (sleepHours < 6.5) targetCategory = 'energy';
    else targetCategory = 'sleep';

    const matched = protocols.find((p) => p.category === targetCategory) || protocols[0];

    setCheckinResult({
      score: totalScore,
      protocol: matched
    });

    const newLog = {
      id: 'c_' + Date.now(),
      sleep: sleepHours,
      load: cognitiveLoad,
      stress: stressLevel,
      score: totalScore,
      protocol: matched ? (lang === 'ru' ? matched.title_ru : matched.title_uz) : 'NSDR',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setLogs((prev) => [newLog, ...prev]);
  };

  // Reaction test handlers
  const startNextReactionRound = () => {
    setReactionPhase('waiting');
    const delay = 1200 + Math.random() * 2200;
    timerRef.current = setTimeout(() => {
      setStartTime(performance.now());
      setReactionPhase('ready');
    }, delay);
  };

  const handleReactionClick = () => {
    if (reactionPhase === 'idle' || reactionPhase === 'done') {
      setReactionTimes([]);
      startNextReactionRound();
      return;
    }
    if (reactionPhase === 'waiting') {
      if (timerRef.current) clearTimeout(timerRef.current);
      setReactionPhase('early');
      return;
    }
    if (reactionPhase === 'early') {
      startNextReactionRound();
      return;
    }
    if (reactionPhase === 'ready') {
      const diff = Math.round(performance.now() - startTime);
      const updated = [...reactionTimes, diff];
      setReactionTimes(updated);
      if (updated.length >= 5) {
        setReactionPhase('done');
      } else {
        startNextReactionRound();
      }
    }
  };

  const avgReaction =
    reactionTimes.length > 0 ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length) : 0;

  // Open practice player
  const openPlayer = (protocol) => {
    setActiveProtocol(protocol);
    setSecondsLeft(protocol.duration * 60);
    setBreathStage('inhale');
    setIsPlaying(true);
    setBeforeScore(4);
    setAfterScore(8);
  };

  const finishPracticeSession = () => {
    setIsPlaying(false);
    setActiveProtocol(null);
    setSessionToast(t.protocols.completedToast);
    setTimeout(() => setSessionToast(''), 4000);
  };

  // Submit lead
  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (!leadName.trim() || !leadContact.trim()) return;
    const newLead = {
      id: 'l_' + Date.now(),
      name: leadName,
      contact: leadContact,
      plan: selectedPlanModal,
      status: 'new',
      date: new Date().toISOString().slice(0, 16).replace('T', ' ')
    };
    setLeads((prev) => [newLead, ...prev]);
    setLeadSuccess(true);
    setTimeout(() => {
      setLeadSuccess(false);
      setSelectedPlanModal(null);
      setLeadName('');
      setLeadContact('');
    }, 1800);
  };

  // Admin CRUD handlers
  const openCreateModal = () => {
    setEditingItem(null);
    setFormState({
      category: 'focus',
      duration: 5,
      title_ru: '',
      title_uz: '',
      trigger_ru: '',
      trigger_uz: '',
      desc_ru: '',
      desc_uz: ''
    });
    setIsCreating(true);
  };

  const openEditModal = (item) => {
    setIsCreating(false);
    setEditingItem(item);
    setFormState({
      category: item.category || 'focus',
      duration: item.duration || 5,
      title_ru: item.title_ru || '',
      title_uz: item.title_uz || '',
      trigger_ru: item.trigger_ru || '',
      trigger_uz: item.trigger_uz || '',
      desc_ru: item.desc_ru || '',
      desc_uz: item.desc_uz || ''
    });
  };

  const handleSaveAdminForm = (e) => {
    e.preventDefault();
    if (!formState.title_ru.trim()) return;
    const payload = {
      ...formState,
      title_uz: formState.title_uz.trim() || formState.title_ru,
      trigger_uz: formState.trigger_uz.trim() || formState.trigger_ru,
      desc_uz: formState.desc_uz.trim() || formState.desc_ru,
      duration: Number(formState.duration) || 5
    };

    if (adminSubTab === 'protocols') {
      if (editingItem) {
        setProtocols((prev) => prev.map((p) => (p.id === editingItem.id ? { ...p, ...payload } : p)));
      } else {
        setProtocols((prev) => [{ id: 'p_' + Date.now(), ...payload }, ...prev]);
      }
    } else if (adminSubTab === 'articles') {
      if (editingItem) {
        setArticles((prev) => prev.map((a) => (a.id === editingItem.id ? { ...a, ...payload } : a)));
      } else {
        setArticles((prev) => [{ id: 'a_' + Date.now(), ...payload }, ...prev]);
      }
    }
    setEditingItem(null);
    setIsCreating(false);
  };

  const handleDeleteAdminItem = (id) => {
    if (adminSubTab === 'protocols') {
      setProtocols((prev) => prev.filter((p) => p.id !== id));
    } else if (adminSubTab === 'articles') {
      setArticles((prev) => prev.filter((a) => a.id !== id));
    } else if (adminSubTab === 'leads') {
      setLeads((prev) => prev.filter((l) => l.id !== id));
    } else if (adminSubTab === 'logs') {
      setLogs((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const toggleLeadStatus = (id) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: l.status === 'new' ? 'contacted' : 'new' } : l))
    );
  };

  const filteredProtocols =
    protocolFilter === 'all' ? protocols : protocols.filter((p) => p.category === protocolFilter);

  const weeklyScores = [62, 70, 58, 79, 84, 81, checkinResult ? checkinResult.score : 86];

  const categoryBadgeColor = (cat) => {
    switch (cat) {
      case 'focus':
        return 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30';
      case 'stress':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      case 'energy':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'sleep':
        return 'bg-purple-500/15 text-purple-300 border-purple-500/30';
      default:
        return 'bg-slate-700/40 text-slate-300 border-slate-600/40';
    }
  };

  const categoryLabel = (cat) => {
    if (cat === 'focus') return t.protocols.filterFocus;
    if (cat === 'stress') return t.protocols.filterStress;
    if (cat === 'energy') return t.protocols.filterEnergy;
    if (cat === 'sleep') return t.protocols.filterSleep;
    return cat;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="absolute top-1/3 right-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute bottom-0 left-10 h-96 w-96 rounded-full bg-purple-600/15 blur-[130px]" />
      </div>

      {/* Toast */}
      {sessionToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-emerald-500/40 bg-slate-900/95 px-5 py-3.5 text-sm font-medium text-emerald-300 shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          <span>{sessionToast}</span>
        </div>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <button
            onClick={() => setActiveTab('app')}
            className="flex items-center gap-3 text-left transition hover:opacity-90"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-emerald-400 shadow-lg shadow-indigo-500/25">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold tracking-tight text-white">NeuroPulse</span>
                <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
                  MVP
                </span>
              </div>
              <p className="hidden text-xs text-slate-400 sm:block">{t.brandTag}</p>
            </div>
          </button>

          {/* Navigation links */}
          {activeTab === 'app' && (
            <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 lg:flex">
              <a href="#checkin" className="transition hover:text-white">
                {t.nav.checkin}
              </a>
              <a href="#reaction" className="transition hover:text-white">
                {t.nav.test}
              </a>
              <a href="#protocols" className="transition hover:text-white">
                {t.nav.protocols}
              </a>
              <a href="#analytics" className="transition hover:text-white">
                {t.nav.analytics}
              </a>
              <a href="#science" className="transition hover:text-white">
                {t.nav.science}
              </a>
              <a href="#pricing" className="transition hover:text-white">
                {t.nav.pricing}
              </a>
            </nav>
          )}

          {/* Language Switcher + Admin Toggle */}
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-xl border border-slate-800 bg-slate-900/90 p-1">
              <button
                onClick={() => setLang('ru')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  lang === 'ru'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                RU
              </button>
              <button
                onClick={() => setLang('uz')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  lang === 'uz'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                OʻZ
              </button>
            </div>

            <button
              onClick={() => setActiveTab(activeTab === 'admin' ? 'app' : 'admin')}
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === 'admin'
                  ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300'
                  : 'border-slate-700/80 bg-slate-900 text-slate-200 hover:border-indigo-500/50 hover:text-white'
              }`}
            >
              <Shield className="h-4 w-4" />
              <span>{activeTab === 'admin' ? (lang === 'ru' ? 'На сайт' : 'Saytga qaytish') : t.nav.admin}</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT OR ADMIN PANEL */}
      {activeTab === 'admin' ? (
        <main className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <Shield className="h-3.5 w-3.5" />
                <span>CRUD Management System • RU / OʻZ</span>
              </div>
              <h1 className="text-2xl font-bold text-white sm:text-3xl">{t.admin.title}</h1>
              <p className="mt-1 text-sm text-slate-400">{t.admin.subtitle}</p>
            </div>

            {(adminSubTab === 'protocols' || adminSubTab === 'articles') && (
              <button
                onClick={openCreateModal}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
              >
                <Plus className="h-4 w-4" />
                <span>{t.admin.addBtn}</span>
              </button>
            )}
          </div>

          {/* Admin Sub-tabs */}
          <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-800 pb-4">
            {[
              { id: 'protocols', label: t.admin.tabs.protocols, count: protocols.length },
              { id: 'articles', label: t.admin.tabs.articles, count: articles.length },
              { id: 'leads', label: t.admin.tabs.leads, count: leads.length },
              { id: 'logs', label: t.admin.tabs.logs, count: logs.length }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setAdminSubTab(tab.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                  adminSubTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-slate-900/80 text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span className="rounded-full bg-slate-950/60 px-2 py-0.5 text-xs">{tab.count}</span>
              </button>
            ))}
          </div>

          {/* Search bar for protocols/articles */}
          {(adminSubTab === 'protocols' || adminSubTab === 'articles') && (
            <div className="relative mb-6 max-w-md">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={adminSearch}
                onChange={(e) => setAdminSearch(e.target.value)}
                placeholder={t.admin.searchPlaceholder}
                className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          )}

          {/* CRUD Tables */}
          {(adminSubTab === 'protocols' || adminSubTab === 'articles') && (
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur-md">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400">
                    <tr>
                      <th className="px-5 py-3.5">{t.admin.fieldTitleRu} / OʻZ</th>
                      <th className="px-5 py-3.5">{t.admin.fieldCategory}</th>
                      <th className="px-5 py-3.5">{t.admin.fieldDuration}</th>
                      <th className="px-5 py-3.5 text-right">{t.admin.actions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {(adminSubTab === 'protocols' ? protocols : articles)
                      .filter((item) => {
                        const q = adminSearch.toLowerCase();
                        return (
                          item.title_ru.toLowerCase().includes(q) ||
                          item.title_uz.toLowerCase().includes(q) ||
                          item.category.toLowerCase().includes(q)
                        );
                      })
                      .map((item) => (
                        <tr key={item.id} className="transition hover:bg-slate-800/40">
                          <td className="px-5 py-4">
                            <div className="font-semibold text-white">{item.title_ru}</div>
                            <div className="text-xs text-indigo-300">{item.title_uz}</div>
                            <div className="mt-1 line-clamp-1 text-xs text-slate-400">
                              {lang === 'ru' ? item.desc_ru : item.desc_uz}
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${categoryBadgeColor(
                                item.category
                              )}`}
                            >
                              {categoryLabel(item.category)}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-slate-300">
                            {item.duration} {t.protocols.minutes}
                          </td>
                          <td className="px-5 py-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                onClick={() => openEditModal(item)}
                                className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-slate-300 transition hover:border-indigo-500 hover:text-white"
                                title={t.admin.edit}
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteAdminItem(item.id)}
                                className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-rose-400 transition hover:border-rose-500 hover:bg-rose-500/10"
                                title={t.admin.delete}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Leads Table */}
          {adminSubTab === 'leads' && (
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400">
                    <tr>
                      <th className="px-5 py-3.5">Имя / Ism</th>
                      <th className="px-5 py-3.5">Контакт</th>
                      <th className="px-5 py-3.5">Тариф</th>
                      <th className="px-5 py-3.5">Статус</th>
                      <th className="px-5 py-3.5 text-right">{t.admin.actions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-800/40">
                        <td className="px-5 py-4 font-medium text-white">{lead.name}</td>
                        <td className="px-5 py-4 text-slate-300">{lead.contact}</td>
                        <td className="px-5 py-4">
                          <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                            {lead.plan}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <button
                            onClick={() => toggleLeadStatus(lead.id)}
                            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                              lead.status === 'new'
                                ? 'bg-amber-500/20 text-amber-300'
                                : 'bg-emerald-500/20 text-emerald-300'
                            }`}
                          >
                            {lead.status === 'new'
                              ? lang === 'ru'
                                ? 'Новая'
                                : 'Yangi'
                              : lang === 'ru'
                              ? 'Обработана'
                              : 'Bogʻlanilgan'}
                          </button>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => handleDeleteAdminItem(lead.id)}
                            className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-rose-400 hover:border-rose-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Check-in Logs Table */}
          {adminSubTab === 'logs' && (
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400">
                    <tr>
                      <th className="px-5 py-3.5">Время</th>
                      <th className="px-5 py-3.5">Сон</th>
                      <th className="px-5 py-3.5">Нагрузка / Стресс</th>
                      <th className="px-5 py-3.5">Индекс</th>
                      <th className="px-5 py-3.5">Протокол</th>
                      <th className="px-5 py-3.5 text-right">{t.admin.actions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {logs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-800/40">
                        <td className="px-5 py-4 text-slate-400">{log.time}</td>
                        <td className="px-5 py-4 font-medium text-white">{log.sleep} ч</td>
                        <td className="px-5 py-4 text-slate-300">
                          {log.load}/10 • {log.stress}/10
                        </td>
                        <td className="px-5 py-4">
                          <span className="font-bold text-emerald-400">{log.score}%</span>
                        </td>
                        <td className="px-5 py-4 text-indigo-300">{log.protocol}</td>
                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => handleDeleteAdminItem(log.id)}
                            className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-rose-400 hover:border-rose-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      ) : (
        /* MAIN LANDING & INTERACTIVE APP */
        <main className="relative z-10">
          {/* HERO SECTION */}
          <section className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:pt-20">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                  <span>{t.hero.badge}</span>
                </div>

                <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:leading-[1.15]">
                  {t.hero.title}
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {t.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#checkin"
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-600/25 transition hover:scale-[1.02] hover:from-indigo-500 hover:to-purple-500"
                  >
                    <Activity className="h-4 w-4" />
                    <span>{t.hero.ctaPrimary}</span>
                  </a>
                  <a
                    href="#reaction"
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-indigo-500/50 hover:text-white"
                  >
                    <Zap className="h-4 w-4 text-amber-400" />
                    <span>{t.hero.ctaSecondary}</span>
                  </a>
                </div>

                {/* Metrics */}
                <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-800/80 pt-8">
                  <div>
                    <div className="text-2xl font-bold text-emerald-400 sm:text-3xl">{t.hero.stat1Val}</div>
                    <div className="mt-1 text-xs text-slate-400 sm:text-sm">{t.hero.stat1Label}</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-indigo-400 sm:text-3xl">{t.hero.stat2Val}</div>
                    <div className="mt-1 text-xs text-slate-400 sm:text-sm">{t.hero.stat2Label}</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-400 sm:text-3xl">{t.hero.stat3Val}</div>
                    <div className="mt-1 text-xs text-slate-400 sm:text-sm">{t.hero.stat3Label}</div>
                  </div>
                </div>
              </div>

              {/* Live Preview Card */}
              <div className="lg:col-span-5">
                <div className="animate-float rounded-3xl border border-slate-800/90 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Live Cognitive Pulse
                      </span>
                    </div>
                    <span className="rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300">
                      14:30 • Focus Window
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Moon className="h-4 w-4 text-indigo-400" />
                        <span>{lang === 'ru' ? 'Сон ночью' : 'Tungi uyqu'}</span>
                      </div>
                      <div className="mt-2 text-2xl font-bold text-white">7.2 {t.checkin.hoursUnit}</div>
                      <div className="mt-1 text-xs text-emerald-400">88% {lang === 'ru' ? 'нормы' : 'meʼyor'}</div>
                    </div>
                    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <BatteryCharging className="h-4 w-4 text-emerald-400" />
                        <span>{lang === 'ru' ? 'Ресурс мозга' : 'Miya resursi'}</span>
                      </div>
                      <div className="mt-2 text-2xl font-bold text-emerald-400">84%</div>
                      <div className="mt-1 text-xs text-slate-400">242 {t.reaction.ms}</div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/15 to-purple-500/10 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-indigo-300">
                        {lang === 'ru' ? 'Рекомендация на 5 минут' : '5 daqiqalik tavsiya'}
                      </span>
                      <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[11px] text-indigo-200">
                        NSDR
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-white">
                      {lang === 'ru' ? protocols[1]?.title_ru : protocols[1]?.title_uz}
                    </div>
                    <button
                      onClick={() => openPlayer(protocols[1] || protocols[0])}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 transition hover:text-emerald-200"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>{t.checkin.startPractice}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 1: 30-SEC CHECK-IN */}
          <section id="checkin" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-xl sm:p-10">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">{t.checkin.title}</h2>
                <p className="mt-2 text-sm text-slate-400 sm:text-base">{t.checkin.subtitle}</p>
              </div>

              <div className="mt-8 grid gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  {/* Sleep slider */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 text-sm font-medium text-slate-200">
                        <Moon className="h-4 w-4 text-indigo-400" />
                        <span>{t.checkin.sleepLabel}</span>
                      </label>
                      <span className="rounded-lg bg-indigo-500/20 px-3 py-1 text-sm font-bold text-indigo-300">
                        {sleepHours.toFixed(1)} {t.checkin.hoursUnit}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="3"
                      max="11"
                      step="0.5"
                      value={sleepHours}
                      onChange={(e) => setSleepHours(parseFloat(e.target.value))}
                      className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-indigo-500"
                    />
                  </div>

                  {/* Cognitive load slider */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 text-sm font-medium text-slate-200">
                        <Brain className="h-4 w-4 text-purple-400" />
                        <span>{t.checkin.loadLabel}</span>
                      </label>
                      <span className="rounded-lg bg-purple-500/20 px-3 py-1 text-sm font-bold text-purple-300">
                        {cognitiveLoad} / 10
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={cognitiveLoad}
                      onChange={(e) => setCognitiveLoad(parseInt(e.target.value, 10))}
                      className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-purple-500"
                    />
                    <div className="mt-1.5 flex justify-between text-xs text-slate-500">
                      <span>{t.checkin.low}</span>
                      <span>{t.checkin.high}</span>
                    </div>
                  </div>

                  {/* Stress slider */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 text-sm font-medium text-slate-200">
                        <Activity className="h-4 w-4 text-emerald-400" />
                        <span>{t.checkin.stressLabel}</span>
                      </label>
                      <span className="rounded-lg bg-emerald-500/20 px-3 py-1 text-sm font-bold text-emerald-300">
                        {stressLevel} / 10
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={stressLevel}
                      onChange={(e) => setStressLevel(parseInt(e.target.value, 10))}
                      className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-emerald-500"
                    />
                    <div className="mt-1.5 flex justify-between text-xs text-slate-500">
                      <span>{t.checkin.low}</span>
                      <span>{t.checkin.high}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCalculateCheckin}
                    className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-emerald-600 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:opacity-95"
                  >
                    {t.checkin.submitBtn}
                  </button>
                </div>

                {/* Result Panel */}
                <div className="flex flex-col justify-center lg:col-span-5">
                  {checkinResult ? (
                    <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-b from-slate-950 to-slate-900 p-6 shadow-xl">
                      <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                        {t.checkin.scoreTitle}
                      </div>
                      <div className="mt-2 flex items-baseline gap-3">
                        <span className="text-5xl font-extrabold text-white">{checkinResult.score}%</span>
                        <span className="text-xs text-slate-400">/ 100%</span>
                      </div>

                      <div className="mt-6 border-t border-slate-800 pt-5">
                        <div className="text-xs font-medium text-slate-400">{t.checkin.recommendedTitle}</div>
                        <h3 className="mt-1.5 text-lg font-bold text-white">
                          {lang === 'ru' ? checkinResult.protocol.title_ru : checkinResult.protocol.title_uz}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300">
                          {lang === 'ru' ? checkinResult.protocol.desc_ru : checkinResult.protocol.desc_uz}
                        </p>

                        <button
                          onClick={() => openPlayer(checkinResult.protocol)}
                          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
                        >
                          <Play className="h-4 w-4 fill-current" />
                          <span>
                            {t.checkin.startPractice} ({checkinResult.protocol.duration} {t.protocols.minutes})
                          </span>
                        </button>
                      </div>

                      <p className="mt-4 text-center text-[11px] text-slate-500">{t.checkin.savedNotice}</p>
                    </div>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-dashed border-slate-800 bg-slate-950/40 p-8 text-center">
                      <Sliders className="h-10 w-10 text-indigo-400/70" />
                      <p className="mt-4 text-sm text-slate-400">{t.checkin.subtitle}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: 15-SEC REACTION TEST */}
          <section id="reaction" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
                  <Zap className="h-3.5 w-3.5" />
                  <span>Neuro-Fatigue Sensor</span>
                </div>
                <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">{t.reaction.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{t.reaction.subtitle}</p>

                {reactionTimes.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {reactionTimes.map((ms, idx) => (
                      <span
                        key={idx}
                        className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-indigo-300"
                      >
                        #{idx + 1}: {ms} {t.reaction.ms}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-7">
                <div
                  onClick={handleReactionClick}
                  className={`flex min-h-[280px] cursor-pointer select-none flex-col items-center justify-center rounded-3xl border p-8 text-center transition-all duration-200 ${
                    reactionPhase === 'ready'
                      ? 'scale-[1.01] border-emerald-400 bg-emerald-500 text-slate-950 shadow-2xl shadow-emerald-500/30'
                      : reactionPhase === 'waiting'
                      ? 'border-amber-500/50 bg-amber-500/15 text-amber-200'
                      : reactionPhase === 'early'
                      ? 'border-rose-500/50 bg-rose-500/15 text-rose-200'
                      : 'border-slate-800 bg-slate-900/80 text-white hover:border-indigo-500/50'
                  }`}
                >
                  {reactionPhase === 'idle' && (
                    <>
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-400">
                        <Zap className="h-8 w-8" />
                      </div>
                      <h3 className="mt-4 text-xl font-bold">{t.reaction.idleTitle}</h3>
                      <p className="mt-2 max-w-md text-sm text-slate-400">{t.reaction.idleDesc}</p>
                      <button className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white">
                        {t.reaction.startBtn}
                      </button>
                    </>
                  )}

                  {reactionPhase === 'waiting' && (
                    <>
                      <div className="text-xs font-semibold uppercase tracking-widest opacity-80">
                        {t.reaction.round} {reactionTimes.length + 1} {t.reaction.of} 5
                      </div>
                      <h3 className="mt-3 text-2xl font-bold">{t.reaction.waitTitle}</h3>
                      <p className="mt-1 text-sm opacity-75">{t.reaction.waitDesc}</p>
                    </>
                  )}

                  {reactionPhase === 'ready' && (
                    <>
                      <h3 className="text-4xl font-black tracking-tight">{t.reaction.goTitle}</h3>
                    </>
                  )}

                  {reactionPhase === 'early' && (
                    <>
                      <h3 className="text-2xl font-bold">{t.reaction.tooEarlyTitle}</h3>
                      <p className="mt-2 text-sm opacity-80">{t.reaction.tooEarlyDesc}</p>
                    </>
                  )}

                  {reactionPhase === 'done' && (
                    <>
                      <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                        {t.reaction.resultTitle}
                      </div>
                      <div className="mt-2 text-5xl font-extrabold text-white">
                        {avgReaction} <span className="text-xl font-medium text-slate-400">{t.reaction.ms}</span>
                      </div>
                      <p className="mt-3 max-w-md text-sm text-emerald-300">
                        {avgReaction < 270
                          ? t.reaction.verdictFresh
                          : avgReaction < 340
                          ? t.reaction.verdictNormal
                          : t.reaction.verdictTired}
                      </p>
                      <button className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-700">
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>{t.reaction.retryBtn}</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: MICRO-PRACTICES LIBRARY */}
          <section id="protocols" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">{t.protocols.title}</h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">{t.protocols.subtitle}</p>
              </div>

              {/* Filter tabs */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: t.protocols.filterAll },
                  { id: 'focus', label: t.protocols.filterFocus },
                  { id: 'stress', label: t.protocols.filterStress },
                  { id: 'energy', label: t.protocols.filterEnergy },
                  { id: 'sleep', label: t.protocols.filterSleep }
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setProtocolFilter(f.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      protocolFilter === f.id
                        ? 'bg-indigo-600 text-white'
                        : 'border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {filteredProtocols.map((item) => (
                <div
                  key={item.id}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-800/90 bg-slate-900/65 p-6 transition hover:border-indigo-500/40 hover:bg-slate-900"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${categoryBadgeColor(
                          item.category
                        )}`}
                      >
                        {categoryLabel(item.category)}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-medium text-slate-400">
                        <Clock className="h-3.5 w-3.5" />
                        {item.duration} {t.protocols.minutes}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-white group-hover:text-indigo-300 transition">
                      {lang === 'ru' ? item.title_ru : item.title_uz}
                    </h3>

                    <div className="mt-2 text-xs font-medium text-emerald-400/90">
                      • {lang === 'ru' ? item.trigger_ru : item.trigger_uz}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {lang === 'ru' ? item.desc_ru : item.desc_uz}
                    </p>
                  </div>

                  <button
                    onClick={() => openPlayer(item)}
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/15 px-4 py-3 text-sm font-semibold text-indigo-200 transition hover:bg-indigo-600 hover:text-white"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>{t.protocols.launch}</span>
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 4: WEEKLY ANALYTICS */}
          <section id="analytics" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-300">
                      <BarChart3 className="h-3.5 w-3.5" />
                      <span>Smart Correlations</span>
                    </div>
                    <h2 className="mt-3 text-2xl font-bold text-white">{t.analytics.title}</h2>
                    <p className="mt-2 text-sm text-slate-400">{t.analytics.subtitle}</p>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase text-emerald-300">
                        <TrendingUp className="h-4 w-4" />
                        <span>{t.analytics.insightTitle}</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-200">{t.analytics.insightText}</p>
                    </div>

                    <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase text-amber-300">
                        <Coffee className="h-4 w-4" />
                        <span>{t.analytics.caffeineTitle}</span>
                      </div>
                      <p className="mt-1.5 text-sm text-slate-200">{t.analytics.caffeineDesc}</p>
                    </div>
                  </div>
                </div>

                {/* Bar chart */}
                <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
                  <div className="text-sm font-semibold text-slate-200">{t.analytics.chartTitle}</div>

                  <div className="mt-8 grid h-56 grid-cols-7 items-end gap-3 pt-4">
                    {weeklyScores.map((val, i) => (
                      <div key={i} className="flex h-full flex-col items-center justify-end gap-2">
                        <span className="text-xs font-bold text-slate-300">{val}%</span>
                        <div className="w-full max-w-[42px] overflow-hidden rounded-t-xl bg-slate-800/80 h-full flex items-end">
                          <div
                            style={{ height: `${val}%` }}
                            className={`w-full rounded-t-xl transition-all duration-700 ${
                              val >= 80
                                ? 'bg-gradient-to-t from-emerald-600 to-emerald-400'
                                : 'bg-gradient-to-t from-indigo-600 to-purple-400'
                            }`}
                          />
                        </div>
                        <span className="text-xs font-medium text-slate-400">{t.analytics.days[i]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5: KNOWLEDGE BASE */}
          <section id="science" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">{t.science.title}</h2>
              <p className="mt-2 text-sm text-slate-400 sm:text-base">{t.science.subtitle}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {articles.map((art) => (
                <article
                  key={art.id}
                  className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-slate-700"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400">
                    <BookOpen className="h-4 w-4" />
                    <span>{lang === 'ru' ? art.trigger_ru : art.trigger_uz}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-white">
                    {lang === 'ru' ? art.title_ru : art.title_uz}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {lang === 'ru' ? art.desc_ru : art.desc_uz}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* SECTION 6: PRICING */}
          <section id="pricing" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">{t.pricing.title}</h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400 sm:text-base">{t.pricing.subtitle}</p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {[
                {
                  name: t.pricing.freeName,
                  price: t.pricing.freePrice,
                  period: t.pricing.freePeriod,
                  features: t.pricing.freeFeatures,
                  highlight: false
                },
                {
                  name: t.pricing.proName,
                  price: t.pricing.proPrice,
                  period: t.pricing.proPeriod,
                  features: t.pricing.proFeatures,
                  highlight: true
                },
                {
                  name: t.pricing.b2bName,
                  price: t.pricing.b2bPrice,
                  period: t.pricing.b2bPeriod,
                  features: t.pricing.b2bFeatures,
                  highlight: false
                }
              ].map((plan, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col justify-between rounded-3xl border p-7 ${
                    plan.highlight
                      ? 'border-indigo-500 bg-gradient-to-b from-indigo-950/60 to-slate-900 shadow-2xl shadow-indigo-500/15'
                      : 'border-slate-800 bg-slate-900/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                      {plan.highlight && (
                        <span className="rounded-full bg-indigo-500 px-2.5 py-0.5 text-[11px] font-bold text-white">
                          POPULAR
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                      <span className="text-sm text-slate-400">{plan.period}</span>
                    </div>

                    <ul className="mt-6 space-y-3 text-sm text-slate-300">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => setSelectedPlanModal(plan.name)}
                    className={`mt-8 w-full rounded-xl py-3 text-sm font-semibold transition ${
                      plan.highlight
                        ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                        : 'border border-slate-700 bg-slate-800 text-white hover:border-indigo-500'
                    }`}
                  >
                    {t.pricing.selectPlan}
                  </button>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-slate-950/90 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <span>{t.footer.rights}</span>
          <span>{t.footer.note}</span>
        </div>
      </footer>

      {/* PRACTICE BREATHING PLAYER MODAL */}
      {activeProtocol && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-lg">
          <div className="relative w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl sm:p-8">
            <button
              onClick={() => {
                setIsPlaying(false);
                setActiveProtocol(null);
              }}
              className="absolute right-5 top-5 rounded-xl border border-slate-800 bg-slate-950 p-2 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              {t.protocols.playerTitle}
            </div>
            <h3 className="mt-1 text-xl font-bold text-white">
              {lang === 'ru' ? activeProtocol.title_ru : activeProtocol.title_uz}
            </h3>

            {/* Breathing circle animation */}
            <div className="my-8 flex flex-col items-center justify-center">
              <div
                className={`flex h-44 w-44 flex-col items-center justify-center rounded-full border-2 transition-all duration-1000 ${
                  breathStage === 'inhale'
                    ? 'scale-110 border-indigo-400 bg-indigo-500/20 shadow-lg shadow-indigo-500/30'
                    : breathStage === 'hold'
                    ? 'scale-110 border-purple-400 bg-purple-500/20'
                    : 'scale-90 border-emerald-400 bg-emerald-500/15'
                }`}
              >
                <span className="text-3xl font-extrabold text-white">
                  {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
                </span>
                <span className="mt-1 text-xs font-semibold text-indigo-200">
                  {breathStage === 'inhale'
                    ? t.protocols.inhale
                    : breathStage === 'hold'
                    ? t.protocols.hold
                    : t.protocols.exhale}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{isPlaying ? 'Pause' : 'Resume'}</span>
                </button>
              </div>
            </div>

            {/* Before & After comparison */}
            <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>{t.protocols.beforeState}</span>
                  <span className="font-bold text-slate-200">{beforeScore}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={beforeScore}
                  onChange={(e) => setBeforeScore(Number(e.target.value))}
                  className="mt-1.5 h-1.5 w-full accent-slate-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>{t.protocols.afterState}</span>
                  <span className="font-bold text-emerald-400">{afterScore}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={afterScore}
                  onChange={(e) => setAfterScore(Number(e.target.value))}
                  className="mt-1.5 h-1.5 w-full accent-emerald-500"
                />
              </div>
            </div>

            <button
              onClick={finishPracticeSession}
              className="mt-5 w-full rounded-xl bg-emerald-500 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              {t.protocols.completeBtn}
            </button>
          </div>
        </div>
      )}

      {/* PRICING LEAD MODAL */}
      {selectedPlanModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
            <button
              onClick={() => setSelectedPlanModal(null)}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-lg font-bold text-white">{t.pricing.modalTitle}</h3>
            <p className="mt-1 text-xs font-semibold text-indigo-400">{selectedPlanModal}</p>

            {leadSuccess ? (
              <div className="my-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/15 p-4 text-center text-sm text-emerald-300">
                {t.pricing.sentSuccess}
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="mt-5 space-y-4">
                <input
                  type="text"
                  required
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder={t.pricing.namePlaceholder}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={leadContact}
                  onChange={(e) => setLeadContact(e.target.value)}
                  placeholder={t.pricing.emailPlaceholder}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
                >
                  {t.pricing.sendBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ADMIN CREATE / EDIT MODAL */}
      {(isCreating || editingItem) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md">
          <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
            <button
              onClick={() => {
                setIsCreating(false);
                setEditingItem(null);
              }}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-lg font-bold text-white">
              {editingItem ? t.admin.modalEdit : t.admin.modalCreate}
            </h3>

            <form onSubmit={handleSaveAdminForm} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-slate-400">{t.admin.fieldCategory}</label>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
                  >
                    <option value="focus">{t.protocols.filterFocus}</option>
                    <option value="stress">{t.protocols.filterStress}</option>
                    <option value="energy">{t.protocols.filterEnergy}</option>
                    <option value="sleep">{t.protocols.filterSleep}</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-slate-400">{t.admin.fieldDuration}</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={formState.duration}
                    onChange={(e) => setFormState({ ...formState, duration: e.target.value })}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-slate-400">{t.admin.fieldTitleRu}</label>
                  <input
                    type="text"
                    required
                    value={formState.title_ru}
                    onChange={(e) => setFormState({ ...formState, title_ru: e.target.value })}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-slate-400">{t.admin.fieldTitleUz}</label>
                  <input
                    type="text"
                    value={formState.title_uz}
                    onChange={(e) => setFormState({ ...formState, title_uz: e.target.value })}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-slate-400">{t.admin.fieldTriggerRu}</label>
                  <input
                    type="text"
                    value={formState.trigger_ru}
                    onChange={(e) => setFormState({ ...formState, trigger_ru: e.target.value })}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-slate-400">{t.admin.fieldTriggerUz}</label>
                  <input
                    type="text"
                    value={formState.trigger_uz}
                    onChange={(e) => setFormState({ ...formState, trigger_uz: e.target.value })}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-slate-400">{t.admin.fieldDescRu}</label>
                <textarea
                  rows="3"
                  required
                  value={formState.desc_ru}
                  onChange={(e) => setFormState({ ...formState, desc_ru: e.target.value })}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-slate-400">{t.admin.fieldDescUz}</label>
                <textarea
                  rows="3"
                  value={formState.desc_uz}
                  onChange={(e) => setFormState({ ...formState, desc_uz: e.target.value })}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm text-white"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreating(false);
                    setEditingItem(null);
                  }}
                  className="rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  {t.admin.cancel}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500"
                >
                  {t.admin.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
