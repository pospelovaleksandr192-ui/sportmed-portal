const { createApp, ref, computed } = Vue;

createApp({
  setup() {
    const activeTab = ref('home');
    const searchQuery = ref('');
    const selectedTopic = ref(null);
    const newReplyText = ref('');

    const tabs = [
      { id: 'home', title: 'Главная', desc: 'Обзор портала и сводка' },
      { id: 'archive', title: 'Архив задач', desc: 'Реабилитация и УМО' },
      { id: 'system', title: 'Состояние системы', desc: 'Телеметрия спортсменов' },
      { id: 'forum', title: 'Форум врачей', desc: 'Консилиумы и ответы' }
    ];

    const tasks = ref([
      { id: 101, category: 'Травматология', athlete: 'Смирнов И.А.', title: 'Реабилитация после пластики ПКС (6 неделя)', status: 'Выполнено', statusClass: 'ok' },
      { id: 102, category: 'Кардиоскрининг', athlete: 'Ковалева М.Д.', title: 'Суточное мониторирование ЭКГ перед сборами', status: 'На проверке', statusClass: 'warn' },
      { id: 103, category: 'Физиотерапия', athlete: 'Орлов Д.С.', title: 'Восстановление при тендините ахиллова сухожилия', status: 'Выполнено', statusClass: 'ok' },
      { id: 104, category: 'Биохимия', athlete: 'Волкова Е.Н.', title: 'Контроль ферритина и лактатной кривой', status: 'В работе', statusClass: 'warn' }
    ]);

    const athletes = ref([
      { name: 'Смирнов Игорь (Лёгкая атлетика)', hr: 52, hrv: 84, lactate: '1.4', ok: true },
      { name: 'Ковалева Мария (Плавание)', hr: 56, hrv: 79, lactate: '1.6', ok: true },
      { name: 'Орлов Дмитрий (Футбол)', hr: 68, hrv: 42, lactate: '2.9', ok: false },
      { name: 'Волкова Елена (Биатлон)', hr: 49, hrv: 91, lactate: '1.2', ok: true }
    ]);

    const topics = ref([
      {
        id: 1,
        date: '10.12.2026',
        author: 'Д-р Морозов К.В.',
        title: 'Сроки возврата к беговым нагрузкам при тендинопатии',
        preview: 'Коллеги, делимся критериями допуска по шкале VISA-A перед стартом подготовительного цикла.',
        replies: [
          { author: 'Д-р Лебедева А.П.', time: '11.12.2026 14:20', text: 'Ориентируемся на отсутствие утренней скованности и боль не выше 2/10 по ВАШ при эксцентрической нагрузке.' }
        ]
      },
      {
        id: 2,
        date: '11.12.2026',
        author: 'Д-р Соколов П.Р.',
        title: 'Интерпретация снижения ВСР на фоне высокогорья',
        preview: 'У трёх спортсменов сборной фиксируется падение RMSSD на 25% в первые 4 дня сборов.',
        replies: [
          { author: 'Д-р Никитин В.А.', time: '12.12.2026 09:45', text: 'Это стандартная острая фаза акклиматизации. Рекомендую снизить интенсивность на 48 часов.' }
        ]
      },
      {
        id: 3,
        date: '12.12.2026',
        author: 'Д-р Громова Е.С.',
        title: 'Протокол гидратации при длительных циклических нагрузках',
        preview: 'Обновлённая таблица расчёта электролитов с учётом потоотделения.',
        replies: []
      }
    ]);

    const filteredTasks = computed(() => {
      const q = searchQuery.value.trim().toLowerCase();
      if (!q) return tasks.value;
      return tasks.value.filter(t =>
        t.athlete.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });

    function addReply() {
      if (!newReplyText.value.trim() || !selectedTopic.value) return;
      selectedTopic.value.replies.push({
        author: 'Поспелов А. В.',
        time: 'Сегодня',
        text: newReplyText.value.trim()
      });
      newReplyText.value = '';
    }

    return {
      activeTab,
      tabs,
      tasks,
      filteredTasks,
      searchQuery,
      athletes,
      topics,
      selectedTopic,
      newReplyText,
      addReply
    };
  }
}).mount('#app');