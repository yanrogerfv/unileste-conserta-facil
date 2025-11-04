// Common utilities shared across pages
(function () {
  function ensureDemoUsers() {
    if (!localStorage.getItem('users')) {
      const users = [
        { id: 'u1', email: 'tecnico@consertafacil.com', password: 'senha123', name: 'João Silva', role: 'tecnico' },
        { id: 'u2', email: 'gestor@consertafacil.com', password: 'senha123', name: 'Maria Santos', role: 'gestor' },
        { id: 'u3', email: 'cliente@email.com', password: 'senha123', name: 'Pedro Oliveira', phone: '(31) 99999-8888', birthdate: '1990-05-15', role: 'cliente' }
      ];
      localStorage.setItem('users', JSON.stringify(users));
    }
  }

  function ensureDemoTickets() {
    if (!localStorage.getItem('tickets')) {
      const tickets = [
        {
          id: 'CF-2025-001', clientName: 'Pedro Oliveira', clientEmail: 'cliente@email.com',
          model: 'iPhone 12', contact: 'whatsapp', contactInfo: '(31) 99999-8888',
          description: 'Tela quebrada após queda', status: 'PROCESSO', technicianId: 'u1', date: '2025-11-01',
          budget: { description: 'Troca de tela LCD original', parts: 'Tela LCD iPhone 12, Adesivo', value: 450.00, deadline: 3, approved: true },
          updates: [
            { date: '2025-11-01 10:30', status: 'RECEBIDO', note: 'Chamado criado' },
            { date: '2025-11-01 11:00', status: 'AVALIADO', note: 'Aparelho avaliado' },
            { date: '2025-11-02 09:00', status: 'ANALISE', note: 'Orçamento enviado' },
            { date: '2025-11-02 14:00', status: 'PROCESSO', note: 'Orçamento aprovado, iniciando reparo' }
          ]
        },
        {
          id: 'CF-2025-002', clientName: 'Ana Costa', clientEmail: 'ana@email.com',
          model: 'Samsung Galaxy S21', contact: 'email', contactInfo: 'ana@email.com',
          description: 'Bateria descarregando muito rápido', status: 'RECEBIDO', technicianId: null, date: '2025-11-03',
          updates: [ { date: '2025-11-03 08:15', status: 'RECEBIDO', note: 'Chamado criado' } ]
        },
        {
          id: 'CF-2025-003', clientName: 'Carlos Mendes', clientEmail: 'carlos@email.com',
          model: 'Motorola Edge 30', contact: 'telefone', contactInfo: '(31) 98888-7777',
          description: 'Não reconhece chip', status: 'AVALIADO', technicianId: 'u1', date: '2025-11-02',
          updates: [
            { date: '2025-11-02 15:30', status: 'RECEBIDO', note: 'Chamado criado' },
            { date: '2025-11-03 10:00', status: 'AVALIADO', note: 'Diagnóstico realizado' }
          ]
        },
        {
          id: 'CF-2025-004', clientName: 'Fernanda Lima', clientEmail: 'fernanda@email.com',
          model: 'iPhone 11', contact: 'whatsapp', contactInfo: '(31) 97777-6666',
          description: 'Câmera traseira não funciona', status: 'CONCLUIDO', technicianId: 'u1', date: '2025-10-28', completedDate: '2025-10-30', rating: 5,
          budget: { description: 'Substituição de câmera traseira', parts: 'Câmera traseira iPhone 11', value: 280.00, deadline: 2, approved: true },
          updates: [
            { date: '2025-10-28 09:00', status: 'RECEBIDO', note: 'Chamado criado' },
            { date: '2025-10-28 14:00', status: 'AVALIADO', note: 'Diagnóstico concluído' },
            { date: '2025-10-29 08:00', status: 'PROCESSO', note: 'Troca de câmera em andamento' },
            { date: '2025-10-30 16:00', status: 'CONCLUIDO', note: 'Serviço finalizado' }
          ]
        },
        {
          id: 'CF-2025-005', clientName: 'Roberto Alves', clientEmail: 'roberto@email.com',
          model: 'Xiaomi Redmi Note 10', contact: 'whatsapp', contactInfo: '(31) 96666-5555',
          description: 'Celular molhou e não liga', status: 'CONCLUIDO', technicianId: 'u1', date: '2025-10-25', completedDate: '2025-10-29', rating: 4,
          budget: { description: 'Limpeza de placa e troca de conector de carga', parts: 'Conector USB-C, Álcool isopropílico', value: 120.00, deadline: 4, approved: true },
          updates: [
            { date: '2025-10-25 11:00', status: 'RECEBIDO', note: 'Chamado criado' },
            { date: '2025-10-26 09:00', status: 'AVALIADO', note: 'Desmontagem e análise' },
            { date: '2025-10-27 10:00', status: 'PROCESSO', note: 'Limpeza e secagem' },
            { date: '2025-10-29 15:00', status: 'CONCLUIDO', note: 'Aparelho recuperado' }
          ]
        }
      ];
      localStorage.setItem('tickets', JSON.stringify(tickets));
    }
  }

  function initializeData() {
    ensureDemoUsers();
    ensureDemoTickets();
  }

  function getUsers() { return JSON.parse(localStorage.getItem('users') || '[]'); }
  function setUsers(u) { localStorage.setItem('users', JSON.stringify(u)); }
  function getTickets() { return JSON.parse(localStorage.getItem('tickets') || '[]'); }
  function setTickets(t) { localStorage.setItem('tickets', JSON.stringify(t)); }

  function formatDate(dateString) {
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString(undefined, options);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
  }
  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
  }

  function setCurrentUser(user) { localStorage.setItem('currentUser', JSON.stringify(user)); }
  function getCurrentUser() { try { return JSON.parse(localStorage.getItem('currentUser')); } catch { return null; } }
  function clearCurrentUser() { localStorage.removeItem('currentUser'); }

  function generateTicketId() {
    const tickets = getTickets();
    const year = new Date().getFullYear();
    const seq = (tickets.filter(t => (t.id || '').startsWith('CF-' + year)).length + 1).toString().padStart(3, '0');
    return `CF-${year}-${seq}`;
  }

  // Coupon helpers
  function getCoupons() { return JSON.parse(localStorage.getItem('coupons') || '[]'); }
  function setCoupons(c) { localStorage.setItem('coupons', JSON.stringify(c)); }

  function generateCouponCode() {
    const year = new Date().getFullYear();
    const rnd = Math.random().toString(36).substr(2,4).toUpperCase();
    const seq = (getCoupons().length + 1).toString().padStart(3, '0');
    return `CF20-${year}-${seq}-${rnd}`;
  }

  // Awards a 20% coupon to the client when they reach every 3rd completed service.
  // Returns the coupon object if awarded, otherwise null.
  function awardCouponIfThirdCompleted(clientEmail, originatingTicketId) {
    if (!clientEmail) return null;
    const tickets = getTickets().filter(t => t.clientEmail === clientEmail && t.status === 'CONCLUIDO');
    const completedCount = tickets.length;

    // if this is exactly the 3rd, 6th, 9th ... award coupon
    if (completedCount > 0 && completedCount % 3 === 0) {
      const coupons = getCoupons();
      const code = generateCouponCode();
      const coupon = {
        code,
        email: clientEmail,
        percent: 20,
        issuedAt: new Date().toISOString(),
        used: false,
        fromTicket: originatingTicketId || null
      };
      coupons.push(coupon);
      setCoupons(coupons);
      return coupon;
    }
    return null;
  }

  // Priority badge helper (returns HTML string)
  function priorityBadge(priority, fixedDate) {
    const p = (priority || 'Standard');
    const key = p.toLowerCase().replace(/ /g, '-') ;
    const label = p;
    const dateHtml = (p === 'Fixed Date' && fixedDate) ? ` <div style="font-size:0.85rem; color:var(--gray);">${formatDate(fixedDate)}</div>` : '';
    return `<span class="priority-badge priority-${key}">${label}</span>${dateHtml}`;
  }

  // expose
  window.initializeData = initializeData;
  window.getUsers = getUsers;
  window.setUsers = setUsers;
  window.getTickets = getTickets;
  window.setTickets = setTickets;
  window.formatDate = formatDate;
  window.openModal = openModal;
  window.closeModal = closeModal;
  window.setCurrentUser = setCurrentUser;
  window.getCurrentUser = getCurrentUser;
  window.clearCurrentUser = clearCurrentUser;
  window.generateTicketId = generateTicketId;
  window.priorityBadge = priorityBadge;
  window.getCoupons = getCoupons;
  window.setCoupons = setCoupons;
  window.generateCouponCode = generateCouponCode;
  window.awardCouponIfThirdCompleted = awardCouponIfThirdCompleted;
})();
