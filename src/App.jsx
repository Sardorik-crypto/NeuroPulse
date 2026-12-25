import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Activity,
  Brain,
  HeartPulse,
  Moon,
  Sun,
  Zap,
  Sparkles,
  Play,
  Pause,
  CheckCircle2,
  Check,
  ArrowRight,
  Menu,
  X,
  Wind,
  BookOpen,
  Award,
  Shield,
  LayoutDashboard,
  Plus,
  Pencil,
  Trash2,
  LogIn,
  UserPlus,
  LogOut,
  Mail,
  KeyRound,
  Lock,
  MessageSquare,
  Send,
  Bot,
  User,
  Settings,
  AlertCircle,
  BatteryCharging
} from 'lucide-react';

// Email администратора, которому разрешен вход в админ-панель
const ADMIN_EMAIL = 'ruzikulovashaxida@gmail.com';

// Опционально: вставьте ваши ключи для настоящей отправки писем через EmailJS (https://www.emailjs.com/)
// и ключ OpenAI / Gemini для живых ответов AI без ручного ввода в интерфейсе:
const EMAILJS_SERVICE_ID = '';
const EMAILJS_TEMPLATE_ID = '';
const EMAILJS_PUBLIC_KEY = '';
const DEFAULT_GEMINI_API_KEY = '';

// ============================================================================
// ПОЛНЫЙ СЛОВАРЬ ПЕРЕВОДОВ (RU / O'Z)
// ============================================================================
const TRANSLATIONS = {
  ru: {
    brandName: 'NeuroPulse',
    brandTagline: 'Когнитивная гигиена и восстановление',
    nav: {
      overview: 'Обзор',
      checkin: 'Чек-ин 30с',
      reaction: 'Тест фокуса',
      practices: 'Практики',
      ai: 'AI-помощник',
      analytics: 'Аналитика',
      science: 'База знаний',
      pricing: 'Тарифы',
      admin: 'Админ-панель',
      clientMode: 'Сайт / Приложение',
      login: 'Войти',
      signup: 'Регистрация',
      logout: 'Выйти',
    },
    ai: {
      sectionBadge: 'Интеллектуальный триаж и поддержка 24/7',
      title: 'AI-ассистент восстановления и самочувствия',
      subtitle:
        'Опишите, что у вас болит или какой дискомфорт вы чувствуете (голова, глаза, шея, спина, тревога, бессонница) — AI проанализирует симптомы и предложит безопасный план действий.',
      disclaimer:
        'AI-ассистент не заменяет врача. При острой боли, высокой температуре или опасных симптомах немедленно обратитесь к специалисту.',
      placeholder: 'Например: болит голова в висках после 6 часов за ноутбуком, глаза устали...',
      sendBtn: 'Отправить',
      thinking: 'AI анализирует ваши симптомы...',
      quickPromptsTitle: 'Быстрые вопросы:',
      quickPrompts: [
        'Болит голова и давит на виски от экрана',
        'Затекла шея и тянет поясницу от сидячей работы',
        'Трудно уснуть, в голове крутятся мысли',
        'Сильная усталость и тревога в груди',
      ],
      welcomeMsg:
        'Здравствуйте! Я ваш AI-помощник NeuroPulse. Расскажите, что именно вас беспокоит — где болит, когда начался дискомфорт или какой уровень усталости. Я подберу рекомендации и подходящую практику.',
      apiKeyBtn: 'API-ключ AI',
      apiKeyTitle: 'Подключить настоящий Gemini API',
      apiKeyPlaceholder: 'Вставьте ваш Gemini API Key (AIza...)',
      apiKeyHint:
        'С ключом ответы генерируются моделью Gemini в реальном времени. Без ключа работает встроенный умный режим.',
      saveKey: 'Сохранить',
      clearChat: 'Очистить чат',
    },
    auth: {
      loginTitle: 'Вход в NeuroPulse',
      signupTitle: 'Регистрация аккаунта',
      verifyTitle: 'Подтверждение Email',
      subtitle: 'Введите email для входа или регистрации. Доступ в админ-панель открыт только администратору.',
      emailLabel: 'Электронная почта',
      emailPlaceholder: 'name@example.com',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например, Шахида',
      sendCodeBtn: 'Отправить код на почту',
      codeSentInfo: 'Мы отправили 6-значный код верификации на почту:',
      codeLabel: 'Код верификации (6 цифр)',
      verifyBtn: 'Подтвердить и войти',
      resendCode: 'Отправить код повторно',
      changeEmail: 'Изменить email',
      invalidEmail: 'Введите корректный email адрес.',
      invalidCode: 'Неверный код верификации. Попробуйте еще раз.',
      adminOnlyError: 'Доступ запрещен! В админ-панель можно войти только под email: ruzikulovashaxida@gmail.com',
      loginSuccess: 'Вы успешно вошли в аккаунт!',
      logoutSuccess: 'Вы вышли из аккаунта.',
      demoCodeBanner: 'Демо-режим (EmailJS не настроен). Ваш код верификации:',
      realCodeSentBanner: 'Настоящий код верификации отправлен на вашу почту!',
      sendingCode: 'Отправляем код...',
    },
    hero: {
      badge: 'Без дорогих браслетов • Научные микропротоколы 3–7 мин',
      title: 'Верните ясность ума за 5 минут в пик рабочей нагрузки',
      subtitle:
        'NeuroPulse связывает качество вашего сна, дневную когнитивную усталость и стресс — и сразу подбирает короткую практику, чтобы убрать «туман в голове» днем или быстро отключиться вечером.',
      ctaCheckin: 'Пройти чек-ин за 30 сек',
      ctaTest: 'Тест скорости реакции',
      liveIndexTitle: 'Ваш индекс восстановления сегодня',
      liveIndexStatusOptimal: 'Оптимальный ресурс',
      liveIndexStatusModerate: 'Нужна микроразгрузка',
      liveIndexStatusLow: 'Высокий когнитивный долг',
      sleepMetric: 'Сон прошлой ночью',
      loadMetric: 'Когнитивная нагрузка',
      focusWindow: 'Окно пикового фокуса',
      focusWindowVal: '10:00 – 13:30',
      recommendedNow: 'Рекомендовано сейчас',
      startNow: 'Запустить протокол',
    },
    checkin: {
      sectionBadge: 'Умная диагностика состояния',
      title: '30-секундный пульс состояния',
      subtitle:
        'Отметьте время суток и текущие показатели. Алгоритм мгновенно подберет практику из актуальной базы и сохранит запись в журнал.',
      timeOfDay: 'Время чек-ина',
      morning: 'Утро',
      afternoon: 'День',
      evening: 'Вечер',
      sleepHours: 'Длительность сна (часов)',
      sleepQuality: 'Качество сна',
      cognitiveLoad: 'Когнитивная нагрузка (перегруз)',
      stressLevel: 'Уровень стресса / напряжения',
      levels: ['Очень низкий', 'Низкий', 'Средний', 'Высокий', 'Критический'],
      sleepLevels: ['Разбитый', 'Поверхностный', 'Нормальный', 'Хороший', 'Глубокий'],
      submitBtn: 'Подобрать практику и сохранить',
      resultTitle: 'Персональный протокол подобран',
      resultScore: 'Расчетный индекс ресурса',
      resultWhy: 'Почему выбрана эта практика:',
      reasons: {
        overload: 'Зафиксирована высокая когнитивная нагрузка — требуется разгрузка рабочей памяти.',
        sleep_debt: 'Обнаружен дефицит сна — нужен мягкий протокол активации без лишнего кофеина.',
        stress: 'Повышен уровень стресса — дыхательный протокол быстро снизит пульс и кортизол.',
        evening: 'Вечернее время — протокол поможет остановить «мысленную жвачку» перед сном.',
      },
      launchRecommended: 'Начать практику сейчас',
      savedToast: 'Чек-ин сохранен в журнал и учтен в аналитике!',
    },
    reaction: {
      sectionBadge: 'Объективный биомаркер утомления',
      title: '15-секундный тест когнитивной скорости',
      subtitle:
        'Субъективные ощущения обманчивы. Пройдите серию из 5 быстрых кликов при смене цвета, чтобы измерить реальную скорость нейромоторной реакции.',
      idleTitle: 'Готовы проверить скорость реакции?',
      idleDesc: 'Нажмите «Старт», дождитесь, пока экран станет изумрудным, и нажмите как можно быстрее (5 раундов).',
      startBtn: 'Начать тест (5 раундов)',
      waitTitle: 'Ждите зеленый сигнал...',
      waitDesc: 'Не нажимайте раньше времени',
      clickTitle: 'ЖМИТЕ СЕЙЧАС!',
      tooEarlyTitle: 'Слишком рано!',
      tooEarlyDesc: 'Вы нажали до сигнала. Нажмите, чтобы продолжить раунд.',
      roundLabel: 'Раунд',
      ofLabel: 'из',
      ms: 'мс',
      resultTitle: 'Результат нейротеста',
      avgSpeed: 'Средняя реакция',
      fatigueStatus: 'Оценка утомления',
      statusFresh: 'Высокая нейро-свежесть (отличный фокус)',
      statusNormal: 'Рабочая норма (легкое утомление)',
      statusTired: 'Когнитивное утомление (рекомендуется NSDR 5 мин)',
      retryBtn: 'Пройти заново',
      doRecoveryBtn: 'Снять усталость практикой',
    },
    practices: {
      sectionBadge: 'Библиотека протоколов (синхронизирована с админкой)',
      title: 'Короткие практики восстановления',
      subtitle:
        'Никакой эзотерики — только прикладные протоколы дыхания, расфокусировки зрения и NSDR на 3–7 минут с замером эффекта «До и После».',
      filterAll: 'Все протоколы',
      categories: {
        overload: 'Перегруз ума',
        sleep_debt: 'Недосып',
        stress: 'Стресс и тревога',
        evening: 'Вечернее торможение',
      },
      min: 'мин',
      startPractice: 'Запустить таймер',
      inactiveBadge: 'Скрыто',
      emptyFilter: 'В этой категории пока нет активных практик.',
    },
    player: {
      beforeTitle: 'Оцените ясность ума ДО практики',
      beforeDesc: 'По шкале от 1 (сильный туман/напряжение) до 10 (полная ясность)',
      beginSession: 'Начать сессию',
      inhale: 'Глубокий вдох',
      hold: 'Пауза / Задержка',
      exhale: 'Медленный выдох',
      cyclesCompleted: 'Циклов выполнено',
      pause: 'Пауза',
      resume: 'Продолжить',
      finishEarly: 'Завершить и оценить',
      afterTitle: 'Как ваше состояние ПОСЛЕ практики?',
      afterDesc: 'Сравним показатель с исходным уровнем',
      saveResult: 'Зафиксировать прогресс',
      summaryTitle: 'Сессия завершена!',
      improvementText: 'Прирост ясности и спокойствия:',
      closeModal: 'Вернуться на сайт',
    },
    analytics: {
      sectionBadge: 'Доказательная аналитика связей',
      title: 'Как дневные паузы влияют на ваш сон и фокус',
      subtitle:
        'Вместо перегруженных графиков фаз сна мы показываем прямую причинно-следственную связь между 5-минутной разгрузкой днем и скоростью засыпания ночью.',
      insight1Title: '−24 мин к засыпанию',
      insight1Desc: 'В дни, когда вы делаете 5-минутную практику до 16:00, вечерний пульс снижается быстрее.',
      insight2Title: '+31% к вечернему фокусу',
      insight2Desc: 'Короткий сброс рабочей памяти в 14:30 убирает послеобеденный спад энергии.',
      insight3Title: 'Стабильность 7 дней',
      insight3Desc: 'Ваша регулярность чек-инов выше, чем у 82% пользователей на этой неделе.',
      chartTitle: 'Динамика за неделю: Индекс восстановления и Когнитивная нагрузка',
      legendRecovery: 'Индекс восстановления (%)',
      legendLoad: 'Когнитивная нагрузка (%)',
      days: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
      practiceDoneTag: 'Была практика 5 мин',
    },
    science: {
      sectionBadge: 'Научная база NeuroPulse',
      title: 'Протоколы, подтвержденные нейрофизиологией',
      subtitle: 'Короткие заметки о механизмах работы блуждающего нерва, аденозина и зрительной коры.',
      readMore: 'Подробнее',
    },
    pricing: {
      sectionBadge: 'Тарифы и доступ',
      title: 'Начните бесплатно — масштабируйте на всю команду',
      subtitle: 'Базовый трекинг и 3 универсальные практики доступны навсегда без привязки карты.',
      perMonth: '/ мес',
      plans: [
        {
          id: 'free',
          name: 'Starter',
          price: '$0',
          desc: 'Для знакомства с когнитивной гигиеной и ежедневных чек-инов.',
          features: [
            'Утренний и дневной чек-ин за 30 сек',
            'Базовый журнал длительности сна',
            '3 базовые дыхательные практики',
            '15-секундный тест реакции',
          ],
          cta: 'Выбрать Starter',
          popular: false,
        },
        {
          id: 'pro',
          name: 'NeuroPulse Pro',
          price: '$6',
          desc: 'Полная библиотека протоколов и персональная аналитика связей.',
          features: [
            'Все протоколы (NSDR, сон, антистресс, фокус)',
            'Умный подбор по времени суток и сну',
            'Еженедельные инсайты корреляций',
            'Синхронизация с Apple Health / Google Fit',
          ],
          cta: 'Попробовать Pro 14 дней',
          popular: true,
        },
        {
          id: 'b2b',
          name: 'Teams & B2B',
          price: '$4',
          desc: 'Профилактика выгорания для IT-команд, студий и агентств (за сотрудника).',
          features: [
            'Анонимный дашборд уровня нагрузки отдела',
            'Интеграция напоминаний в Slack и Telegram',
            'Корпоративные челленджи восстановления',
            'Персональный онбординг команды',
          ],
          cta: 'Оставить заявку B2B',
          popular: false,
        },
      ],
      leadFormTitle: 'Записаться на ранний доступ / B2B-демо',
      leadFormSubtitle: 'Заявка мгновенно попадет в админ-панель стартапа для обработки.',
      namePlaceholder: 'Ваше имя',
      contactPlaceholder: 'Telegram (@username) или Email',
      planSelectLabel: 'Интересующий тариф',
      submitLead: 'Отправить заявку',
      leadSuccess: 'Заявка принята! Вы можете увидеть её в разделе «Админ-панель → Заявки и чек-ины».',
    },
    admin: {
      badge: 'Панель управления продуктом (CRUD)',
      title: 'Админ-панель NeuroPulse',
      subtitle:
        'Управляйте библиотекой практик, научными карточками и заявками пользователей. Все изменения в реальном времени обновляют клиентский сайт на обоих языках (RU / O\'Z).',
      backToSite: 'Вернуться на сайт',
      kpiPractices: 'Активных практик',
      kpiCheckins: 'Всего чек-инов',
      kpiAvgIndex: 'Средний индекс',
      kpiLeads: 'Заявок в работе',
      tabs: {
        practices: 'Практики (CRUD)',
        articles: 'База знаний (CRUD)',
        logs: 'Чек-ины и Заявки',
      },
      addPracticeBtn: 'Добавить практику',
      editPracticeTitle: 'Редактировать практику',
      createPracticeTitle: 'Новая практика восстановления',
      addArticleBtn: 'Добавить статью',
      editArticleTitle: 'Редактировать статью',
      createArticleTitle: 'Новая статья в базу знаний',
      form: {
        titleRu: 'Название (RU)',
        titleUz: 'Название (O\'Z)',
        descRu: 'Описание и инструкция (RU)',
        descUz: 'Описание и инструкция (O\'Z)',
        category: 'Категория состояния',
        duration: 'Длительность (мин)',
        inhale: 'Вдох (сек)',
        hold: 'Пауза (сек)',
        exhale: 'Выдох (сек)',
        active: 'Показывать на сайте',
        tagRu: 'Тег / Категория (RU)',
        tagUz: 'Тег / Категория (O\'Z)',
        readTime: 'Время чтения (мин)',
        save: 'Сохранить изменения',
        cancel: 'Отмена',
      },
      table: {
        title: 'Название (RU / O\'Z)',
        category: 'Категория',
        duration: 'Время / Ритм',
        status: 'Статус',
        actions: 'Действия',
        active: 'Активна',
        hidden: 'Скрыта',
        date: 'Время',
        type: 'Тип',
        details: 'Детали',
        leadStatus: 'Статус заявки',
      },
      leadStatuses: {
        new: 'Новая',
        contacted: 'В работе',
        done: 'Подключен',
      },
      subtabsLogs: {
        leads: 'Заявки на тарифы',
        checkins: 'Журнал чек-инов',
      },
      confirmDeleteHint: 'Нажмите еще раз для удаления',
    },
    footer: {
      rights: '© 2026 NeuroPulse. Платформа когнитивного восстановления и гигиены сна.',
      note: 'Демо-прототип стартапа • Полная поддержка RU / O\'Z и встроенный CRUD.',
    },
  },

  uz: {
    brandName: 'NeuroPulse',
    brandTagline: 'Kognitiv gigiyena va tiklanish',
    nav: {
      overview: 'Asosiy',
      checkin: 'Chek-in 30s',
      reaction: 'Fokus testi',
      practices: 'Amaliyotlar',
      ai: 'AI-yordamchi',
      analytics: 'Analitika',
      science: 'Bilimlar bazasi',
      pricing: 'Tariflar',
      admin: 'Admin-panel',
      clientMode: 'Sayt / Ilova',
      login: 'Kirish',
      signup: 'Ro‘yxatdan o‘tish',
      logout: 'Chiqish',
    },
    ai: {
      sectionBadge: 'Intellektual tahlil va 24/7 yordam',
      title: 'Tiklanish va salomatlik bo‘yicha AI-yordamchi',
      subtitle:
        'Qayeringiz og‘riyapti yoki qanday noqulaylik sezyapsiz (bosh, ko‘z, bo‘yin, bel, xavotir, uyqusizlik) — AI simptomlarni tahlil qilib, xavfsiz harakatlar rejasini taklif qiladi.',
      disclaimer:
        'AI-yordamchi shifokor o‘rnini bosmaydi. Kuchli og‘riq, yuqori harorat yoki xavfli alomatlarda darhol shifokorga murojaat qiling.',
      placeholder: 'Masalan: noutbukda 6 soat ishlagandan keyin boshim og‘riyapti, ko‘zim charchadi...',
      sendBtn: 'Yuborish',
      thinking: 'AI alomatlaringizni tahlil qilmoqda...',
      quickPromptsTitle: 'Tezkor savollar:',
      quickPrompts: [
        'Ekrandan boshim og‘riyapti va ko‘zim charchadi',
        'O‘tirib ishlashdan bo‘yin va belim qotib qoldi',
        'Uxlab qolish qiyin, fikrlar to‘xtamayapti',
        'Kuchli charchoq va ko‘krakda xavotir bor',
      ],
      welcomeMsg:
        'Assalomu alaykum! Men sizning NeuroPulse AI-yordamchingizman. Sizni aynan nima bezovta qilayotganini yozing — qayeringiz og‘riyapti yoki qanday charchoq sezyapsiz. Men tavsiyalar va mos amaliyotni tanlab beraman.',
      apiKeyBtn: 'AI API-kalit',
      apiKeyTitle: 'Haqiqiy Gemini API ni ulash',
      apiKeyPlaceholder: 'Gemini API kalitingizni kiriting (AIza...)',
      apiKeyHint:
        'Kalit bilan javoblar real vaqt rejimida Gemini modeli orqali beriladi. Kalitsiz ichki aqlli rejim ishlaydi.',
      saveKey: 'Saqlash',
      clearChat: 'Chatni tozalash',
    },
    auth: {
      loginTitle: 'NeuroPulse-ga kirish',
      signupTitle: 'Ro‘yxatdan o‘tish',
      verifyTitle: 'Emailni tasdiqlash',
      subtitle: 'Kirish yoki ro‘yxatdan o‘tish uchun emailni kiriting. Admin-panelga faqat administrator kira oladi.',
      emailLabel: 'Elektron pochta',
      emailPlaceholder: 'name@example.com',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan, Shaxida',
      sendCodeBtn: 'Pochtaga kod yuborish',
      codeSentInfo: '6 xonali tasdiqlash kodini quyidagi manzilga yubordik:',
      codeLabel: 'Tasdiqlash kodi (6 ta raqam)',
      verifyBtn: 'Tasdiqlash va kirish',
      resendCode: 'Kodni qayta yuborish',
      changeEmail: 'Emailni o‘zgartirish',
      invalidEmail: 'To‘g‘ri email manzilini kiriting.',
      invalidCode: 'Tasdiqlash kodi noto‘g‘ri. Qaytadan urinib ko‘ring.',
      adminOnlyError: 'Ruxsat yo‘q! Admin-panelga faqat ruzikulovashaxida@gmail.com emaili bilan kirish mumkin',
      loginSuccess: 'Akkauntga muvaffaqiyatli kirdingiz!',
      logoutSuccess: 'Akkauntdan chiqdingiz.',
      demoCodeBanner: 'Demo-rejim (EmailJS ulanmagan). Tasdiqlash kodingiz:',
      realCodeSentBanner: 'Haqiqiy tasdiqlash kodi pochtangizga yuborildi!',
      sendingCode: 'Kod yuborilmoqda...',
    },
    hero: {
      badge: 'Qimmat bilaguzuklarsiz • 3–7 daqiqalik ilmiy mikroprotokollar',
      title: 'Ish yuklamasi cho‘qqisida 5 daqiqada fikr tiniqligini qaytaring',
      subtitle:
        'NeuroPulse uyqu sifati, kunduzgi kognitiv charchoq va stressni o‘zaro bog‘laydi — kunduzi «boshdagi tuman»ni tarqatish yoki kechqurun tez uxlash uchun qisqa amaliyotni darhol tanlab beradi.',
      ctaCheckin: '30 soniyalik chek-indan o‘tish',
      ctaTest: 'Reaksiya tezligi testi',
      liveIndexTitle: 'Bugungi tiklanish indeksingiz',
      liveIndexStatusOptimal: 'Optimal resurs',
      liveIndexStatusModerate: 'Qisqa yengillik kerak',
      liveIndexStatusLow: 'Yuqori kognitiv charchoq',
      sleepMetric: 'O‘tgan tungi uyqu',
      loadMetric: 'Kognitiv yuklama',
      focusWindow: 'Eng yuqori fokus vaqti',
      focusWindowVal: '10:00 – 13:30',
      recommendedNow: 'Hozir tavsiya etiladi',
      startNow: 'Protokolni boshlash',
    },
    checkin: {
      sectionBadge: 'Holatni aqlli diagnostika qilish',
      title: '30 soniyalik holat pulsi',
      subtitle:
        'Kun vaqti va joriy ko‘rsatkichlarni belgilang. Algoritm bazadan mos amaliyotni darhol tanlaydi va natijani jurnalga saqlaydi.',
      timeOfDay: 'Chek-in vaqti',
      morning: 'Ertalab',
      afternoon: 'Kunduzi',
      evening: 'Kechqurun',
      sleepHours: 'Uyqu davomiyligi (soat)',
      sleepQuality: 'Uyqu sifati',
      cognitiveLoad: 'Kognitiv yuklama (aqliy charchoq)',
      stressLevel: 'Stress / zo‘riqish darajasi',
      levels: ['Juda past', 'Past', 'O‘rtacha', 'Yuqori', 'Kritik'],
      sleepLevels: ['Juda yomon', 'Yuzaki', 'Me’yorida', 'Yaxshi', 'Chuqur'],
      submitBtn: 'Amaliyot tanlash va saqlash',
      resultTitle: 'Shaxsiy protokol tanlandi',
      resultScore: 'Hisoblangan resurs indeksi',
      resultWhy: 'Nima uchun bu amaliyot tanlandi:',
      reasons: {
        overload: 'Yuqori kognitiv yuklama aniqlandi — ishchi xotirani bo‘shatish talab etiladi.',
        sleep_debt: 'Uyqu yetishmovchiligi aniqlandi — ortiqcha kofeinsiz yumshoq faollashuv protokoli kerak.',
        stress: 'Stress darajasi yuqori — nafas olish protokoli yurak urishi va kortizolni tez pasaytiradi.',
        evening: 'Kechki vaqt — protokol uyqudan oldin «fikrlar girdobi»ni to‘xtatishga yordam beradi.',
      },
      launchRecommended: 'Amaliyotni hozir boshlash',
      savedToast: 'Chek-in jurnalga saqlandi va analitikada hisobga olindi!',
    },
    reaction: {
      sectionBadge: 'Charchoqning obyektiv biomarkeri',
      title: '15 soniyalik kognitiv tezlik testi',
      subtitle:
        'Subyektiv his-tuyg‘ular aldamchi bo‘lishi mumkin. Haqiqiy neyromotor reaksiya tezligini o‘lchash uchun rang o‘zgarganda 5 ta tezkor bosish seriyasidan o‘ting.',
      idleTitle: 'Reaksiya tezligini tekshirishga tayyormisiz?',
      idleDesc: '«Boshlash» tugmasini bosing, ekran zumrad rangga kirishini kuting va imkon qadar tezroq bosing (5 raund).',
      startBtn: 'Testni boshlash (5 raund)',
      waitTitle: 'Yashil signalni kuting...',
      waitDesc: 'Vaqtidan oldin bosmang',
      clickTitle: 'HOZIR BOSING!',
      tooEarlyTitle: 'Juda erta!',
      tooEarlyDesc: 'Siz signaldan oldin bosdingiz. Raundni davom ettirish uchun bosing.',
      roundLabel: 'Raund',
      ofLabel: 'dan',
      ms: 'ms',
      resultTitle: 'Neyrotest natijasi',
      avgSpeed: 'O‘rtacha reaksiya',
      fatigueStatus: 'Charchoq bahosi',
      statusFresh: 'Yuqori neyro-tetiklik (a’lo darajadagi fokus)',
      statusNormal: 'Ishchi me’yor (yengil charchoq)',
      statusTired: 'Kognitiv charchoq (5 daqiqalik NSDR tavsiya etiladi)',
      retryBtn: 'Qaytadan o‘tish',
      doRecoveryBtn: 'Charchoqni amaliyot bilan yechish',
    },
    practices: {
      sectionBadge: 'Protokollar kutubxonasi (admin-panel bilan sinxronlangan)',
      title: 'Qisqa tiklanish amaliyotlari',
      subtitle:
        'Hech qanday ezoterika yo‘q — faqat «Oldin va Keyin» ta’sirini o‘lchaydigan 3–7 daqiqalik nafas olish, nigohni yoyish va NSDR protokollari.',
      filterAll: 'Barcha protokollar',
      categories: {
        overload: 'Aqliy zo‘riqish',
        sleep_debt: 'Uyqusizlik',
        stress: 'Stress va xavotir',
        evening: 'Kechki tinchlanish',
      },
      min: 'daq',
      startPractice: 'Taymerni boshlash',
      inactiveBadge: 'Yashirilgan',
      emptyFilter: 'Ushbu toifada hozircha faol amaliyotlar yo‘q.',
    },
    player: {
      beforeTitle: 'Amaliyotdan OLDIN fikr tiniqligini baholang',
      beforeDesc: '1 (kuchli tuman/zo‘riqish) dan 10 (to‘liq tiniqlik) gacha shkalada',
      beginSession: 'Sessiyani boshlash',
      inhale: 'Chuqur nafas olish',
      hold: 'Pauza / Ushlab turish',
      exhale: 'Sekin nafas chiqarish',
      cyclesCompleted: 'Bajarilgan sikllar',
      pause: 'Pauza',
      resume: 'Davom ettirish',
      finishEarly: 'Yakunlash va baholash',
      afterTitle: 'Amaliyotdan KEYIN holatingiz qanday?',
      afterDesc: 'Ko‘rsatkichni boshlang‘ich daraja bilan solishtiramiz',
      saveResult: 'Natijani saqlash',
      summaryTitle: 'Sessiya yakunlandi!',
      improvementText: 'Tiniqlik va xotirjamlik o‘sishi:',
      closeModal: 'Saytga qaytish',
    },
    analytics: {
      sectionBadge: 'Bog‘liqliklarning dalillarga asoslangan analitikasi',
      title: 'Kunduzgi tanaffuslar uyqu va fokusga qanday ta’sir qiladi',
      subtitle:
        'Murakkab uyqu fazalari grafiklari o‘rniga biz kunduzgi 5 daqiqalik yengillik va tunda tez uxlab qolish o‘rtasidagi to‘g‘ridan-to‘g‘ri bog‘liqlikni ko‘rsatamiz.',
      insight1Title: 'Uxlab qolish −24 daqiqaga tezroq',
      insight1Desc: 'Soat 16:00 gacha 5 daqiqalik amaliyot bajargan kunlaringizda kechki puls tezroq pasayadi.',
      insight2Title: 'Kechki fokusga +31% o‘sish',
      insight2Desc: 'Soat 14:30 da ishchi xotirani qisqa bo‘shatish tushlikdan keyingi charchoqni yo‘qotadi.',
      insight3Title: '7 kunlik barqarorlik',
      insight3Desc: 'Chek-inlarni muntazam o‘tkazish bo‘yicha bu hafta 82% foydalanuvchilardan yuqori natijadasiz.',
      chartTitle: 'Haftalik dinamika: Tiklanish indeksi va Kognitiv yuklama',
      legendRecovery: 'Tiklanish indeksi (%)',
      legendLoad: 'Kognitiv yuklama (%)',
      days: ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'],
      practiceDoneTag: '5 daq amaliyot bajarildi',
    },
    science: {
      sectionBadge: 'NeuroPulse ilmiy bazasi',
      title: 'Neyrofiziologiya bilan tasdiqlangan protokollar',
      subtitle: 'Adashgan nerv (vagus), adenozin va ko‘rish po‘stlog‘i ishlash mexanizmlari haqida qisqa ma’lumotlar.',
      readMore: 'Batafsil',
    },
    pricing: {
      sectionBadge: 'Tariflar va kirish',
      title: 'Bepul boshlang — butun jamoa uchun kengaytiring',
      subtitle: 'Asosiy treking va 3 ta universal amaliyot karta ulamasdan doimiy ravishda bepul.',
      perMonth: '/ oy',
      plans: [
        {
          id: 'free',
          name: 'Starter',
          price: '$0',
          desc: 'Kognitiv gigiyena va kunlik chek-inlar bilan tanishish uchun.',
          features: [
            '30 soniyalik ertalabki va kunduzgi chek-in',
            'Uyqu davomiyligining asosiy jurnali',
            '3 ta asosiy nafas olish amaliyoti',
            '15 soniyalik reaksiya tezligi testi',
          ],
          cta: 'Starter-ni tanlash',
          popular: false,
        },
        {
          id: 'pro',
          name: 'NeuroPulse Pro',
          price: '$6',
          desc: 'Protokollarning to‘liq kutubxonasi va shaxsiy bog‘liqliklar analitikasi.',
          features: [
            'Barcha protokollar (NSDR, uyqu, antistress, fokus)',
            'Kun vaqti va uyquga qarab aqlli tanlov',
            'Haftalik korrelyatsiya insaytlari',
            'Apple Health / Google Fit bilan sinxronizatsiya',
          ],
          cta: 'Pro-ni 14 kun sinab ko‘rish',
          popular: true,
        },
        {
          id: 'b2b',
          name: 'Teams & B2B',
          price: '$4',
          desc: 'IT-jamoalar, studiyalar va agentliklar uchun charchoq profilaktikasi (har bir xodimga).',
          features: [
            'Bo‘lim yuklamasi darajasining anonim dashbordi',
            'Slack va Telegram-ga eslatmalar integratsiyasi',
            'Korporativ tiklanish chellenjlari',
            'Jamoa uchun shaxsiy onbording',
          ],
          cta: 'B2B ariza qoldirish',
          popular: false,
        },
      ],
      leadFormTitle: 'Erta kirish / B2B-demo uchun yozilish',
      leadFormSubtitle: 'Ariza darhol ko‘rib chiqish uchun startapning admin-paneliga tushadi.',
      namePlaceholder: 'Ismingiz',
      contactPlaceholder: 'Telegram (@username) yoki Email',
      planSelectLabel: 'Qiziqtirgan tarif',
      submitLead: 'Ariza yuborish',
      leadSuccess: 'Ariza qabul qilindi! Uni «Admin-panel → Arizalar va chek-inlar» bo‘limida ko‘rishingiz mumkin.',
    },
    admin: {
      badge: 'Mahsulotni boshqarish paneli (CRUD)',
      title: 'NeuroPulse Admin-paneli',
      subtitle:
        'Amaliyotlar kutubxonasi, ilmiy kartochkalar va foydalanuvchi arizalarini boshqaring. Barcha o‘zgarishlar real vaqt rejimida ikkala tilda (RU / O\'Z) mijoz saytini yangilaydi.',
      backToSite: 'Saytga qaytish',
      kpiPractices: 'Faol amaliyotlar',
      kpiCheckins: 'Jami chek-inlar',
      kpiAvgIndex: 'O‘rtacha indeks',
      kpiLeads: 'Jarayondagi arizalar',
      tabs: {
        practices: 'Amaliyotlar (CRUD)',
        articles: 'Bilimlar bazasi (CRUD)',
        logs: 'Chek-inlar va Arizalar',
      },
      addPracticeBtn: 'Amaliyot qo‘shish',
      editPracticeTitle: 'Amaliyotni tahrirlash',
      createPracticeTitle: 'Yangi tiklanish amaliyoti',
      addArticleBtn: 'Maqola qo‘shish',
      editArticleTitle: 'Maqolani tahrirlash',
      createArticleTitle: 'Bilimlar bazasiga yangi maqola',
      form: {
        titleRu: 'Nomi (RU)',
        titleUz: 'Nomi (O\'Z)',
        descRu: 'Tavsif va ko‘rsatma (RU)',
        descUz: 'Tavsif va ko‘rsatma (O\'Z)',
        category: 'Holat toifasi',
        duration: 'Davomiyligi (daq)',
        inhale: 'Nafas olish (son)',
        hold: 'Pauza (son)',
        exhale: 'Nafas chiqarish (son)',
        active: 'Saytda ko‘rsatish',
        tagRu: 'Teg / Toifa (RU)',
        tagUz: 'Teg / Toifa (O\'Z)',
        readTime: 'O‘qish vaqti (daq)',
        save: 'O‘zgarishlarni saqlash',
        cancel: 'Bekor qilish',
      },
      table: {
        title: 'Nomi (RU / O\'Z)',
        category: 'Toifa',
        duration: 'Vaqt / Ritm',
        status: 'Holati',
        actions: 'Amallar',
        active: 'Faol',
        hidden: 'Yashirilgan',
        date: 'Vaqt',
        type: 'Turi',
        details: 'Tafsilotlar',
        leadStatus: 'Ariza holati',
      },
      leadStatuses: {
        new: 'Yangi',
        contacted: 'Jarayonda',
        done: 'Ulangan',
      },
      subtabsLogs: {
        leads: 'Tarif arizalari',
        checkins: 'Chek-inlar jurnali',
      },
      confirmDeleteHint: 'O‘chirish uchun yana bir marta bosing',
    },
    footer: {
      rights: '© 2026 NeuroPulse. Kognitiv tiklanish va uyqu gigiyenasi platformasi.',
      note: 'Startap demo-prototipi • To‘liq RU / O\'Z qo‘llab-quvvatlovi va ichki CRUD.',
    },
  },
};

// ============================================================================
// НАЧАЛЬНЫЕ ДАННЫЕ (СВЯЗАНЫ С CRUD АДМИН-ПАНЕЛЬЮ)
// ============================================================================
const INITIAL_PRACTICES = [
  {
    id: 'p1',
    titleRu: 'Физиологический вздох (Сброс кортизола)',
    titleUz: 'Fiziologik xo‘rsinish (Kortizolni pasaytirish)',
    descRu:
      'Двойной вдох носом для полного раскрытия альвеол легких и длинный плавный выдох ртом. Снижает частоту пульса за 90 секунд.',
    descUz:
      'O‘pka alveolalarini to‘liq ochish uchun burun orqali qo‘sh nafas olish va og‘iz orqali uzun sekin nafas chiqarish. 90 soniyada pulsni pasaytiradi.',
    category: 'stress',
    duration: 3,
    rhythm: { inhale: 4, hold: 2, exhale: 8 },
    active: true,
  },
  {
    id: 'p2',
    titleRu: 'Микро-NSDR: Перезагрузка рабочей памяти',
    titleUz: 'Mikro-NSDR: Ishchi xotirani qayta yuklash',
    descRu:
      'Протокол глубокого отдыха без сна (Non-Sleep Deep Rest). Закройте глаза и направляйте внимание по телу на каждый длинный выдох.',
    descUz:
      'Uyqusiz chuqur dam olish protokoli (Non-Sleep Deep Rest). Ko‘zlarni yuming va har bir uzun nafas chiqarishda e’tiborni tanaga yo‘naltiring.',
    category: 'overload',
    duration: 5,
    rhythm: { inhale: 4, hold: 4, exhale: 6 },
    active: true,
  },
  {
    id: 'p3',
    titleRu: 'Ритм активации «Ясный фокус» (вместо кофе)',
    titleUz: '«Tiniq fokus» faollashuv ritmi (qahva o‘rniga)',
    descRu:
      'Активный ритмичный вдох с короткой задержкой стимулирует симпатический тонус и повышает уровень норадреналина без скачков тревоги.',
    descUz:
      'Qisqa ushlab turish bilan faol ritmik nafas olish simpatik tonusni rag‘batlantiradi va xavotirsiz noradrenalin darajasini oshiradi.',
    category: 'sleep_debt',
    duration: 4,
    rhythm: { inhale: 5, hold: 3, exhale: 4 },
    active: true,
  },
  {
    id: 'p4',
    titleRu: 'Вечернее торможение 4-7-8 перед сном',
    titleUz: 'Uyqudan oldin 4-7-8 kechki tinchlanish',
    descRu:
      'Классический парасимпатический протокол для остановки потока рабочих мыслей и подготовки нервной системы к глубокой фазе сна.',
    descUz:
      'Ishchi fikrlar oqimini to‘xtatish va asab tizimini chuqur uyqu fazasiga tayyorlash uchun klassik parasimpatik protokol.',
    category: 'evening',
    duration: 6,
    rhythm: { inhale: 4, hold: 7, exhale: 8 },
    active: true,
  },
  {
    id: 'p5',
    titleRu: 'Панорамная расфокусировка зрения',
    titleUz: 'Ko‘rishni panoramali yoyish amaliyoti',
    descRu:
      'Переключение с туннельного фокуса монитора на периферийное зрение. Мгновенно снижает напряжение зрительной коры и лобных долей.',
    descUz:
      'Monitorning tor fokusidan periferik ko‘rishga o‘tish. Ko‘rish po‘stlog‘i va peshona bo‘laklari zo‘riqishini darhol kamaytiradi.',
    category: 'overload',
    duration: 3,
    rhythm: { inhale: 4, hold: 2, exhale: 6 },
    active: true,
  },
];

const INITIAL_ARTICLES = [
  {
    id: 'a1',
    tagRu: 'Нейробиология сна',
    tagUz: 'Uyqu neyrobiologiyasi',
    titleRu: 'Почему после 15:00 лучше сделать 5 минут NSDR, чем выпить эспрессо',
    titleUz: 'Nima uchun soat 15:00 dan keyin espresso o‘rniga 5 daqiqa NSDR qilgan ma’qul',
    descRu:
      'Кофеин блокирует аденозиновые рецепторы, но не убирает накопленную усталость и ухудшает архитектуру глубокого сна ночью. Короткий протокол NSDR восстанавливает дофамин в полосатом теле.',
    descUz:
      'Kofein adenozin retseptorlarini bloklaydi, lekin to‘plangan charchoqni ketkazmaydi va tungi chuqur uyqu sifatini pasaytiradi. Qisqa NSDR protokoli esa dofaminni tiklaydi.',
    readTime: 3,
  },
  {
    id: 'a2',
    tagRu: 'Дыхание и Vagus',
    tagUz: 'Nafas va Vagus nervi',
    titleRu: 'Как удлиненный выдох тормозит пульс через блуждающий нерв',
    titleUz: 'Uzaytirilgan nafas chiqarish adashgan nerv orqali pulsni qanday sekinlashtiradi',
    descRu:
      'Когда выдох длиннее вдоха в 1.5–2 раза, барорецепторы сердца отправляют сигнал в ствол мозга, активируя парасимпатическую нервную систему за 4–6 циклов.',
    descUz:
      'Nafas chiqarish nafas olishdan 1.5–2 barobar uzun bo‘lganda, yurak baroretseptorlari miya ustuniga signal yuborib, 4–6 siklda parasimpatik tizimni faollashtiradi.',
    readTime: 4,
  },
  {
    id: 'a3',
    tagRu: 'Когнитивная гигиена',
    tagUz: 'Kognitiv gigiyena',
    titleRu: 'Цена переключения контекста и «остаток внимания»',
    titleUz: 'Kontekstni almashtirish narxi va «diqqat qoldig‘i»',
    descRu:
      'Частые уведомления оставляют часть рабочей памяти в предыдущей задаче. 3-минутная пауза с закрытыми глазами обнуляет когнитивный шум перед сложным спринтом.',
    descUz:
      'Tez-tez keladigan bildirishnomalar ishchi xotiraning bir qismini oldingi vazifada ushlab qoladi. Ko‘zlarni yumib 3 daqiqalik tanaffus qilish kognitiv shovqinni tozalaydi.',
    readTime: 3,
  },
];

const INITIAL_CHECKINS = [
  {
    id: 'c1',
    timeOfDay: 'morning',
    sleepHours: 7.5,
    sleepQuality: 4,
    cognitiveLoad: 2,
    stressLevel: 2,
    recoveryIndex: 82,
    recommendedCategory: 'overload',
    timestamp: 'Сегодня, 08:45',
  },
  {
    id: 'c2',
    timeOfDay: 'afternoon',
    sleepHours: 6.0,
    sleepQuality: 3,
    cognitiveLoad: 4,
    stressLevel: 4,
    recoveryIndex: 54,
    recommendedCategory: 'stress',
    timestamp: 'Сегодня, 14:20',
  },
  {
    id: 'c3',
    timeOfDay: 'evening',
    sleepHours: 7.0,
    sleepQuality: 4,
    cognitiveLoad: 4,
    stressLevel: 3,
    recoveryIndex: 66,
    recommendedCategory: 'evening',
    timestamp: 'Вчера, 22:10',
  },
];

const INITIAL_LEADS = [
  {
    id: 'l1',
    name: 'Азиз Каримов',
    contact: '@aziz_pm (Telegram)',
    plan: 'NeuroPulse Pro',
    status: 'new',
    createdAt: 'Сегодня, 12:15',
  },
  {
    id: 'l2',
    name: 'Елена Соколова (FinTech Lab)',
    contact: 'e.sokolova@fintechlab.io',
    plan: 'Teams & B2B',
    status: 'contacted',
    createdAt: 'Вчера, 17:40',
  },
];

const WEEKLY_DATA = [
  { dayIdx: 0, recovery: 64, load: 78, practiced: false },
  { dayIdx: 1, recovery: 76, load: 68, practiced: true },
  { dayIdx: 2, recovery: 81, load: 62, practiced: true },
  { dayIdx: 3, recovery: 58, load: 85, practiced: false },
  { dayIdx: 4, recovery: 79, load: 70, practiced: true },
  { dayIdx: 5, recovery: 88, load: 42, practiced: true },
  { dayIdx: 6, recovery: 84, load: 48, practiced: true },
];

// ============================================================================
// ГЛАВНЫЙ КОМПОНЕНТ ПРИЛОЖЕНИЯ
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('ru');
  const t = TRANSLATIONS[lang];

  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // ============================================================================
  // СОСТОЯНИЕ АВТОРИЗАЦИИ (LOG IN / SIGN UP + EMAIL ВЕРИФИКАЦИЯ)
  // ============================================================================
  const [currentUser, setCurrentUser] = useState(null); // { email, name, isAdmin }
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [authStep, setAuthStep] = useState('form'); // 'form' | 'verify'
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [verificationInput, setVerificationInput] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [authError, setAuthError] = useState('');
  const [isSendingCode, setIsSendingCode] = useState(false);

  // ============================================================================
  // СОСТОЯНИЕ AI-АССИСТЕНТА
  // ============================================================================
  const [aiApiKey, setAiApiKey] = useState(DEFAULT_GEMINI_API_KEY);
  const [aiSettingsOpen, setAiSettingsOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: TRANSLATIONS.ru.ai.welcomeMsg,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const isAdmin = currentUser?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setAuthStep('form');
    setAuthError('');
    setVerificationInput('');
    setAuthModalOpen(true);
  };

  const handleSendVerificationCode = async (e) => {
    if (e) e.preventDefault();
    const cleanedEmail = authEmail.trim().toLowerCase();
    if (!cleanedEmail || !cleanedEmail.includes('@') || !cleanedEmail.includes('.')) {
      setAuthError(t.auth.invalidEmail);
      return;
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setIsSendingCode(true);
    setAuthError('');

    try {
      // Настоящая отправка кода через EmailJS REST API, если указаны ключи
      if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY) {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: EMAILJS_SERVICE_ID,
            template_id: EMAILJS_TEMPLATE_ID,
            user_id: EMAILJS_PUBLIC_KEY,
            template_params: {
              to_email: cleanedEmail,
              to_name: authName.trim() || cleanedEmail.split('@')[0],
              verification_code: code,
            },
          }),
        });
        if (!res.ok) {
          throw new Error('EmailJS failed');
        }
        setGeneratedCode(code);
        setAuthStep('verify');
        setVerificationInput('');
        showToast(t.auth.realCodeSentBanner);
      } else {
        setGeneratedCode(code);
        setAuthStep('verify');
        setVerificationInput('');
        showToast(`${t.auth.demoCodeBanner} ${code}`);
      }
    } catch (err) {
      setGeneratedCode(code);
      setAuthStep('verify');
      setVerificationInput('');
      showToast(`${t.auth.demoCodeBanner} ${code}`);
    } finally {
      setIsSendingCode(false);
    }
  };

  // Недостающие состояния данных и уведомлений
  const [practices, setPractices] = useState(INITIAL_PRACTICES);
  const [articles, setArticles] = useState(INITIAL_ARTICLES);
  const [checkins, setCheckins] = useState(INITIAL_CHECKINS);
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const navigateTo = (page) => {
    if (page === 'admin' && !isAdmin) {
      showToast(t.auth.adminOnlyError);
      if (!currentUser) openAuthModal('login');
      return;
    }
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVerifyCode = (e) => {
    e.preventDefault();
    if (verificationInput.trim() !== generatedCode) {
      setAuthError(t.auth.invalidCode);
      return;
    }
    const cleanedEmail = authEmail.trim().toLowerCase();
    const userObj = {
      email: cleanedEmail,
      name: authName.trim() || cleanedEmail.split('@')[0],
      isAdmin: cleanedEmail === ADMIN_EMAIL.toLowerCase(),
    };
    setCurrentUser(userObj);
    setAuthModalOpen(false);
    setAuthStep('form');
    setAuthError('');
    showToast(t.auth.loginSuccess);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('home');
    showToast(t.auth.logoutSuccess);
  };

  // Чек-ин состояния
  const [checkinForm, setCheckinForm] = useState({
    timeOfDay: 'afternoon',
    sleepHours: 7,
    sleepQuality: 4,
    cognitiveLoad: 3,
    stressLevel: 3,
  });
  const [checkinResult, setCheckinResult] = useState(null);

  const latestCheckin = checkins[0] || INITIAL_CHECKINS[0];
  const currentRecoveryIndex = latestCheckin.recoveryIndex;
  const avgIndex = useMemo(() => {
    if (!checkins.length) return 0;
    return Math.round(checkins.reduce((acc, c) => acc + c.recoveryIndex, 0) / checkins.length);
  }, [checkins]);

  const handleCheckinSubmit = (e) => {
    e.preventDefault();
    const score = Math.max(
      15,
      Math.min(
        98,
        Math.round(
          checkinForm.sleepHours * 6 +
            checkinForm.sleepQuality * 8 -
            checkinForm.cognitiveLoad * 6 -
            checkinForm.stressLevel * 5 +
            35
        )
      )
    );
    let recCat = 'overload';
    if (checkinForm.timeOfDay === 'evening') recCat = 'evening';
    else if (checkinForm.stressLevel >= 4) recCat = 'stress';
    else if (checkinForm.sleepHours < 6.5 || checkinForm.sleepQuality <= 2) recCat = 'sleep_debt';

    const recommendedPractice =
      practices.find((p) => p.active && p.category === recCat) ||
      practices.find((p) => p.active) ||
      practices[0];

    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}`;

    const newCheckin = {
      id: 'c_' + Date.now(),
      ...checkinForm,
      recoveryIndex: score,
      recommendedCategory: recCat,
      timestamp: lang === 'ru' ? `Сегодня, ${timeStr}` : `Bugun, ${timeStr}`,
    };

    setCheckins((prev) => [newCheckin, ...prev]);
    setCheckinResult({ ...newCheckin, practice: recommendedPractice });
    showToast(t.checkin.savedToast);
  };

  // Тест реакции
  const [reactionState, setReactionState] = useState('idle'); // idle | waiting | go | tooEarly | done
  const [reactionRounds, setReactionRounds] = useState([]);
  const reactionStartRef = useRef(0);
  const reactionTimerRef = useRef(null);

  const startReactionRound = () => {
    clearTimeout(reactionTimerRef.current);
    setReactionState('waiting');
    const delay = 1400 + Math.random() * 2200;
    reactionTimerRef.current = setTimeout(() => {
      reactionStartRef.current = performance.now();
      setReactionState('go');
    }, delay);
  };

  const handleReactionStart = () => {
    setReactionRounds([]);
    startReactionRound();
  };

  const handleReactionPadClick = () => {
    if (reactionState === 'idle' || reactionState === 'done') return;
    if (reactionState === 'waiting') {
      clearTimeout(reactionTimerRef.current);
      setReactionState('tooEarly');
      return;
    }
    if (reactionState === 'tooEarly') {
      startReactionRound();
      return;
    }
    if (reactionState === 'go') {
      const ms = Math.round(performance.now() - reactionStartRef.current);
      const next = [...reactionRounds, ms];
      setReactionRounds(next);
      if (next.length >= 5) {
        setReactionState('done');
      } else {
        startReactionRound();
      }
    }
  };

  useEffect(() => {
    return () => clearTimeout(reactionTimerRef.current);
  }, []);

  const avgReactionMs = useMemo(() => {
    if (!reactionRounds.length) return 0;
    return Math.round(reactionRounds.reduce((a, b) => a + b, 0) / reactionRounds.length);
  }, [reactionRounds]);

  // Библиотека практик и плеер
  const [practiceFilter, setPracticeFilter] = useState('all');
  const [activeSessionPractice, setActiveSessionPractice] = useState(null);
  const [sessionStage, setSessionStage] = useState('before');
  const [beforeRating, setBeforeRating] = useState(5);
  const [afterRating, setAfterRating] = useState(8);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  const openPracticePlayer = (practice) => {
    if (!practice) return;
    setActiveSessionPractice(practice);
    setSessionStage('before');
    setBeforeRating(5);
    setAfterRating(8);
    setElapsedSec(0);
    setIsPaused(false);
  };

  useEffect(() => {
    if (!activeSessionPractice || sessionStage !== 'running' || isPaused) return;
    const totalSec = activeSessionPractice.duration * 60;
    const interval = setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= totalSec) {
          clearInterval(interval);
          setSessionStage('after');
          return totalSec;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [activeSessionPractice, sessionStage, isPaused]);

  const breathingPhaseInfo = useMemo(() => {
    if (!activeSessionPractice) return { phase: 'inhale', label: '', scale: 1, secLeft: 0 };
    const { inhale, hold, exhale } = activeSessionPractice.rhythm;
    const cycleLen = inhale + hold + exhale;
    const pos = elapsedSec % cycleLen;

    if (pos < inhale) {
      return { phase: 'inhale', label: t.player.inhale, scale: 1.32, secLeft: inhale - pos };
    } else if (pos < inhale + hold) {
      return { phase: 'hold', label: t.player.hold, scale: 1.32, secLeft: inhale + hold - pos };
    } else {
      return { phase: 'exhale', label: t.player.exhale, scale: 0.92, secLeft: cycleLen - pos };
    }
  }, [activeSessionPractice, elapsedSec, t]);

  // Форма заявки на тариф
  const [leadForm, setLeadForm] = useState({
    name: '',
    contact: '',
    plan: 'NeuroPulse Pro',
  });

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (!leadForm.name.trim() || !leadForm.contact.trim()) return;
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}`;
    const newLead = {
      id: 'l_' + Date.now(),
      name: leadForm.name.trim(),
      contact: leadForm.contact.trim(),
      plan: leadForm.plan,
      status: 'new',
      createdAt: lang === 'ru' ? `Только что, ${timeStr}` : `Hozirgina, ${timeStr}`,
    };
    setLeads((prev) => [newLead, ...prev]);
    setLeadForm({ name: '', contact: '', plan: 'NeuroPulse Pro' });
    showToast(t.pricing.leadSuccess);
  };

  // Админ-панель CRUD
  const [adminTab, setAdminTab] = useState('practices');
  const [logsSubtab, setLogsSubtab] = useState('leads');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const [editingPractice, setEditingPractice] = useState(null);
  const [practiceModalOpen, setPracticeModalOpen] = useState(false);
  const [practiceDraft, setPracticeDraft] = useState({
    titleRu: '',
    titleUz: '',
    descRu: '',
    descUz: '',
    category: 'overload',
    duration: 5,
    inhale: 4,
    hold: 2,
    exhale: 6,
    active: true,
  });

  const openCreatePractice = () => {
    setEditingPractice(null);
    setPracticeDraft({
      titleRu: '',
      titleUz: '',
      descRu: '',
      descUz: '',
      category: 'overload',
      duration: 5,
      inhale: 4,
      hold: 2,
      exhale: 6,
      active: true,
    });
    setPracticeModalOpen(true);
  };

  const openEditPractice = (item) => {
    setEditingPractice(item);
    setPracticeDraft({
      titleRu: item.titleRu,
      titleUz: item.titleUz,
      descRu: item.descRu,
      descUz: item.descUz,
      category: item.category,
      duration: item.duration,
      inhale: item.rhythm.inhale,
      hold: item.rhythm.hold,
      exhale: item.rhythm.exhale,
      active: item.active,
    });
    setPracticeModalOpen(true);
  };

  const savePracticeCrud = (e) => {
    e.preventDefault();
    const payload = {
      id: editingPractice ? editingPractice.id : 'p_' + Date.now(),
      titleRu: practiceDraft.titleRu.trim() || 'Новая практика',
      titleUz: practiceDraft.titleUz.trim() || 'Yangi amaliyot',
      descRu: practiceDraft.descRu.trim(),
      descUz: practiceDraft.descUz.trim(),
      category: practiceDraft.category,
      duration: Math.max(1, Number(practiceDraft.duration) || 3),
      rhythm: {
        inhale: Math.max(2, Number(practiceDraft.inhale) || 4),
        hold: Math.max(0, Number(practiceDraft.hold) || 0),
        exhale: Math.max(2, Number(practiceDraft.exhale) || 6),
      },
      active: Boolean(practiceDraft.active),
    };

    if (editingPractice) {
      setPractices((prev) => prev.map((p) => (p.id === editingPractice.id ? payload : p)));
    } else {
      setPractices((prev) => [payload, ...prev]);
    }
    setPracticeModalOpen(false);
    setEditingPractice(null);
    showToast(lang === 'ru' ? 'Практика сохранена в базе!' : 'Amaliyot bazaga saqlandi!');
  };

  const deletePracticeCrud = (id) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      setTimeout(() => setConfirmDeleteId((prev) => (prev === id ? null : prev)), 3000);
      return;
    }
    setPractices((prev) => prev.filter((p) => p.id !== id));
    setConfirmDeleteId(null);
    showToast(lang === 'ru' ? 'Практика удалена' : 'Amaliyot o‘chirildi');
  };

  const [editingArticle, setEditingArticle] = useState(null);
  const [articleModalOpen, setArticleModalOpen] = useState(false);
  const [articleDraft, setArticleDraft] = useState({
    tagRu: '',
    tagUz: '',
    titleRu: '',
    titleUz: '',
    descRu: '',
    descUz: '',
    readTime: 3,
  });

  const openCreateArticle = () => {
    setEditingArticle(null);
    setArticleDraft({
      tagRu: '',
      tagUz: '',
      titleRu: '',
      titleUz: '',
      descRu: '',
      descUz: '',
      readTime: 3,
    });
    setArticleModalOpen(true);
  };

  const openEditArticle = (item) => {
    setEditingArticle(item);
    setArticleDraft({
      tagRu: item.tagRu,
      tagUz: item.tagUz,
      titleRu: item.titleRu,
      titleUz: item.titleUz,
      descRu: item.descRu,
      descUz: item.descUz,
      readTime: item.readTime,
    });
    setArticleModalOpen(true);
  };

  const saveArticleCrud = (e) => {
    e.preventDefault();
    const payload = {
      id: editingArticle ? editingArticle.id : 'a_' + Date.now(),
      tagRu: articleDraft.tagRu.trim() || 'Нейронаука',
      tagUz: articleDraft.tagUz.trim() || 'Neyroilm',
      titleRu: articleDraft.titleRu.trim() || 'Новая статья',
      titleUz: articleDraft.titleUz.trim() || 'Yangi maqola',
      descRu: articleDraft.descRu.trim(),
      descUz: articleDraft.descUz.trim(),
      readTime: Math.max(1, Number(articleDraft.readTime) || 3),
    };
    if (editingArticle) {
      setArticles((prev) => prev.map((a) => (a.id === editingArticle.id ? payload : a)));
    } else {
      setArticles((prev) => [payload, ...prev]);
    }
    setArticleModalOpen(false);
    setEditingArticle(null);
    showToast(lang === 'ru' ? 'Статья сохранена!' : 'Maqola saqlandi!');
  };

  const deleteArticleCrud = (id) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      setTimeout(() => setConfirmDeleteId((prev) => (prev === id ? null : prev)), 3000);
      return;
    }
    setArticles((prev) => prev.filter((a) => a.id !== id));
    setConfirmDeleteId(null);
    showToast(lang === 'ru' ? 'Статья удалена' : 'Maqola o‘chirildi');
  };

  const cycleLeadStatus = (id) => {
    const order = ['new', 'contacted', 'done'];
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        const nextStatus = order[(order.indexOf(l.status) + 1) % order.length];
        return { ...l, status: nextStatus };
      })
    );
  };

  const deleteLead = (id) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  const deleteCheckinLog = (id) => {
    setCheckins((prev) => prev.filter((c) => c.id !== id));
  };

  const filteredPractices = useMemo(() => {
    return practices.filter((p) => {
      if (!p.active) return false;
      if (practiceFilter === 'all') return true;
      return p.category === practiceFilter;
    });
  }, [practices, practiceFilter]);

  const buildLocalAiReply = (query) => {
    const q = query.toLowerCase();
    if (lang === 'uz') {
      if (q.includes('bosh') || q.includes('ko‘z') || q.includes('koz') || q.includes('ekran')) {
        return 'Ekrandan bosh og‘rig‘i va ko‘z charchog‘i ko‘pincha ko‘rish po‘stlog‘i zo‘riqishi hamda suvsizlanishdan kelib chiqadi.\n\n1. Hozir 1 stakan iliq suv iching va monitor yorug‘ligini pasaytiring.\n2. «Ko‘rishni panoramali yoyish» amaliyotini 3 daqiqa bajaring (derazadan uzoqqa qarang).\n3. Agar og‘riq 24 soatdan ortiq davom etsa yoki ko‘ngil aynishi bo‘lsa, shifokorga murojaat qiling.';
      }
      if (q.includes('bo‘yin') || q.includes('boyin') || q.includes('bel') || q.includes('yelka')) {
        return 'O‘tirib ishlashdan bo‘yin va bel mushaklarining qotishi qon aylanishi sekinlashishidan dalolat beradi.\n\n1. Har 45 daqiqada 2 daqiqa o‘rningizdan turib yuring.\n2. Yelkangizni sekin orqaga 10 marta aylantiring va iyagingizni ko‘krakka yaqinlashtirmasdan bo‘yinni yon tomonga yumshoq cho‘zing.\n3. «Mikro-NSDR» amaliyoti orqali mushaklarni bo‘shashtiring.';
      }
      if (q.includes('uyqu') || q.includes('uxla') || q.includes('fikr')) {
        return 'Uyqudan oldingi tinimsiz fikrlar kortizol va adrenalin yuqoriligini bildiradi.\n\n1. Ertangi 3 ta asosiy vazifani qog‘ozga yozib qo‘ying.\n2. Ekranlardan 30 daqiqa oldin uzoqlashing.\n3. «4-7-8 kechki tinchlanish» nafas amaliyotini 4–6 sikl bajaring.';
      }
      return 'Holatingizni tushundim. Hozirgi noqulaylikni kamaytirish uchun:\n\n1. Chuqur va sekin nafas olishni (4 soniya nafas olish — 6 soniya chiqarish) 2–3 daqiqa bajaring.\n2. Bir stakan suv iching va yelkalaringizni bo‘shashtiring.\n3. Batafsilroq yozing: og‘riq qachon boshlandi va kuchliligi 1 dan 10 gacha necha ball?';
    }

    if (q.includes('голов') || q.includes('виск') || q.includes('глаз') || q.includes('экран')) {
      return 'Головная боль и давление в висках от экрана чаще всего связаны со спазмом глазодвигательных мышц и переутомлением.\n\n1. Выпейте стакан воды и снизьте яркость экрана.\n2. Сделайте 3-минутную «Панорамную расфокусировку зрения» (переведите взгляд вдаль за окно).\n3. Если боль резкая, усиливается или сопровождается тошнотой/температурой — обратитесь к врачу.';
    }
    if (q.includes('ше') || q.includes('спин') || q.includes('поясниц') || q.includes('плеч')) {
      return 'Тянущее ощущение в шее и пояснице от сидячей работы указывает на статическое перенапряжение мышц.\n\n1. Встаньте и сделайте лёгкую разминку плеч (10 медленных кругов назад).\n2. Избегайте резких движений шеей — достаточно мягкого наклона на выдохе.\n3. Запустите практику «Микро-NSDR» на 5 минут, чтобы снять мышечный зажим.';
    }
    if (q.includes('уснуть') || q.includes('сон') || q.includes('бессон') || q.includes('мысл')) {
      return 'Когда вечером в голове крутятся мысли, нервной системе трудно перейти в парасимпатический режим.\n\n1. Выгрузите 3 главные мысли/задачи на завтра на бумагу.\n2. Приглушите свет и уберите телефон.\n3. Выполните протокол «Вечернее торможение 4-7-8» (длинный выдох замедляет пульс).';
    }
    if (q.includes('тревог') || q.includes('стресс') || q.includes('груд') || q.includes('паник')) {
      return 'При тревоге и сжатии в груди эффективнее всего сначала успокоить тело через дыхание.\n\n1. Выполните 3 минуты «Физиологического вздоха» (двойной вдох носом + длинный выдох ртом).\n2. Почувствуйте опору стоп о пол и расслабьте челюсть.\n3. При сильной боли в груди, одышке или головокружении немедленно обратитесь за медицинской помощью.';
    }
    return 'Спасибо, что описали своё состояние. Чтобы безопасно снизить дискомфорт:\n\n1. Сделайте короткую паузу от экрана и выпейте немного воды.\n2. Выполните 2–3 минуты спокойного дыхания с удлинённым выдохом (4 сек вдох — 6 сек выдох).\n3. Уточните, где именно болит, как давно это началось и насколько сильный дискомфорт (от 1 до 10)?';
  };

  const handleSendAiMessage = async (customText) => {
    const textToSend = (typeof customText === 'string' ? customText : aiInput).trim();
    if (!textToSend || aiLoading) return;

    const userMsg = {
      id: 'u_' + Date.now(),
      role: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setAiMessages((prev) => [...prev, userMsg]);
    if (typeof customText !== 'string') setAiInput('');
    setAiLoading(true);

    try {
      let replyText = '';
      if (aiApiKey.trim()) {
        const systemPrompt =
          lang === 'uz'
            ? 'Siz NeuroPulse tibbiy-wellness AI yordamchisisiz. Foydalanuvchi qayeri og‘riyotganini yoki noqulayligini yozadi. Xavfsiz, aniq va qisqa amaliy tavsiyalar bering, kerak bo‘lsa shifokorga murojaat qilishni eslating. O‘zbek tilida javob bering.'
            : 'Ты AI-помощник по восстановлению и самочувствию NeuroPulse. Пользователь пишет, что у него болит или какой дискомфорт он чувствует. Давай безопасные, понятные и практичные рекомендации, при опасных симптомах советуй обратиться к врачу. Отвечай на русском языке.';

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
            aiApiKey.trim()
          )}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                { role: 'user', parts: [{ text: `${systemPrompt}\n\nСообщение пользователя: ${textToSend}` }] },
              ],
            }),
          }
        );
        const data = await response.json();
        replyText =
          data?.candidates?.[0]?.content?.parts?.[0]?.text ||
          buildLocalAiReply(textToSend);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 650));
        replyText = buildLocalAiReply(textToSend);
      }

      setAiMessages((prev) => [
        ...prev,
        {
          id: 'a_' + Date.now(),
          role: 'assistant',
          text: replyText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (error) {
      setAiMessages((prev) => [
        ...prev,
        {
          id: 'a_' + Date.now(),
          role: 'assistant',
          text: buildLocalAiReply(textToSend),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const navItems = [
    { id: 'home', label: t.nav.overview },
    { id: 'checkin', label: t.nav.checkin },
    { id: 'reaction', label: t.nav.reaction },
    { id: 'practices', label: t.nav.practices },
    { id: 'ai', label: t.nav.ai },
    { id: 'analytics', label: t.nav.analytics },
    { id: 'science', label: t.nav.science },
    { id: 'pricing', label: t.nav.pricing },
  ];

  const getPracticeTitle = (p) => (lang === 'ru' ? p.titleRu : p.titleUz);
  const getPracticeDesc = (p) => (lang === 'ru' ? p.descRu : p.descUz);
  const getArticleTag = (a) => (lang === 'ru' ? a.tagRu : a.tagUz);
  const getArticleTitle = (a) => (lang === 'ru' ? a.titleRu : a.titleUz);
  const getArticleDesc = (a) => (lang === 'ru' ? a.descRu : a.descUz);

  const recommendedHeroPractice =
    practices.find((p) => p.active && p.category === latestCheckin.recommendedCategory) ||
    practices.find((p) => p.active) ||
    practices[0];

  // Отдельный экран LOG IN / SIGN UP при входе на сайт (пока пользователь не авторизован)
  if (!currentUser) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#070b14] px-4 py-10 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* Декоративное свечение фона */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[120px]" />
          <div className="absolute top-1/3 right-0 h-96 w-96 rounded-full bg-indigo-500/15 blur-[130px]" />
          <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-[120px]" />
        </div>

        {/* Toast уведомление */}
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-emerald-400/30 bg-slate-900/95 px-5 py-3.5 text-sm font-medium text-emerald-200 shadow-2xl backdrop-blur-xl">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
            <span>{toast}</span>
          </div>
        )}

        {/* Переключатель языка в правом верхнем углу */}
        <div className="absolute right-5 top-5 z-20 flex items-center rounded-xl border border-white/10 bg-white/5 p-0.5 backdrop-blur-md">
          <button
            onClick={() => setLang('ru')}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              lang === 'ru' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            RU
          </button>
          <button
            onClick={() => setLang('uz')}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              lang === 'uz' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            O‘Z
          </button>
        </div>

        {/* Логотип бренда */}
        <div className="relative z-10 mb-7 flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950 shadow-xl shadow-cyan-500/25">
            <Brain className="h-7 w-7" />
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight text-white">{t.brandName}</span>
            <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-200">
              MVP
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">{t.brandTagline}</p>
        </div>

        {/* Карточка LOG IN / SIGN UP */}
        <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/15 bg-[#0c1322]/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
          <div>
            <h1 className="text-xl font-bold text-white">
              {authStep === 'verify'
                ? t.auth.verifyTitle
                : authMode === 'login'
                ? t.auth.loginTitle
                : t.auth.signupTitle}
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{t.auth.subtitle}</p>
          </div>

          {authStep === 'form' && (
            <div className="mt-5 flex rounded-xl border border-white/10 bg-black/30 p-1">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthError('');
                }}
                className={`flex-1 rounded-lg py-2 text-xs font-semibold transition ${
                  authMode === 'login' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.nav.login}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setAuthError('');
                }}
                className={`flex-1 rounded-lg py-2 text-xs font-semibold transition ${
                  authMode === 'signup' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.nav.signup}
              </button>
            </div>
          )}

          {authError && (
            <div className="mt-4 rounded-xl border border-rose-400/30 bg-rose-500/15 px-3.5 py-2.5 text-xs font-medium text-rose-200">
              {authError}
            </div>
          )}

          {authStep === 'form' ? (
            <form onSubmit={handleSendVerificationCode} className="mt-5 space-y-4">
              {authMode === 'signup' && (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    {t.auth.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder={t.auth.namePlaceholder}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  {t.auth.emailLabel}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder={t.auth.emailPlaceholder}
                    className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSendingCode}
                className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:brightness-110 disabled:opacity-60"
              >
                {isSendingCode ? t.auth.sendingCode : t.auth.sendCodeBtn}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyCode} className="mt-5 space-y-4">
              <div className="rounded-xl border border-cyan-400/25 bg-cyan-400/10 p-3.5 text-xs text-cyan-100">
                <p>
                  {t.auth.codeSentInfo} <strong className="text-white">{authEmail}</strong>
                </p>
                <p className="mt-2 font-mono text-xs text-emerald-300">
                  {t.auth.demoCodeBanner} <span className="font-bold text-white">{generatedCode}</span>
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  {t.auth.codeLabel}
                </label>
                <div className="relative">
                  <KeyRound className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={verificationInput}
                    onChange={(e) => setVerificationInput(e.target.value.replace(/\D/g, ''))}
                    placeholder="123456"
                    className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-10 pr-4 text-center font-mono text-lg tracking-widest text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-emerald-400 py-3 text-sm font-bold text-slate-950 hover:brightness-110"
              >
                {t.auth.verifyBtn}
              </button>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <button
                  type="button"
                  onClick={() => handleSendVerificationCode()}
                  className="hover:text-cyan-300"
                >
                  {t.auth.resendCode}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthStep('form');
                    setAuthError('');
                  }}
                  className="hover:text-white"
                >
                  {t.auth.changeEmail}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Декоративное свечение фона */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute top-1/3 right-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-[130px]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-[120px]" />
      </div>

      {/* Toast уведомление */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-emerald-400/30 bg-slate-900/95 px-5 py-3.5 text-sm font-medium text-emerald-200 shadow-2xl backdrop-blur-xl">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Навигационная шапка */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070b14]/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button
            onClick={() => navigateTo('home')}
            className="flex shrink-0 items-center gap-3 text-left transition hover:opacity-90"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950 shadow-lg shadow-cyan-500/20">
              <Brain className="h-5 w-5" />
            </div>
            <div className="shrink-0">
              <div className="flex items-center gap-2 whitespace-nowrap">
                <span className="text-base font-bold tracking-tight text-white">{t.brandName}</span>
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-200">
                  MVP
                </span>
              </div>
              <p className="hidden whitespace-nowrap text-[11px] text-slate-400 xl:block">
                {t.brandTagline}
              </p>
            </div>
          </button>

          {currentPage !== 'admin' && (
            <nav className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
                    currentPage === item.id
                      ? 'border border-cyan-400/30 bg-cyan-400/15 text-cyan-200'
                      : 'border border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          )}

          {/* Переключатель языка + Auth + Админ-панель + Мобильное меню */}
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex shrink-0 items-center rounded-xl border border-white/10 bg-white/5 p-0.5">
              <button
                onClick={() => setLang('ru')}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  lang === 'ru' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                RU
              </button>
              <button
                onClick={() => setLang('uz')}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  lang === 'uz' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                O‘Z
              </button>
            </div>

            {currentUser ? (
              <div className="hidden shrink-0 items-center gap-2 sm:flex">
                <span className="max-w-[140px] truncate whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-slate-200">
                  {currentUser.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-rose-400/30 bg-rose-400/10 px-2.5 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-400/20"
                  title={t.nav.logout}
                >
                  <LogOut className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden xl:inline">{t.nav.logout}</span>
                </button>
              </div>
            ) : (
              <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
                <button
                  onClick={() => openAuthModal('login')}
                  className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  <LogIn className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                  <span>{t.nav.login}</span>
                </button>
                <button
                  onClick={() => openAuthModal('signup')}
                  className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl bg-cyan-400 px-2.5 py-1.5 text-xs font-bold text-slate-950 hover:brightness-110"
                >
                  <UserPlus className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden xl:inline">{t.nav.signup}</span>
                </button>
              </div>
            )}

            <button
              onClick={() => navigateTo(currentPage === 'admin' ? 'home' : 'admin')}
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                currentPage === 'admin'
                  ? 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300'
                  : isAdmin
                  ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-200 hover:bg-cyan-400/20'
                  : 'border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:bg-white/10'
              }`}
              title={isAdmin ? t.nav.admin : t.auth.adminOnlyError}
            >
              {currentPage === 'admin' ? (
                <>
                  <LayoutDashboard className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline">{t.nav.clientMode}</span>
                </>
              ) : (
                <>
                  {isAdmin ? (
                    <Shield className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  )}
                  <span className="hidden sm:inline">{t.nav.admin}</span>
                </>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 lg:hidden"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Мобильная навигация */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#070b14]/95 px-4 py-3 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`rounded-xl px-3 py-2.5 text-left text-xs font-medium transition ${
                    currentPage === item.id
                      ? 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/30'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* ОСНОВНОЙ КОНТЕНТ ПО СТРАНИЦАМ */}
      <main key={currentPage} className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        {/* СТРАНИЦА 1: HOME */}
        {currentPage === 'home' && (
          <div className="space-y-12">
            <section className="grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                  <span>{t.hero.badge}</span>
                </div>

                <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
                  {t.hero.title}
                </h1>

                <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    onClick={() => navigateTo('checkin')}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
                  >
                    <HeartPulse className="h-4 w-4" />
                    <span>{t.hero.ctaCheckin}</span>
                  </button>
                  <button
                    onClick={() => navigateTo('reaction')}
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/10"
                  >
                    <Zap className="h-4 w-4 text-amber-300" />
                    <span>{t.hero.ctaTest}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-xl sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      {t.hero.liveIndexTitle}
                    </span>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                      {currentRecoveryIndex >= 75
                        ? t.hero.liveIndexStatusOptimal
                        : currentRecoveryIndex >= 55
                        ? t.hero.liveIndexStatusModerate
                        : t.hero.liveIndexStatusLow}
                    </span>
                  </div>

                  <div className="mt-5 flex items-end gap-3">
                    <span className="text-6xl font-extrabold tracking-tight text-white">
                      {currentRecoveryIndex}
                    </span>
                    <span className="pb-2 text-lg font-medium text-slate-400">/ 100</span>
                  </div>

                  <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-indigo-400 transition-all duration-700"
                      style={{ width: `${currentRecoveryIndex}%` }}
                    />
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Moon className="h-3.5 w-3.5 text-indigo-300" />
                        <span>{t.hero.sleepMetric}</span>
                      </div>
                      <p className="mt-1.5 text-lg font-bold text-white">{latestCheckin.sleepHours}h</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <BatteryCharging className="h-3.5 w-3.5 text-cyan-300" />
                        <span>{t.hero.focusWindow}</span>
                      </div>
                      <p className="mt-1.5 text-lg font-bold text-white">{t.hero.focusWindowVal}</p>
                    </div>
                  </div>

                  {recommendedHeroPractice && (
                    <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.06] p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                        {t.hero.recommendedNow}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {getPracticeTitle(recommendedHeroPractice)}
                      </p>
                      <button
                        onClick={() => openPracticePlayer(recommendedHeroPractice)}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                      >
                        <Play className="h-3.5 w-3.5" />
                        <span>{t.hero.startNow}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Быстрый переход по разделам */}
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { page: 'checkin', icon: HeartPulse, title: t.nav.checkin, desc: t.checkin.sectionBadge },
                { page: 'reaction', icon: Zap, title: t.nav.reaction, desc: t.reaction.sectionBadge },
                { page: 'practices', icon: Wind, title: t.nav.practices, desc: t.practices.sectionBadge },
                { page: 'ai', icon: Bot, title: t.nav.ai, desc: t.ai.sectionBadge },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.page}
                    onClick={() => navigateTo(card.page)}
                    className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left transition hover:border-cyan-400/40 hover:bg-white/[0.06]"
                  >
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-base font-bold text-white">{card.title}</h3>
                      <p className="mt-1 text-xs text-slate-400">{card.desc}</p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 group-hover:translate-x-0.5 transition-transform">
                      <span>{t.science.readMore}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </button>
                );
              })}
            </section>
          </div>
        )}

        {/* СТРАНИЦА 2: CHECK-IN */}
        {currentPage === 'checkin' && (
          <section className="space-y-8">
            <div className="max-w-3xl space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                {t.checkin.sectionBadge}
              </span>
              <h1 className="text-3xl font-bold text-white sm:text-4xl">{t.checkin.title}</h1>
              <p className="text-sm text-slate-300 sm:text-base">{t.checkin.subtitle}</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={handleCheckinSubmit}
                className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:col-span-7"
              >
                <div>
                  <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {t.checkin.timeOfDay}
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: 'morning', label: t.checkin.morning, icon: Sun },
                      { id: 'afternoon', label: t.checkin.afternoon, icon: Sparkles },
                      { id: 'evening', label: t.checkin.evening, icon: Moon },
                    ].map((slot) => {
                      const Icon = slot.icon;
                      const active = checkinForm.timeOfDay === slot.id;
                      return (
                        <button
                          type="button"
                          key={slot.id}
                          onClick={() => setCheckinForm((prev) => ({ ...prev, timeOfDay: slot.id }))}
                          className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-xs font-semibold transition ${
                            active
                              ? 'border-cyan-400 bg-cyan-400/15 text-cyan-200'
                              : 'border-white/10 bg-black/20 text-slate-300 hover:bg-white/5'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          <span>{slot.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-200">{t.checkin.sleepHours}</span>
                    <span className="font-bold text-cyan-300">{checkinForm.sleepHours}h</span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="11"
                    step="0.5"
                    value={checkinForm.sleepHours}
                    onChange={(e) =>
                      setCheckinForm((prev) => ({ ...prev, sleepHours: Number(e.target.value) }))
                    }
                    className="w-full accent-cyan-400"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-200">{t.checkin.sleepQuality}</span>
                    <span className="font-bold text-emerald-300">
                      {t.checkin.sleepLevels[checkinForm.sleepQuality - 1]}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={checkinForm.sleepQuality}
                    onChange={(e) =>
                      setCheckinForm((prev) => ({ ...prev, sleepQuality: Number(e.target.value) }))
                    }
                    className="w-full accent-emerald-400"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-200">{t.checkin.cognitiveLoad}</span>
                    <span className="font-bold text-amber-300">
                      {t.checkin.levels[checkinForm.cognitiveLoad - 1]}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={checkinForm.cognitiveLoad}
                    onChange={(e) =>
                      setCheckinForm((prev) => ({ ...prev, cognitiveLoad: Number(e.target.value) }))
                    }
                    className="w-full accent-amber-400"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-200">{t.checkin.stressLevel}</span>
                    <span className="font-bold text-rose-300">
                      {t.checkin.levels[checkinForm.stressLevel - 1]}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={checkinForm.stressLevel}
                    onChange={(e) =>
                      setCheckinForm((prev) => ({ ...prev, stressLevel: Number(e.target.value) }))
                    }
                    className="w-full accent-rose-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
                >
                  {t.checkin.submitBtn}
                </button>
              </form>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
                  {checkinResult ? (
                    <div className="space-y-5">
                      <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                        {t.checkin.resultTitle}
                      </span>

                      <div>
                        <p className="text-xs text-slate-400">{t.checkin.resultScore}</p>
                        <p className="text-5xl font-extrabold text-white">{checkinResult.recoveryIndex}</p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                        <p className="text-xs font-semibold text-cyan-300">{t.checkin.resultWhy}</p>
                        <p className="mt-1 text-sm text-slate-300">
                          {t.checkin.reasons[checkinResult.recommendedCategory]}
                        </p>
                      </div>

                      {checkinResult.practice && (
                        <div className="rounded-2xl border border-cyan-400/25 bg-cyan-400/10 p-4">
                          <p className="text-xs uppercase tracking-wider text-cyan-200">
                            {t.hero.recommendedNow}
                          </p>
                          <h3 className="mt-1 text-base font-bold text-white">
                            {getPracticeTitle(checkinResult.practice)}
                          </h3>
                          <button
                            onClick={() => openPracticePlayer(checkinResult.practice)}
                            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 py-3 text-xs font-bold text-slate-950 hover:brightness-110"
                          >
                            <Play className="h-4 w-4" />
                            <span>{t.checkin.launchRecommended}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center text-slate-400">
                      <Activity className="mb-3 h-10 w-10 text-cyan-300/70" />
                      <p className="text-sm">{t.checkin.subtitle}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* СТРАНИЦА 3: REACTION TEST */}
        {currentPage === 'reaction' && (
          <section className="space-y-8">
            <div className="max-w-3xl space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                {t.reaction.sectionBadge}
              </span>
              <h1 className="text-3xl font-bold text-white sm:text-4xl">{t.reaction.title}</h1>
              <p className="text-sm text-slate-300 sm:text-base">{t.reaction.subtitle}</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>
                    {t.reaction.roundLabel} {Math.min(5, reactionRounds.length + (reactionState === 'done' ? 0 : 1))}{' '}
                    {t.reaction.ofLabel} 5
                  </span>
                  <span>{t.reaction.ms}</span>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/10 bg-black/30 py-3 text-center text-xs font-bold text-cyan-300"
                    >
                      {reactionRounds[idx] ? `${reactionRounds[idx]}` : '—'}
                    </div>
                  ))}
                </div>

                {reactionState === 'done' && (
                  <div className="space-y-3 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                      {t.reaction.resultTitle}
                    </p>
                    <p className="text-3xl font-extrabold text-white">
                      {avgReactionMs} <span className="text-base font-medium text-slate-300">{t.reaction.ms}</span>
                    </p>
                    <p className="text-xs text-slate-200">
                      {t.reaction.fatigueStatus}:{' '}
                      <strong className="text-emerald-200">
                        {avgReactionMs <= 280
                          ? t.reaction.statusFresh
                          : avgReactionMs <= 380
                          ? t.reaction.statusNormal
                          : t.reaction.statusTired}
                      </strong>
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <button
                        onClick={handleReactionStart}
                        className="rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white"
                      >
                        {t.reaction.retryBtn}
                      </button>
                      <button
                        onClick={() => navigateTo('practices')}
                        className="rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950"
                      >
                        {t.reaction.doRecoveryBtn}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={handleReactionPadClick}
                  className={`flex min-h-[280px] w-full flex-col items-center justify-center rounded-3xl border p-8 text-center transition ${
                    reactionState === 'go'
                      ? 'border-emerald-300 bg-emerald-500 text-slate-950 shadow-2xl shadow-emerald-500/30'
                      : reactionState === 'waiting'
                      ? 'border-amber-400/40 bg-amber-500/15 text-amber-100'
                      : reactionState === 'tooEarly'
                      ? 'border-rose-400/50 bg-rose-500/20 text-rose-100'
                      : 'border-white/15 bg-white/[0.04] text-white hover:border-cyan-400/40'
                  }`}
                >
                  {reactionState === 'idle' && (
                    <div className="space-y-4">
                      <Zap className="mx-auto h-12 w-12 text-amber-300" />
                      <h2 className="text-2xl font-bold">{t.reaction.idleTitle}</h2>
                      <p className="mx-auto max-w-md text-sm text-slate-300">{t.reaction.idleDesc}</p>
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          handleReactionStart();
                        }}
                        className="inline-flex rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950"
                      >
                        {t.reaction.startBtn}
                      </span>
                    </div>
                  )}
                  {reactionState === 'waiting' && (
                    <div className="space-y-2">
                      <h2 className="text-2xl font-bold">{t.reaction.waitTitle}</h2>
                      <p className="text-sm opacity-80">{t.reaction.waitDesc}</p>
                    </div>
                  )}
                  {reactionState === 'go' && (
                    <h2 className="text-4xl font-extrabold tracking-tight">{t.reaction.clickTitle}</h2>
                  )}
                  {reactionState === 'tooEarly' && (
                    <div className="space-y-2">
                      <h2 className="text-2xl font-bold">{t.reaction.tooEarlyTitle}</h2>
                      <p className="text-sm opacity-90">{t.reaction.tooEarlyDesc}</p>
                    </div>
                  )}
                  {reactionState === 'done' && (
                    <div className="space-y-4">
                      <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                      <h2 className="text-2xl font-bold">
                        {avgReactionMs} {t.reaction.ms}
                      </h2>
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          handleReactionStart();
                        }}
                        className="inline-flex rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950"
                      >
                        {t.reaction.retryBtn}
                      </span>
                    </div>
                  )}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* СТРАНИЦА 4: PRACTICES */}
        {currentPage === 'practices' && (
          <section className="space-y-8">
            <div className="max-w-3xl space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                {t.practices.sectionBadge}
              </span>
              <h1 className="text-3xl font-bold text-white sm:text-4xl">{t.practices.title}</h1>
              <p className="text-sm text-slate-300 sm:text-base">{t.practices.subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setPracticeFilter('all')}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  practiceFilter === 'all'
                    ? 'bg-cyan-400 text-slate-950'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {t.practices.filterAll}
              </button>
              {['overload', 'sleep_debt', 'stress', 'evening'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setPracticeFilter(cat)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    practiceFilter === cat
                      ? 'bg-cyan-400 text-slate-950'
                      : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {t.practices.categories[cat]}
                </button>
              ))}
            </div>

            {filteredPractices.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-10 text-center text-sm text-slate-400">
                {t.practices.emptyFilter}
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredPractices.map((practice) => (
                  <div
                    key={practice.id}
                    className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-cyan-400/40"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-semibold text-cyan-200">
                          {t.practices.categories[practice.category]}
                        </span>
                        <span className="text-slate-400">
                          {practice.duration} {t.practices.min}
                        </span>
                      </div>
                      <h2 className="text-lg font-bold text-white">{getPracticeTitle(practice)}</h2>
                      <p className="text-sm leading-relaxed text-slate-300">{getPracticeDesc(practice)}</p>
                    </div>
                    <button
                      onClick={() => openPracticePlayer(practice)}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-400/15 py-3 text-xs font-bold text-cyan-200 border border-cyan-400/30 hover:bg-cyan-400 hover:text-slate-950 transition"
                    >
                      <Play className="h-4 w-4" />
                      <span>{t.practices.startPractice}</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* СТРАНИЦА 4.5: AI-АССИСТЕНТ */}
        {currentPage === 'ai' && (
          <section className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-3xl space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  <Bot className="h-3.5 w-3.5" />
                  {t.ai.sectionBadge}
                </span>
                <h1 className="text-3xl font-bold text-white sm:text-4xl">{t.ai.title}</h1>
                <p className="text-sm text-slate-300 sm:text-base">{t.ai.subtitle}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setAiSettingsOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
                >
                  <Settings className="h-3.5 w-3.5 text-cyan-300" />
                  <span>{t.ai.apiKeyBtn}</span>
                </button>
                <button
                  onClick={() =>
                    setAiMessages([
                      {
                        id: 'welcome_' + Date.now(),
                        role: 'assistant',
                        text: t.ai.welcomeMsg,
                        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                      },
                    ])
                  }
                  className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10"
                >
                  {t.ai.clearChat}
                </button>
              </div>
            </div>

            {aiSettingsOpen && (
              <div className="rounded-2xl border border-cyan-400/25 bg-cyan-400/[0.06] p-4 sm:p-5">
                <h3 className="text-sm font-bold text-white">{t.ai.apiKeyTitle}</h3>
                <p className="mt-1 text-xs text-slate-300">{t.ai.apiKeyHint}</p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <input
                    type="password"
                    value={aiApiKey}
                    onChange={(e) => setAiApiKey(e.target.value)}
                    placeholder={t.ai.apiKeyPlaceholder}
                    className="flex-1 rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                  <button
                    onClick={() => {
                      setAiSettingsOpen(false);
                      showToast(lang === 'ru' ? 'Настройки AI сохранены' : 'AI sozlamalari saqlandi');
                    }}
                    className="rounded-xl bg-cyan-400 px-5 py-2.5 text-xs font-bold text-slate-950"
                  >
                    {t.ai.saveKey}
                  </button>
                </div>
              </div>
            )}

            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-400/25 bg-amber-400/10 px-4 py-3 text-xs text-amber-100">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>{t.ai.disclaimer}</span>
            </div>

            <div className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl">
              {/* Лента сообщений */}
              <div className="max-h-[440px] min-h-[320px] space-y-4 overflow-y-auto p-5 sm:p-6">
                {aiMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 ${
                      msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        msg.role === 'user'
                          ? 'bg-cyan-400 text-slate-950'
                          : 'border border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
                      }`}
                    >
                      {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                        msg.role === 'user'
                          ? 'bg-cyan-400/20 text-white border border-cyan-400/30'
                          : 'bg-black/35 text-slate-200 border border-white/10'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <span className="mt-1.5 block text-[10px] text-slate-400">{msg.time}</span>
                    </div>
                  </div>
                ))}

                {aiLoading && (
                  <div className="flex items-center gap-3 text-xs text-cyan-300">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
                      <Bot className="h-4 w-4 animate-pulse" />
                    </div>
                    <span>{t.ai.thinking}</span>
                  </div>
                )}
              </div>

              {/* Быстрые подсказки */}
              <div className="border-t border-white/10 bg-black/20 px-5 py-3">
                <p className="mb-2 text-[11px] font-medium text-slate-400">{t.ai.quickPromptsTitle}</p>
                <div className="flex flex-wrap gap-2">
                  {t.ai.quickPrompts.map((prompt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSendAiMessage(prompt)}
                      className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Поле ввода */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendAiMessage();
                }}
                className="flex items-center gap-2 border-t border-white/10 bg-[#070b14]/80 p-4"
              >
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder={t.ai.placeholder}
                  className="flex-1 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={aiLoading || !aiInput.trim()}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span className="hidden sm:inline">{t.ai.sendBtn}</span>
                </button>
              </form>
            </div>
          </section>
        )}

        {/* СТРАНИЦА 5: ANALYTICS */}
        {currentPage === 'analytics' && (
          <section className="space-y-8">
            <div className="max-w-3xl space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                {t.analytics.sectionBadge}
              </span>
              <h1 className="text-3xl font-bold text-white sm:text-4xl">{t.analytics.title}</h1>
              <p className="text-sm text-slate-300 sm:text-base">{t.analytics.subtitle}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                { title: t.analytics.insight1Title, desc: t.analytics.insight1Desc },
                { title: t.analytics.insight2Title, desc: t.analytics.insight2Desc },
                { title: t.analytics.insight3Title, desc: t.analytics.insight3Desc },
              ].map((ins, i) => (
                <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="flex items-center gap-2 text-emerald-300">
                    <Award className="h-4 w-4" />
                    <h3 className="text-base font-bold text-white">{ins.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{ins.desc}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-lg font-bold text-white">{t.analytics.chartTitle}</h2>
                <div className="flex items-center gap-4 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                    {t.analytics.legendRecovery}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
                    {t.analytics.legendLoad}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-7 items-end gap-3 pt-4" style={{ height: '240px' }}>
                {WEEKLY_DATA.map((d) => (
                  <div key={d.dayIdx} className="flex h-full flex-col items-center justify-end gap-2">
                    <div className="flex h-44 w-full items-end justify-center gap-1.5">
                      <div
                        className="w-3 rounded-t-lg bg-cyan-400/90 transition-all"
                        style={{ height: `${d.recovery}%` }}
                        title={`${t.analytics.legendRecovery}: ${d.recovery}%`}
                      />
                      <div
                        className="w-3 rounded-t-lg bg-indigo-400/70 transition-all"
                        style={{ height: `${d.load}%` }}
                        title={`${t.analytics.legendLoad}: ${d.load}%`}
                      />
                    </div>
                    <span className="text-xs font-semibold text-slate-300">{t.analytics.days[d.dayIdx]}</span>
                    {d.practiced && (
                      <span className="hidden rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] text-emerald-300 sm:inline">
                        ✓
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* СТРАНИЦА 6: SCIENCE */}
        {currentPage === 'science' && (
          <section className="space-y-8">
            <div className="max-w-3xl space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                {t.science.sectionBadge}
              </span>
              <h1 className="text-3xl font-bold text-white sm:text-4xl">{t.science.title}</h1>
              <p className="text-sm text-slate-300 sm:text-base">{t.science.subtitle}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {articles.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3 py-1 font-semibold text-indigo-200">
                        {getArticleTag(article)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <BookOpen className="h-3.5 w-3.5" />
                        {article.readTime} {t.practices.min}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-white">{getArticleTitle(article)}</h2>
                    <p className="text-sm leading-relaxed text-slate-300">{getArticleDesc(article)}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* СТРАНИЦА 7: PRICING */}
        {currentPage === 'pricing' && (
          <section className="space-y-10">
            <div className="mx-auto max-w-2xl text-center space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                {t.pricing.sectionBadge}
              </span>
              <h1 className="text-3xl font-bold text-white sm:text-4xl">{t.pricing.title}</h1>
              <p className="text-sm text-slate-300 sm:text-base">{t.pricing.subtitle}</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {t.pricing.plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-3xl border p-7 ${
                    plan.popular
                      ? 'border-cyan-400/50 bg-gradient-to-b from-cyan-400/10 to-white/[0.03] shadow-xl shadow-cyan-500/10'
                      : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                      {plan.popular && (
                        <span className="rounded-full bg-cyan-400 px-2.5 py-0.5 text-[10px] font-bold uppercase text-slate-950">
                          TOP
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                      <span className="text-sm text-slate-400">{t.pricing.perMonth}</span>
                    </div>
                    <p className="mt-3 text-sm text-slate-300">{plan.desc}</p>

                    <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                      {plan.features.map((f, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => setLeadForm((prev) => ({ ...prev, plan: plan.name }))}
                    className={`mt-7 w-full rounded-2xl py-3 text-sm font-semibold transition ${
                      plan.popular
                        ? 'bg-cyan-400 text-slate-950 hover:brightness-110'
                        : 'border border-white/15 bg-white/5 text-white hover:bg-white/10'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleLeadSubmit}
              className="mx-auto max-w-2xl space-y-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
            >
              <div>
                <h2 className="text-xl font-bold text-white">{t.pricing.leadFormTitle}</h2>
                <p className="text-xs text-slate-400">{t.pricing.leadFormSubtitle}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  required
                  value={leadForm.name}
                  onChange={(e) => setLeadForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder={t.pricing.namePlaceholder}
                  className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={leadForm.contact}
                  onChange={(e) => setLeadForm((prev) => ({ ...prev, contact: e.target.value }))}
                  placeholder={t.pricing.contactPlaceholder}
                  className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <select
                  value={leadForm.plan}
                  onChange={(e) => setLeadForm((prev) => ({ ...prev, plan: e.target.value }))}
                  className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
                >
                  {t.pricing.plans.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                disabled={isSendingCode}
                className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:brightness-110 disabled:opacity-60"
              >
                {isSendingCode ? t.auth.sendingCode : t.auth.sendCodeBtn}
              </button>
            </form>
          </section>
        )}

        {/* СТРАНИЦА 8: ADMIN CRUD */}
        {currentPage === 'admin' && isAdmin && (
          <section className="space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <Shield className="h-3.5 w-3.5" />
                  {t.admin.badge}
                </span>
                <h1 className="text-3xl font-bold text-white">{t.admin.title}</h1>
                <p className="max-w-3xl text-sm text-slate-300">{t.admin.subtitle}</p>
              </div>

              <button
                onClick={() => navigateTo('home')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>{t.admin.backToSite}</span>
              </button>
            </div>

            {/* KPI */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: t.admin.kpiPractices, value: practices.filter((p) => p.active).length },
                { label: t.admin.kpiCheckins, value: checkins.length },
                { label: t.admin.kpiAvgIndex, value: `${avgIndex}%` },
                { label: t.admin.kpiLeads, value: leads.length },
              ].map((kpi, i) => (
                <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs text-slate-400">{kpi.label}</p>
                  <p className="mt-1.5 text-3xl font-extrabold text-white">{kpi.value}</p>
                </div>
              ))}
            </div>

            {/* Вкладки CRUD */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'practices', label: t.admin.tabs.practices },
                  { id: 'articles', label: t.admin.tabs.articles },
                  { id: 'logs', label: t.admin.tabs.logs },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setAdminTab(tab.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                      adminTab === tab.id
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {adminTab === 'practices' && (
                <button
                  onClick={openCreatePractice}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950"
                >
                  <Plus className="h-4 w-4" />
                  <span>{t.admin.addPracticeBtn}</span>
                </button>
              )}
              {adminTab === 'articles' && (
                <button
                  onClick={openCreateArticle}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950"
                >
                  <Plus className="h-4 w-4" />
                  <span>{t.admin.addArticleBtn}</span>
                </button>
              )}
            </div>

            {adminTab === 'practices' && (
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03]">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/10 text-xs uppercase text-slate-400">
                    <tr>
                      <th className="px-5 py-3.5">{t.admin.table.title}</th>
                      <th className="px-5 py-3.5">{t.admin.table.category}</th>
                      <th className="px-5 py-3.5">{t.admin.table.duration}</th>
                      <th className="px-5 py-3.5">{t.admin.table.status}</th>
                      <th className="px-5 py-3.5 text-right">{t.admin.table.actions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {practices.map((p) => (
                      <tr key={p.id} className="hover:bg-white/[0.02]">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-white">{p.titleRu}</p>
                          <p className="text-xs text-slate-400">{p.titleUz}</p>
                        </td>
                        <td className="px-5 py-4 text-xs text-cyan-300">
                          {t.practices.categories[p.category] || p.category}
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-300">
                          {p.duration} {t.practices.min} ({p.rhythm.inhale}-{p.rhythm.hold}-{p.rhythm.exhale}s)
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                              p.active
                                ? 'bg-emerald-400/15 text-emerald-300'
                                : 'bg-slate-700/50 text-slate-400'
                            }`}
                          >
                            {p.active ? t.admin.table.active : t.admin.table.hidden}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => openEditPractice(p)}
                              className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200 hover:border-cyan-400/40"
                              title="Edit"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => deletePracticeCrud(p.id)}
                              className={`rounded-lg border px-2.5 py-2 text-xs font-semibold ${
                                confirmDeleteId === p.id
                                  ? 'border-rose-400 bg-rose-500/20 text-rose-200'
                                  : 'border-white/10 bg-white/5 text-rose-300 hover:border-rose-400/40'
                              }`}
                            >
                              {confirmDeleteId === p.id ? t.admin.confirmDeleteHint : <Trash2 className="h-3.5 w-3.5" />}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {adminTab === 'articles' && (
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03]">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/10 text-xs uppercase text-slate-400">
                    <tr>
                      <th className="px-5 py-3.5">{t.admin.table.title}</th>
                      <th className="px-5 py-3.5">{t.admin.table.type}</th>
                      <th className="px-5 py-3.5 text-right">{t.admin.table.actions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {articles.map((a) => (
                      <tr key={a.id} className="hover:bg-white/[0.02]">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-white">{a.titleRu}</p>
                          <p className="text-xs text-slate-400">{a.titleUz}</p>
                        </td>
                        <td className="px-5 py-4 text-xs text-indigo-300">
                          {a.tagRu} • {a.readTime} {t.practices.min}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => openEditArticle(a)}
                              className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200 hover:border-cyan-400/40"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => deleteArticleCrud(a.id)}
                              className={`rounded-lg border px-2.5 py-2 text-xs font-semibold ${
                                confirmDeleteId === a.id
                                  ? 'border-rose-400 bg-rose-500/20 text-rose-200'
                                  : 'border-white/10 bg-white/5 text-rose-300 hover:border-rose-400/40'
                              }`}
                            >
                              {confirmDeleteId === a.id ? t.admin.confirmDeleteHint : <Trash2 className="h-3.5 w-3.5" />}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {adminTab === 'logs' && (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => setLogsSubtab('leads')}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
                      logsSubtab === 'leads' ? 'bg-white/15 text-white' : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    {t.admin.subtabsLogs.leads} ({leads.length})
                  </button>
                  <button
                    onClick={() => setLogsSubtab('checkins')}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
                      logsSubtab === 'checkins' ? 'bg-white/15 text-white' : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    {t.admin.subtabsLogs.checkins} ({checkins.length})
                  </button>
                </div>

                {logsSubtab === 'leads' ? (
                  <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03]">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-white/10 text-xs uppercase text-slate-400">
                        <tr>
                          <th className="px-5 py-3.5">{t.pricing.namePlaceholder}</th>
                          <th className="px-5 py-3.5">{t.pricing.contactPlaceholder}</th>
                          <th className="px-5 py-3.5">{t.pricing.planSelectLabel}</th>
                          <th className="px-5 py-3.5">{t.admin.table.leadStatus}</th>
                          <th className="px-5 py-3.5 text-right">{t.admin.table.actions}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {leads.map((l) => (
                          <tr key={l.id}>
                            <td className="px-5 py-4 font-medium text-white">{l.name}</td>
                            <td className="px-5 py-4 text-xs text-slate-300">{l.contact}</td>
                            <td className="px-5 py-4 text-xs text-cyan-300">{l.plan}</td>
                            <td className="px-5 py-4">
                              <button
                                onClick={() => cycleLeadStatus(l.id)}
                                className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300"
                              >
                                {t.admin.leadStatuses[l.status]}
                              </button>
                            </td>
                            <td className="px-5 py-4 text-right">
                              <button
                                onClick={() => deleteLead(l.id)}
                                className="rounded-lg border border-white/10 bg-white/5 p-2 text-rose-300"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03]">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-white/10 text-xs uppercase text-slate-400">
                        <tr>
                          <th className="px-5 py-3.5">{t.admin.table.date}</th>
                          <th className="px-5 py-3.5">{t.hero.sleepMetric}</th>
                          <th className="px-5 py-3.5">{t.hero.liveIndexTitle}</th>
                          <th className="px-5 py-3.5 text-right">{t.admin.table.actions}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {checkins.map((c) => (
                          <tr key={c.id}>
                            <td className="px-5 py-4 text-xs text-slate-300">{c.timestamp}</td>
                            <td className="px-5 py-4 text-xs text-slate-300">{c.sleepHours}h</td>
                            <td className="px-5 py-4 font-bold text-cyan-300">{c.recoveryIndex}/100</td>
                            <td className="px-5 py-4 text-right">
                              <button
                                onClick={() => deleteCheckinLog(c.id)}
                                className="rounded-lg border border-white/10 bg-white/5 p-2 text-rose-300"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </section>
        )}
      </main>

      {/* ПЛЕЕР ДЫХАТЕЛЬНОЙ ПРАКТИКИ */}
      {activeSessionPractice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#0c1322] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  {t.practices.categories[activeSessionPractice.category]}
                </span>
                <h3 className="mt-1 text-xl font-bold text-white">
                  {getPracticeTitle(activeSessionPractice)}
                </h3>
              </div>
              <button
                onClick={() => setActiveSessionPractice(null)}
                className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {sessionStage === 'before' && (
              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-white">{t.player.beforeTitle}</span>
                    <span className="font-bold text-cyan-300">{beforeRating}/10</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{t.player.beforeDesc}</p>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={beforeRating}
                    onChange={(e) => setBeforeRating(Number(e.target.value))}
                    className="mt-4 w-full accent-cyan-400"
                  />
                </div>
                <button
                  onClick={() => setSessionStage('running')}
                  className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 py-3.5 text-sm font-bold text-slate-950"
                >
                  {t.player.beginSession}
                </button>
              </div>
            )}

            {sessionStage === 'running' && (
              <div className="mt-6 flex flex-col items-center space-y-6 text-center">
                <div className="relative flex h-48 w-48 items-center justify-center">
                  <div
                    className="absolute inset-0 rounded-full border-2 border-cyan-400/50 bg-cyan-400/10 transition-transform duration-1000"
                    style={{ transform: `scale(${breathingPhaseInfo.scale})` }}
                  />
                  <div className="relative z-10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">
                      {breathingPhaseInfo.label}
                    </p>
                    <p className="mt-1 text-4xl font-extrabold text-white">{breathingPhaseInfo.secLeft}s</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setIsPaused((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                    <span>{isPaused ? t.player.resume : t.player.pause}</span>
                  </button>
                  <button
                    onClick={() => setSessionStage('after')}
                    className="rounded-xl bg-emerald-400 px-5 py-2.5 text-xs font-bold text-slate-950"
                  >
                    {t.player.finishEarly}
                  </button>
                </div>
              </div>
            )}

            {sessionStage === 'after' && (
              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-white">{t.player.afterTitle}</span>
                    <span className="font-bold text-emerald-300">{afterRating}/10</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{t.player.afterDesc}</p>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={afterRating}
                    onChange={(e) => setAfterRating(Number(e.target.value))}
                    className="mt-4 w-full accent-emerald-400"
                  />
                </div>
                <button
                  onClick={() => setSessionStage('summary')}
                  className="w-full rounded-2xl bg-emerald-400 py-3.5 text-sm font-bold text-slate-950"
                >
                  {t.player.saveResult}
                </button>
              </div>
            )}

            {sessionStage === 'summary' && (
              <div className="mt-6 space-y-5 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h4 className="text-xl font-bold text-white">{t.player.summaryTitle}</h4>
                <p className="text-sm text-slate-300">
                  {t.player.improvementText}{' '}
                  <span className="font-bold text-emerald-300">
                    {afterRating - beforeRating >= 0 ? `+${afterRating - beforeRating}` : afterRating - beforeRating}
                  </span>
                </p>
                <button
                  onClick={() => setActiveSessionPractice(null)}
                  className="w-full rounded-2xl bg-white/10 py-3 text-sm font-semibold text-white hover:bg-white/15"
                >
                  {t.player.closeModal}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* МОДАЛКА CRUD ПРАКТИК */}
      {practiceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <form
            onSubmit={savePracticeCrud}
            className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-3xl border border-white/15 bg-[#0c1322] p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                {editingPractice ? t.admin.editPracticeTitle : t.admin.createPracticeTitle}
              </h3>
              <button type="button" onClick={() => setPracticeModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                placeholder={t.admin.form.titleRu}
                value={practiceDraft.titleRu}
                onChange={(e) => setPracticeDraft((p) => ({ ...p, titleRu: e.target.value }))}
                className="rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white"
              />
              <input
                required
                placeholder={t.admin.form.titleUz}
                value={practiceDraft.titleUz}
                onChange={(e) => setPracticeDraft((p) => ({ ...p, titleUz: e.target.value }))}
                className="rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white"
              />
            </div>

            <textarea
              required
              rows={2}
              placeholder={t.admin.form.descRu}
              value={practiceDraft.descRu}
              onChange={(e) => setPracticeDraft((p) => ({ ...p, descRu: e.target.value }))}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white"
            />
            <textarea
              required
              rows={2}
              placeholder={t.admin.form.descUz}
              value={practiceDraft.descUz}
              onChange={(e) => setPracticeDraft((p) => ({ ...p, descUz: e.target.value }))}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-slate-400">{t.admin.form.category}</label>
                <select
                  value={practiceDraft.category}
                  onChange={(e) => setPracticeDraft((p) => ({ ...p, category: e.target.value }))}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-sm text-white"
                >
                  <option value="overload">{t.practices.categories.overload}</option>
                  <option value="sleep_debt">{t.practices.categories.sleep_debt}</option>
                  <option value="stress">{t.practices.categories.stress}</option>
                  <option value="evening">{t.practices.categories.evening}</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">{t.admin.form.duration}</label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={practiceDraft.duration}
                  onChange={(e) => setPracticeDraft((p) => ({ ...p, duration: e.target.value }))}
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="mb-1 block text-xs text-slate-400">{t.admin.form.inhale}</label>
                <input
                  type="number"
                  min="2"
                  max="12"
                  value={practiceDraft.inhale}
                  onChange={(e) => setPracticeDraft((p) => ({ ...p, inhale: e.target.value }))}
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">{t.admin.form.hold}</label>
                <input
                  type="number"
                  min="0"
                  max="12"
                  value={practiceDraft.hold}
                  onChange={(e) => setPracticeDraft((p) => ({ ...p, hold: e.target.value }))}
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">{t.admin.form.exhale}</label>
                <input
                  type="number"
                  min="2"
                  max="15"
                  value={practiceDraft.exhale}
                  onChange={(e) => setPracticeDraft((p) => ({ ...p, exhale: e.target.value }))}
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={practiceDraft.active}
                onChange={(e) => setPracticeDraft((p) => ({ ...p, active: e.target.checked }))}
                className="accent-cyan-400"
              />
              <span>{t.admin.form.active}</span>
            </label>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPracticeModalOpen(false)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300"
              >
                {t.admin.form.cancel}
              </button>
              <button
                type="submit"
                className="rounded-xl bg-cyan-400 px-5 py-2 text-xs font-bold text-slate-950"
              >
                {t.admin.form.save}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* МОДАЛКА CRUD СТАТЕЙ */}
      {articleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <form
            onSubmit={saveArticleCrud}
            className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-3xl border border-white/15 bg-[#0c1322] p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                {editingArticle ? t.admin.editArticleTitle : t.admin.createArticleTitle}
              </h3>
              <button type="button" onClick={() => setArticleModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                placeholder={t.admin.form.tagRu}
                value={articleDraft.tagRu}
                onChange={(e) => setArticleDraft((a) => ({ ...a, tagRu: e.target.value }))}
                className="rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white"
              />
              <input
                required
                placeholder={t.admin.form.tagUz}
                value={articleDraft.tagUz}
                onChange={(e) => setArticleDraft((a) => ({ ...a, tagUz: e.target.value }))}
                className="rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                placeholder={t.admin.form.titleRu}
                value={articleDraft.titleRu}
                onChange={(e) => setArticleDraft((a) => ({ ...a, titleRu: e.target.value }))}
                className="rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white"
              />
              <input
                required
                placeholder={t.admin.form.titleUz}
                value={articleDraft.titleUz}
                onChange={(e) => setArticleDraft((a) => ({ ...a, titleUz: e.target.value }))}
                className="rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white"
              />
            </div>

            <textarea
              required
              rows={2}
              placeholder={t.admin.form.descRu}
              value={articleDraft.descRu}
              onChange={(e) => setArticleDraft((a) => ({ ...a, descRu: e.target.value }))}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white"
            />
            <textarea
              required
              rows={2}
              placeholder={t.admin.form.descUz}
              value={articleDraft.descUz}
              onChange={(e) => setArticleDraft((a) => ({ ...a, descUz: e.target.value }))}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white"
            />

            <div>
              <label className="mb-1 block text-xs text-slate-400">{t.admin.form.readTime}</label>
              <input
                type="number"
                min="1"
                max="30"
                value={articleDraft.readTime}
                onChange={(e) => setArticleDraft((a) => ({ ...a, readTime: e.target.value }))}
                className="w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setArticleModalOpen(false)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300"
              >
                {t.admin.form.cancel}
              </button>
              <button
                type="submit"
                className="rounded-xl bg-cyan-400 px-5 py-2 text-xs font-bold text-slate-950"
              >
                {t.admin.form.save}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* МОДАЛКА АВТОРИЗАЦИИ (LOG IN / SIGN UP + EMAIL ВЕРИФИКАЦИЯ) */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[#0c1322] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white">
                  {authStep === 'verify'
                    ? t.auth.verifyTitle
                    : authMode === 'login'
                    ? t.auth.loginTitle
                    : t.auth.signupTitle}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{t.auth.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {authStep === 'form' && (
              <div className="mt-5 flex rounded-xl border border-white/10 bg-black/30 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError('');
                  }}
                  className={`flex-1 rounded-lg py-2 text-xs font-semibold transition ${
                    authMode === 'login' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t.nav.login}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signup');
                    setAuthError('');
                  }}
                  className={`flex-1 rounded-lg py-2 text-xs font-semibold transition ${
                    authMode === 'signup' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t.nav.signup}
                </button>
              </div>
            )}

            {authError && (
              <div className="mt-4 rounded-xl border border-rose-400/30 bg-rose-500/15 px-3.5 py-2.5 text-xs font-medium text-rose-200">
                {authError}
              </div>
            )}

            {authStep === 'form' ? (
              <form onSubmit={handleSendVerificationCode} className="mt-5 space-y-4">
                {authMode === 'signup' && (
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      {t.auth.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      placeholder={t.auth.namePlaceholder}
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    {t.auth.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder={t.auth.emailPlaceholder}
                      className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:brightness-110"
                >
                  {t.auth.sendCodeBtn}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyCode} className="mt-5 space-y-4">
                <div className="rounded-xl border border-cyan-400/25 bg-cyan-400/10 p-3.5 text-xs text-cyan-100">
                  <p>
                    {t.auth.codeSentInfo} <strong className="text-white">{authEmail}</strong>
                  </p>
                  <p className="mt-2 font-mono text-xs text-emerald-300">
                    {t.auth.demoCodeBanner} <span className="font-bold text-white">{generatedCode}</span>
                  </p>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    {t.auth.codeLabel}
                  </label>
                  <div className="relative">
                    <KeyRound className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={verificationInput}
                      onChange={(e) => setVerificationInput(e.target.value.replace(/\D/g, ''))}
                      placeholder="123456"
                      className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-10 pr-4 text-center font-mono text-lg tracking-widest text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-emerald-400 py-3 text-sm font-bold text-slate-950 hover:brightness-110"
                >
                  {t.auth.verifyBtn}
                </button>

                <div className="flex items-center justify-between text-xs text-slate-400">
                  <button
                    type="button"
                    onClick={() => handleSendVerificationCode()}
                    className="hover:text-cyan-300"
                  >
                    {t.auth.resendCode}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthStep('form');
                      setAuthError('');
                    }}
                    className="hover:text-white"
                  >
                    {t.auth.changeEmail}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ФУТЕР */}
      <footer className="relative z-10 border-t border-white/10 bg-[#050810]/90 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center text-xs text-slate-400 sm:flex-row sm:px-6 sm:text-left">
          <p>{t.footer.rights}</p>
          <p>{t.footer.note}</p>
        </div>
      </footer>
    </div>
  );
}