/* =========================================================
   HIGH CARE - SISTEMA DE GESTÃO AUTOMOTIVA (VANILLA JS)
   ========================================================= */

const STORAGE_KEYS = {
  USERS: 'hc_users',
  SESSION: 'hc_session',
  CLIENTS: 'hc_clients',
  SERVICES: 'hc_services',
  APPOINTMENTS: 'hc_appointments'
};

let currentCalendarDate = new Date();
let selectedDateISO = getLocalDateISO(new Date());

// UTILITÁRIOS DE DATA E MOEDA
function getLocalDateISO(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysISO(baseDate, days) {
  const d = new Date(baseDate);
  d.setDate(d.getDate() + days);
  return getLocalDateISO(d);
}

function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatDateBR(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

function generateId(prefix) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
}

// DADOS INICIAIS (SEED)
function seedInitialData(force = false) {
  if (!force && localStorage.getItem(STORAGE_KEYS.CLIENTS)) return;

  const users = [
    { id: 'u1', name: 'Mm Souza (Admin)', email: 'admin@highcare.com', password: '123456' }
  ];

  const clients = [
    { id: 'c1', name: 'Rafael Andrade', phone: '32999112233', email: 'rafael@email.com', vehicle: 'Honda Civic Touring', plate: 'FKR-2C18', color: 'Preto Cristal', notes: 'Cliente exigente com acabamento interno.' },
    { id: 'c2', name: 'Marina Duarte', phone: '32998223344', email: 'marina@email.com', vehicle: 'Jeep Compass Limited', plate: 'QTP-9J44', color: 'Cinza Granite', notes: 'Vitrificação feita há 6 meses.' },
    { id: 'c3', name: 'Bruno Salgado', phone: '32997334455', email: 'bruno@email.com', vehicle: 'Toyota Corolla Altis', plate: 'GDX-1A09', color: 'Branco Pérola', notes: '' },
    { id: 'c4', name: 'Camila Prado', phone: '32996445566', email: 'camila@email.com', vehicle: 'Audi Q3 Performance', plate: 'LRK-7B31', color: 'Azul Navarra', notes: 'Prefere contato via WhatsApp.' },
    { id: 'c5', name: 'Lucas Mendes', phone: '32995556677', email: 'lucas@email.com', vehicle: 'VW Nivus Highline', plate: 'RTH-4D90', color: 'Vermelho Sunset', notes: '' }
  ];

  const services = [
    { id: 's1', name: 'Polimento Técnico', desc: 'Correção de verniz em múltiplas etapas com remoção de micro-riscos e brilho espelhado.', price: 780, duration: 240, status: 'Ativo' },
    { id: 's2', name: 'Vitrificação de Pintura', desc: 'Proteção cerâmica 9H de alta durabilidade contra raios UV, seiva e fezes de aves.', price: 1450, duration: 360, status: 'Ativo' },
    { id: 's3', name: 'Higienização Interna', desc: 'Limpeza profunda de bancos, teto, carpetes, painel e oxi-sanitização.', price: 420, duration: 180, status: 'Ativo' },
    { id: 's4', name: 'Lavagem Detalhada', desc: 'Pré-lavagem snow foam, descontaminação de rodas, pincelamento e cera selante.', price: 190, duration: 90, status: 'Ativo' },
    { id: 's5', name: 'Cristalização de Vidros', desc: 'Descontaminação ácida e aplicação de repelente hidrofóbico no para-brisa e laterais.', price: 160, duration: 60, status: 'Ativo' }
  ];

  const today = new Date();
  const todayISO = getLocalDateISO(today);

  // Gera datas nos últimos meses para preencher o gráfico de 6 meses
  const m1 = getLocalDateISO(new Date(today.getFullYear(), today.getMonth() - 1, 12));
  const m2 = getLocalDateISO(new Date(today.getFullYear(), today.getMonth() - 2, 18));
  const m3 = getLocalDateISO(new Date(today.getFullYear(), today.getMonth() - 3, 10));
  const m4 = getLocalDateISO(new Date(today.getFullYear(), today.getMonth() - 4, 22));

  const appointments = [
    { id: 'a1', clientId: 'c1', serviceId: 's1', date: todayISO, time: '08:30', price: 780, status: 'Em Andamento', paymentStatus: 'Pendente', paymentMethod: 'Pix', notes: 'Foco no capô e para-lama direito.' },
    { id: 'a2', clientId: 'c2', serviceId: 's2', date: todayISO, time: '10:30', price: 1450, status: 'Agendado', paymentStatus: 'Pendente', paymentMethod: 'Cartão de Crédito', notes: 'Pacote completo com rodas.' },
    { id: 'a3', clientId: 'c3', serviceId: 's3', date: todayISO, time: '14:00', price: 420, status: 'Agendado', paymentStatus: 'Pendente', paymentMethod: 'Pix', notes: 'Hidratação dos bancos de couro.' },
    { id: 'a4', clientId: 'c4', serviceId: 's4', date: todayISO, time: '16:30', price: 190, status: 'Aguardando Retirada', paymentStatus: 'Pago', paymentMethod: 'Pix', notes: '' },
    { id: 'a5', clientId: 'c5', serviceId: 's1', date: addDaysISO(today, -2), time: '09:00', price: 780, status: 'Concluído', paymentStatus: 'Pago', paymentMethod: 'Cartão de Crédito', notes: '' },
    { id: 'a6', clientId: 'c2', serviceId: 's4', date: addDaysISO(today, -5), time: '11:00', price: 190, status: 'Concluído', paymentStatus: 'Pago', paymentMethod: 'Cartão de Débito', notes: '' },
    { id: 'a7', clientId: 'c1', serviceId: 's5', date: addDaysISO(today, 2), time: '15:00', price: 160, status: 'Agendado', paymentStatus: 'Pendente', paymentMethod: 'Dinheiro', notes: '' },
    { id: 'a8', clientId: 'c4', serviceId: 's2', date: m1, time: '09:00', price: 1450, status: 'Concluído', paymentStatus: 'Pago', paymentMethod: 'Cartão de Crédito', notes: '' },
    { id: 'a9', clientId: 'c3', serviceId: 's1', date: m2, time: '10:00', price: 780, status: 'Concluído', paymentStatus: 'Pago', paymentMethod: 'Pix', notes: '' },
    { id: 'a10', clientId: 'c5', serviceId: 's3', date: m3, time: '14:00', price: 420, status: 'Concluído', paymentStatus: 'Pago', paymentMethod: 'Dinheiro', notes: '' },
    { id: 'a11', clientId: 'c1', serviceId: 's2', date: m4, time: '08:00', price: 1450, status: 'Concluído', paymentStatus: 'Pago', paymentMethod: 'Pix', notes: '' }
  ];

  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(clients));
  localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
  localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
}

// ACESSO AOS DADOS
function getData(key) {
  return JSON.parse(localStorage.getItem(key) || '[]');
}
function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// AUTENTICAÇÃO
function initAuth() {
  const session = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION) || 'null');
  if (session) {
    showApp(session);
  } else {
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('app-shell').classList.add('hidden');
  }

  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const mode = tab.dataset.authTab;
      document.getElementById('login-form').classList.toggle('hidden', mode !== 'login');
      document.getElementById('register-form').classList.toggle('hidden', mode !== 'register');
    });
  });

  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;
    const users = getData(STORAGE_KEYS.USERS);
    const found = users.find(u => u.email.toLowerCase() === email && u.password === password);

    const errEl = document.getElementById('login-error');
    if (!found) {
      errEl.textContent = 'E-mail ou senha inválidos.';
      errEl.classList.remove('hidden');
      return;
    }
    errEl.classList.add('hidden');
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(found));
    showApp(found);
  });

  document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const password = document.getElementById('reg-password').value;

    const users = getData(STORAGE_KEYS.USERS);
    const newUser = { id: generateId('u'), name, email, password };
    users.push(newUser);
    saveData(STORAGE_KEYS.USERS, users);
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(newUser));
    showApp(newUser);
  });

  document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    location.reload();
  });
}

function showApp(user) {
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');
  document.getElementById('user-display-name').textContent = user.name;
  document.getElementById('user-avatar').textContent = user.name.substring(0, 2).toUpperCase();
  refreshAllViews();
}

// NAVEGAÇÃO SPA
const VIEW_TITLES = {
  dashboard: 'Dashboard',
  agenda: 'Agenda e Calendário',
  clients: 'Gestão de Clientes',
  services: 'Catálogo de Serviços',
  finance: 'Controle de Faturamento'
};

function switchView(viewName) {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.toggle('hidden', sec.id !== `view-${viewName}`);
  });
  document.getElementById('page-title').textContent = VIEW_TITLES[viewName] || 'High Care';
  document.getElementById('sidebar').classList.remove('open');
  refreshAllViews();
}

// STATUS BADGE HELPER
function getStatusBadge(status) {
  const map = {
    'Agendado': 'badge-info',
    'Em Andamento': 'badge-warning',
    'Aguardando Retirada': 'badge-purple',
    'Concluído': 'badge-success',
    'Cancelado': 'badge-danger'
  };
  return `<span class="badge ${map[status] || 'badge-neutral'}">${status}</span>`;
}

function getNextStatus(current) {
  const flow = ['Agendado', 'Em Andamento', 'Aguardando Retirada', 'Concluído'];
  const idx = flow.indexOf(current);
  return idx >= 0 && idx < flow.length - 1 ? flow[idx + 1] : null;
}

function buildWhatsAppLink(client, service, apt) {
  if (!client || !client.phone) return '#';
  const cleanPhone = client.phone.replace(/\D/g, '');
  const fullPhone = cleanPhone.startsWith('55') ? cleanPhone : `55${cleanPhone}`;
  const msg = `Olá, *${client.name}*! Aqui é da *High Care Estética Automotiva*. Passando para atualizar sobre o serviço de *${service ? service.name : 'Estética'}* no seu *${client.vehicle}* (${formatDateBR(apt.date)} às ${apt.time}). Status atual: *${apt.status}*.`;
  return `https://wa.me/${fullPhone}?text=${encodeURIComponent(msg)}`;
}

// RENDERIZAÇÃO DO DASHBOARD
function renderDashboard() {
  const appointments = getData(STORAGE_KEYS.APPOINTMENTS);
  const clients = getData(STORAGE_KEYS.CLIENTS);
  const services = getData(STORAGE_KEYS.SERVICES);

  const now = new Date();
  const currentMonthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const todayISO = getLocalDateISO(now);

  const monthApts = appointments.filter(a => a.date.startsWith(currentMonthPrefix) && a.status !== 'Cancelado');
  const paidMonthApts = monthApts.filter(a => a.paymentStatus === 'Pago');
  const expectedMonthApts = monthApts.filter(a => ['Agendado', 'Em Andamento', 'Aguardando Retirada'].includes(a.status));
  const completedMonthApts = monthApts.filter(a => a.status === 'Concluído');

  const totalPaid = paidMonthApts.reduce((sum, a) => sum + Number(a.price), 0);
  const totalExpected = expectedMonthApts.reduce((sum, a) => sum + Number(a.price), 0);
  const avgTicket = paidMonthApts.length ? totalPaid / paidMonthApts.length : 0;

  document.getElementById('kpi-revenue-paid').textContent = formatCurrency(totalPaid);
  document.getElementById('kpi-revenue-expected').textContent = formatCurrency(totalExpected);
  document.getElementById('kpi-completed-count').textContent = completedMonthApts.length;
  document.getElementById('kpi-avg-ticket').textContent = formatCurrency(avgTicket);

  renderMonthlyChart(appointments);
  renderServicesChart(appointments, services);

  // Atendimentos de Hoje
  document.getElementById('today-date-label').textContent = `Data atual: ${formatDateBR(todayISO)}`;
  const todayApts = appointments
    .filter(a => a.date === todayISO)
    .sort((a, b) => a.time.localeCompare(b.time));

  const listEl = document.getElementById('today-appointments-list');
  if (!todayApts.length) {
    listEl.innerHTML = `<p class="text-muted">Nenhum atendimento agendado para hoje.</p>`;
    return;
  }

  listEl.innerHTML = todayApts.map(apt => {
    const client = clients.find(c => c.id === apt.clientId);
    const service = services.find(s => s.id === apt.serviceId);
    const nextStatus = getNextStatus(apt.status);

    return `
      <div class="apt-item">
        <div class="apt-time-box">
          <strong>${apt.time}</strong>
          <small class="text-muted">${service ? service.duration + ' min' : ''}</small>
        </div>
        <div class="apt-info">
          <h4>${client ? client.name : 'Cliente'} <span class="text-muted">• ${client ? client.vehicle : ''} (${client?.plate || 'S/ Placa'})</span></h4>
          <p class="apt-meta">${service ? service.name : 'Serviço'} — <strong>${formatCurrency(apt.price)}</strong></p>
        </div>
        <div class="apt-actions">
          ${getStatusBadge(apt.status)}
          ${nextStatus ? `<button class="btn btn-primary btn-sm" onclick="advanceAppointmentStatus('${apt.id}')">→ ${nextStatus}</button>` : ''}
          <a href="${buildWhatsAppLink(client, service, apt)}" target="_blank" class="btn btn-whatsapp btn-sm">WhatsApp</a>
        </div>
      </div>
    `;
  }).join('');
}

function renderMonthlyChart(appointments) {
  const container = document.getElementById('monthly-chart');
  const now = new Date();
  const monthsData = [];

  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const prefix = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
    const total = appointments
      .filter(a => a.date.startsWith(prefix) && a.paymentStatus === 'Pago')
      .reduce((acc, a) => acc + Number(a.price), 0);
    monthsData.push({ label, total });
  }

  const maxVal = Math.max(...monthsData.map(m => m.total), 1000);
  container.innerHTML = monthsData.map(m => {
    const pct = Math.round((m.total / maxVal) * 100);
    return `
      <div class="bar-col">
        <span class="bar-amount">${m.total > 0 ? 'R$' + (m.total / 1000).toFixed(1) + 'k' : 'R$0'}</span>
        <div class="bar-fill" style="height: ${Math.max(pct, 4)}%"></div>
        <span class="bar-label">${m.label.toUpperCase()}</span>
      </div>
    `;
  }).join('');
}

function renderServicesChart(appointments, services) {
  const validApts = appointments.filter(a => a.status !== 'Cancelado');
  document.getElementById('total-services-done').textContent = `${validApts.length} total`;

  const counts = {};
  validApts.forEach(a => {
    counts[a.serviceId] = (counts[a.serviceId] || 0) + 1;
  });

  const colors = ['#00A8E8', '#FF6B00', '#22C55E', '#A855F7', '#EAB308'];
  const items = Object.entries(counts)
    .map(([serviceId, count], index) => {
      const srv = services.find(s => s.id === serviceId);
      return {
        name: srv ? srv.name : 'Outros',
        count,
        color: colors[index % colors.length]
      };
    })
    .sort((a, b) => b.count - a.count);

  const donutEl = document.getElementById('services-donut');
  const legendEl = document.getElementById('services-legend');

  if (!items.length) {
    donutEl.style.background = '#2E2E2E';
    legendEl.innerHTML = '<li class="text-muted">Sem dados suficientes</li>';
    return;
  }

  let currentPct = 0;
  const gradientParts = items.map(item => {
    const pct = (item.count / validApts.length) * 100;
    const start = currentPct;
    currentPct += pct;
    return `${item.color} ${start}% ${currentPct}%`;
  });

  donutEl.style.background = `conic-gradient(${gradientParts.join(', ')})`;
  legendEl.innerHTML = items.map(item => `
    <li>
      <span><i class="legend-dot" style="background:${item.color}"></i>${item.name}</span>
      <strong>${item.count}</strong>
    </li>
  `).join('');
}

// AGENDA, CALENDÁRIO E KANBAN
function renderAgenda() {
  renderCalendar();
  renderSelectedDayAppointments();
  renderKanban();
}

function renderCalendar() {
  const year = currentCalendarDate.getFullYear();
  const month = currentCalendarDate.getMonth();
  const appointments = getData(STORAGE_KEYS.APPOINTMENTS);
  const todayISO = getLocalDateISO(new Date());

  const monthTitle = new Date(year, month, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  document.getElementById('calendar-month-title').textContent = monthTitle.charAt(0).toUpperCase() + monthTitle.slice(1);

  const firstDayWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const grid = document.getElementById('calendar-days-grid');
  grid.innerHTML = '';

  for (let i = 0; i < firstDayWeek; i++) {
    grid.innerHTML += `<div class="cal-day empty"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateISO = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayApts = appointments.filter(a => a.date === dateISO && a.status !== 'Cancelado');
    const isToday = dateISO === todayISO;
    const isSelected = dateISO === selectedDateISO;

    const dots = dayApts.slice(0, 3).map(() => `<span class="cal-dot"></span>`).join('');
    grid.innerHTML += `
      <div class="cal-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}" onclick="selectCalendarDay('${dateISO}')">
        <span>${day}</span>
        <div class="cal-dots">${dots}</div>
      </div>
    `;
  }
}

function selectCalendarDay(dateISO) {
  selectedDateISO = dateISO;
  renderCalendar();
  renderSelectedDayAppointments();
}

function renderSelectedDayAppointments() {
  const appointments = getData(STORAGE_KEYS.APPOINTMENTS)
    .filter(a => a.date === selectedDateISO)
    .sort((a, b) => a.time.localeCompare(b.time));
  const clients = getData(STORAGE_KEYS.CLIENTS);
  const services = getData(STORAGE_KEYS.SERVICES);

  document.getElementById('selected-day-title').textContent = `Agenda de ${formatDateBR(selectedDateISO)}`;
  document.getElementById('selected-day-count').textContent = `${appointments.length} atendimento(s)`;

  const container = document.getElementById('calendar-day-appointments');
  if (!appointments.length) {
    container.innerHTML = `<p class="text-muted">Nenhum agendamento para esta data.</p>`;
    return;
  }

  container.innerHTML = appointments.map(apt => {
    const client = clients.find(c => c.id === apt.clientId);
    const service = services.find(s => s.id === apt.serviceId);
    return `
      <div class="apt-item">
        <div class="apt-time-box">
          <strong>${apt.time}</strong>
          <small class="text-muted">${formatCurrency(apt.price)}</small>
        </div>
        <div class="apt-info">
          <h4>${client ? client.name : 'Cliente'}</h4>
          <p class="apt-meta">${client ? client.vehicle : ''} • ${service ? service.name : ''}</p>
        </div>
        <div class="apt-actions">
          ${getStatusBadge(apt.status)}
          <button class="btn btn-outline btn-sm" onclick="openAppointmentModal('${apt.id}')">Editar</button>
          <a href="${buildWhatsAppLink(client, service, apt)}" target="_blank" class="btn btn-whatsapp btn-sm">WhatsApp</a>
        </div>
      </div>
    `;
  }).join('');
}

function renderKanban() {
  const statuses = ['Agendado', 'Em Andamento', 'Aguardando Retirada', 'Concluído'];
  const appointments = getData(STORAGE_KEYS.APPOINTMENTS);
  const clients = getData(STORAGE_KEYS.CLIENTS);
  const services = getData(STORAGE_KEYS.SERVICES);

  const board = document.getElementById('agenda-kanban-mode');
  board.innerHTML = statuses.map(status => {
    const list = appointments.filter(a => a.status === status);
    const cardsHtml = list.map(apt => {
      const client = clients.find(c => c.id === apt.clientId);
      const service = services.find(s => s.id === apt.serviceId);
      const next = getNextStatus(apt.status);
      return `
        <div class="kanban-card">
          <small class="text-accent">${formatDateBR(apt.date)} • ${apt.time}</small>
          <h4 style="margin: 4px 0;">${client ? client.name : 'Cliente'}</h4>
          <p class="text-muted">${client ? client.vehicle : ''}</p>
          <p style="font-size:0.82rem; margin: 6px 0;">${service ? service.name : ''} • <strong>${formatCurrency(apt.price)}</strong></p>
          <div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap;">
            ${next ? `<button class="btn btn-primary btn-sm" onclick="advanceAppointmentStatus('${apt.id}')">→ ${next}</button>` : ''}
            <button class="btn btn-outline btn-sm" onclick="openAppointmentModal('${apt.id}')">Editar</button>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="kanban-col">
        <div class="kanban-col-header">
          <span>${status}</span>
          <span class="badge badge-neutral">${list.length}</span>
        </div>
        ${cardsHtml || '<p class="text-muted">Vazio</p>'}
      </div>
    `;
  }).join('');
}

function advanceAppointmentStatus(aptId) {
  const appointments = getData(STORAGE_KEYS.APPOINTMENTS);
  const idx = appointments.findIndex(a => a.id === aptId);
  if (idx === -1) return;
  const next = getNextStatus(appointments[idx].status);
  if (next) {
    appointments[idx].status = next;
    saveData(STORAGE_KEYS.APPOINTMENTS, appointments);
    refreshAllViews();
  }
}

// GESTÃO DE CLIENTES
function renderClients() {
  const query = document.getElementById('client-search-input').value.trim().toLowerCase();
  const clients = getData(STORAGE_KEYS.CLIENTS);
  const appointments = getData(STORAGE_KEYS.APPOINTMENTS);

  const filtered = clients.filter(c =>
    c.name.toLowerCase().includes(query) ||
    c.phone.toLowerCase().includes(query) ||
    c.vehicle.toLowerCase().includes(query) ||
    (c.plate && c.plate.toLowerCase().includes(query))
  );

  const tbody = document.getElementById('clients-table-body');
  tbody.innerHTML = filtered.map(client => {
    const clientApts = appointments.filter(a => a.clientId === client.id && a.status !== 'Cancelado');
    return `
      <tr>
        <td><strong>${client.name}</strong><br><small class="text-muted">${client.email || ''}</small></td>
        <td>${client.phone}</td>
        <td>${client.vehicle} <small class="text-muted">(${client.color || '-'})</small></td>
        <td><span class="badge badge-neutral">${client.plate || 'S/ Placa'}</span></td>
        <td>${clientApts.length} serviço(s)</td>
        <td>
          <div style="display:flex; gap:6px;">
            <button class="btn btn-outline btn-sm" onclick="openClientHistory('${client.id}')">Histórico</button>
            <button class="btn btn-outline btn-sm" onclick="openClientModal('${client.id}')">Editar</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function openClientHistory(clientId) {
  const client = getData(STORAGE_KEYS.CLIENTS).find(c => c.id === clientId);
  const appointments = getData(STORAGE_KEYS.APPOINTMENTS).filter(a => a.clientId === clientId);
  const services = getData(STORAGE_KEYS.SERVICES);

  const ltv = appointments
    .filter(a => a.paymentStatus === 'Pago')
    .reduce((sum, a) => sum + Number(a.price), 0);

  document.getElementById('history-client-name').textContent = `${client.name} — ${client.vehicle}`;
  const content = document.getElementById('client-history-content');

  const listHtml = appointments.length
    ? appointments.map(a => {
        const srv = services.find(s => s.id === a.serviceId);
        return `
          <div class="apt-item" style="margin-bottom:8px;">
            <div>
              <strong>${srv ? srv.name : 'Serviço'}</strong>
              <p class="text-muted">${formatDateBR(a.date)} às ${a.time}</p>
            </div>
            <div style="text-align:right;">
              <strong>${formatCurrency(a.price)}</strong><br>
              ${getStatusBadge(a.status)}
            </div>
          </div>
        `;
      }).join('')
    : '<p class="text-muted">Nenhum serviço registrado para este cliente.</p>';

  content.innerHTML = `
    <div class="kpi-card" style="margin-bottom:16px;">
      <span class="kpi-label">Total Investido na High Care (LTV)</span>
      <strong class="kpi-value text-success">${formatCurrency(ltv)}</strong>
      <small class="text-muted">Placa: ${client.plate || '-'} | Tel: ${client.phone}</small>
    </div>
    <h4 style="margin-bottom:10px;">Histórico de Atendimentos</h4>
    ${listHtml}
  `;
  document.getElementById('modal-client-history').classList.remove('hidden');
}

// CATÁLOGO DE SERVIÇOS
function renderServices() {
  const services = getData(STORAGE_KEYS.SERVICES);
  const grid = document.getElementById('services-cards-grid');

  grid.innerHTML = services.map(srv => `
    <div class="service-card">
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span class="badge ${srv.status === 'Ativo' ? 'badge-success' : 'badge-danger'}">${srv.status}</span>
          <small class="text-muted">⏱ ${srv.duration} min</small>
        </div>
        <h3>${srv.name}</h3>
        <p class="text-muted" style="margin-top:6px;">${srv.desc || 'Sem descrição.'}</p>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-color); padding-top:12px;">
        <span class="service-price">${formatCurrency(srv.price)}</span>
        <button class="btn btn-outline btn-sm" onclick="openServiceModal('${srv.id}')">Editar</button>
      </div>
    </div>
  `).join('');
}

// CONTROLE DE FATURAMENTO E FINANCEIRO
function renderFinance() {
  const period = document.getElementById('finance-period-filter').value;
  const statusFilter = document.getElementById('finance-status-filter').value;
  const appointments = getData(STORAGE_KEYS.APPOINTMENTS).filter(a => a.status !== 'Cancelado');
  const clients = getData(STORAGE_KEYS.CLIENTS);
  const services = getData(STORAGE_KEYS.SERVICES);

  const now = new Date();
  const todayISO = getLocalDateISO(now);
  const monthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

  const byPeriod = appointments.filter(a => {
    if (period === 'today') return a.date === todayISO;
    if (period === 'month') return a.date.startsWith(monthPrefix);
    return true;
  });

  // Totais por forma de pagamento (apenas pagos no período)
  const paidList = byPeriod.filter(a => a.paymentStatus === 'Pago');
  const sumByMethod = (method) => paidList.filter(a => a.paymentMethod === method).reduce((s, a) => s + Number(a.price), 0);

  document.getElementById('fin-pix').textContent = formatCurrency(sumByMethod('Pix'));
  document.getElementById('fin-credit').textContent = formatCurrency(sumByMethod('Cartão de Crédito'));
  document.getElementById('fin-debit').textContent = formatCurrency(sumByMethod('Cartão de Débito'));
  document.getElementById('fin-cash').textContent = formatCurrency(sumByMethod('Dinheiro'));

  const totalPending = byPeriod
    .filter(a => a.paymentStatus === 'Pendente')
    .reduce((s, a) => s + Number(a.price), 0);
  document.getElementById('fin-pending-total').textContent = `Pendente: ${formatCurrency(totalPending)}`;

  const finalRows = byPeriod
    .filter(a => statusFilter === 'all' || a.paymentStatus === statusFilter)
    .sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById('finance-table-body');
  tbody.innerHTML = finalRows.map(apt => {
    const client = clients.find(c => c.id === apt.clientId);
    const service = services.find(s => s.id === apt.serviceId);
    const isPaid = apt.paymentStatus === 'Pago';

    return `
      <tr>
        <td>${formatDateBR(apt.date)}</td>
        <td><strong>${client ? client.name : 'Cliente'}</strong><br><small class="text-muted">${client ? client.vehicle : ''}</small></td>
        <td>${service ? service.name : '-'}</td>
        <td>${apt.paymentMethod}</td>
        <td><strong>${formatCurrency(apt.price)}</strong></td>
        <td><span class="badge ${isPaid ? 'badge-success' : 'badge-warning'}">${apt.paymentStatus}</span></td>
        <td>
          ${!isPaid ? `<button class="btn btn-primary btn-sm" onclick="markAsPaid('${apt.id}')">✓ Dar Baixa</button>` : '<small class="text-muted">Quitado</small>'}
        </td>
      </tr>
    `;
  }).join('');
}

function markAsPaid(aptId) {
  const appointments = getData(STORAGE_KEYS.APPOINTMENTS);
  const idx = appointments.findIndex(a => a.id === aptId);
  if (idx !== -1) {
    appointments[idx].paymentStatus = 'Pago';
    saveData(STORAGE_KEYS.APPOINTMENTS, appointments);
    refreshAllViews();
  }
}

// MODAIS E FORMULÁRIOS
function closeModal(modalId) {
  document.getElementById(modalId).classList.add('hidden');
}

function openAppointmentModal(aptId = null) {
  const clients = getData(STORAGE_KEYS.CLIENTS);
  const services = getData(STORAGE_KEYS.SERVICES).filter(s => s.status === 'Ativo');

  const clientSel = document.getElementById('apt-client');
  const serviceSel = document.getElementById('apt-service');

  clientSel.innerHTML = clients.map(c => `<option value="${c.id}">${c.name} (${c.vehicle})</option>`).join('');
  serviceSel.innerHTML = services.map(s => `<option value="${s.id}" data-price="${s.price}">${s.name} - ${formatCurrency(s.price)}</option>`).join('');

  if (aptId) {
    const apt = getData(STORAGE_KEYS.APPOINTMENTS).find(a => a.id === aptId);
    document.getElementById('apt-modal-title').textContent = 'Editar Agendamento';
    document.getElementById('apt-id').value = apt.id;
    clientSel.value = apt.clientId;
    serviceSel.value = apt.serviceId;
    document.getElementById('apt-date').value = apt.date;
    document.getElementById('apt-time').value = apt.time;
    document.getElementById('apt-price').value = apt.price;
    document.getElementById('apt-status').value = apt.status;
    document.getElementById('apt-payment-status').value = apt.paymentStatus;
    document.getElementById('apt-payment-method').value = apt.paymentMethod;
    document.getElementById('apt-notes').value = apt.notes || '';
  } else {
    document.getElementById('apt-modal-title').textContent = 'Novo Agendamento';
    document.getElementById('appointment-form').reset();
    document.getElementById('apt-id').value = '';
    document.getElementById('apt-date').value = selectedDateISO || getLocalDateISO(new Date());
    if (services.length) document.getElementById('apt-price').value = services[0].price;
  }

  document.getElementById('modal-appointment').classList.remove('hidden');
}

function openClientModal(clientId = null) {
  if (clientId) {
    const c = getData(STORAGE_KEYS.CLIENTS).find(item => item.id === clientId);
    document.getElementById('client-modal-title').textContent = 'Editar Cliente';
    document.getElementById('client-id').value = c.id;
    document.getElementById('client-name').value = c.name;
    document.getElementById('client-phone').value = c.phone;
    document.getElementById('client-email').value = c.email || '';
    document.getElementById('client-vehicle').value = c.vehicle;
    document.getElementById('client-plate').value = c.plate || '';
    document.getElementById('client-color').value = c.color || '';
    document.getElementById('client-notes').value = c.notes || '';
  } else {
    document.getElementById('client-modal-title').textContent = 'Cadastrar Cliente';
    document.getElementById('client-form').reset();
    document.getElementById('client-id').value = '';
  }
  document.getElementById('modal-client').classList.remove('hidden');
}

function openServiceModal(serviceId = null) {
  if (serviceId) {
    const s = getData(STORAGE_KEYS.SERVICES).find(item => item.id === serviceId);
    document.getElementById('service-modal-title').textContent = 'Editar Serviço';
    document.getElementById('service-id').value = s.id;
    document.getElementById('service-name').value = s.name;
    document.getElementById('service-desc').value = s.desc || '';
    document.getElementById('service-price').value = s.price;
    document.getElementById('service-duration').value = s.duration;
    document.getElementById('service-status').value = s.status;
  } else {
    document.getElementById('service-modal-title').textContent = 'Cadastrar Serviço';
    document.getElementById('service-form').reset();
    document.getElementById('service-id').value = '';
  }
  document.getElementById('modal-service').classList.remove('hidden');
}

// INICIALIZAÇÃO DE EVENTOS
function setupEventListeners() {
  // Navegação lateral
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.getElementById('open-sidebar').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
  });
  document.getElementById('close-sidebar').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });

  document.getElementById('global-new-apt-btn').addEventListener('click', () => openAppointmentModal());

  // Atualiza preço automaticamente ao trocar o serviço no modal
  document.getElementById('apt-service').addEventListener('change', (e) => {
    const selectedOpt = e.target.options[e.target.selectedIndex];
    if (selectedOpt && selectedOpt.dataset.price) {
      document.getElementById('apt-price').value = selectedOpt.dataset.price;
    }
  });

  // Salvar Agendamento
  document.getElementById('appointment-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('apt-id').value;
    const payload = {
      id: id || generateId('a'),
      clientId: document.getElementById('apt-client').value,
      serviceId: document.getElementById('apt-service').value,
      date: document.getElementById('apt-date').value,
      time: document.getElementById('apt-time').value,
      price: parseFloat(document.getElementById('apt-price').value),
      status: document.getElementById('apt-status').value,
      paymentStatus: document.getElementById('apt-payment-status').value,
      paymentMethod: document.getElementById('apt-payment-method').value,
      notes: document.getElementById('apt-notes').value.trim()
    };

    const list = getData(STORAGE_KEYS.APPOINTMENTS);
    if (id) {
      const idx = list.findIndex(item => item.id === id);
      list[idx] = payload;
    } else {
      list.push(payload);
    }
    saveData(STORAGE_KEYS.APPOINTMENTS, list);
    closeModal('modal-appointment');
    refreshAllViews();
  });

  // Salvar Cliente
  document.getElementById('client-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('client-id').value;
    const payload = {
      id: id || generateId('c'),
      name: document.getElementById('client-name').value.trim(),
      phone: document.getElementById('client-phone').value.trim(),
      email: document.getElementById('client-email').value.trim(),
      vehicle: document.getElementById('client-vehicle').value.trim(),
      plate: document.getElementById('client-plate').value.trim().toUpperCase(),
      color: document.getElementById('client-color').value.trim(),
      notes: document.getElementById('client-notes').value.trim()
    };

    const list = getData(STORAGE_KEYS.CLIENTS);
    if (id) {
      const idx = list.findIndex(item => item.id === id);
      list[idx] = payload;
    } else {
      list.push(payload);
    }
    saveData(STORAGE_KEYS.CLIENTS, list);
    closeModal('modal-client');
    refreshAllViews();
  });

  // Salvar Serviço
  document.getElementById('service-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('service-id').value;
    const payload = {
      id: id || generateId('s'),
      name: document.getElementById('service-name').value.trim(),
      desc: document.getElementById('service-desc').value.trim(),
      price: parseFloat(document.getElementById('service-price').value),
      duration: parseInt(document.getElementById('service-duration').value, 10),
      status: document.getElementById('service-status').value
    };

    const list = getData(STORAGE_KEYS.SERVICES);
    if (id) {
      const idx = list.findIndex(item => item.id === id);
      list[idx] = payload;
    } else {
      list.push(payload);
    }
    saveData(STORAGE_KEYS.SERVICES, list);
    closeModal('modal-service');
    refreshAllViews();
  });

  // Alternância Calendário / Kanban
  document.querySelectorAll('[data-agenda-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-agenda-mode]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.dataset.agendaMode;
      document.getElementById('agenda-calendar-mode').classList.toggle('hidden', mode !== 'calendar');
      document.getElementById('agenda-kanban-mode').classList.toggle('hidden', mode !== 'kanban');
    });
  });

  // Controles do Calendário
  document.getElementById('prev-month-btn').addEventListener('click', () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
    renderCalendar();
  });
  document.getElementById('next-month-btn').addEventListener('click', () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
    renderCalendar();
  });
  document.getElementById('jump-today-btn').addEventListener('click', () => {
    currentCalendarDate = new Date();
    selectedDateISO = getLocalDateISO(currentCalendarDate);
    renderAgenda();
  });

  // Filtros de Clientes e Financeiro
  document.getElementById('client-search-input').addEventListener('input', renderClients);
  document.getElementById('finance-period-filter').addEventListener('change', renderFinance);
  document.getElementById('finance-status-filter').addEventListener('change', renderFinance);

  // Botão restaurar dados demo
  document.getElementById('reset-demo-btn').addEventListener('click', () => {
    if (confirm('Deseja restaurar os dados de demonstração originais?')) {
      seedInitialData(true);
      refreshAllViews();
    }
  });
}

function refreshAllViews() {
  renderDashboard();
  renderAgenda();
  renderClients();
  renderServices();
  renderFinance();
}

// BOOTSTRAP
document.addEventListener('DOMContentLoaded', () => {
  seedInitialData(false);
  setupEventListeners();
  initAuth();
});