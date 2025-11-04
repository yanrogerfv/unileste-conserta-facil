function initializeData() {
            if (!localStorage.getItem('users')) {
                const users = [
                    {
                        id: 'u1',
                        email: 'tecnico@consertafacil.com',
                        password: 'senha123',
                        name: 'João Silva',
                        role: 'tecnico'
                    },
                    {
                        id: 'u2',
                        email: 'gestor@consertafacil.com',
                        password: 'senha123',
                        name: 'Maria Santos',
                        role: 'gestor'
                    },
                    {
                        id: 'u3',
                        email: 'cliente@email.com',
                        password: 'senha123',
                        name: 'Pedro Oliveira',
                        phone: '(31) 99999-8888',
                        birthdate: '1990-05-15',
                        role: 'cliente'
                    }
                ];
                localStorage.setItem('users', JSON.stringify(users));
            }

            if (!localStorage.getItem('tickets')) {
                const tickets = [
                    {
                        id: 'CF-2025-001',
                        clientName: 'Pedro Oliveira',
                        clientEmail: 'cliente@email.com',
                        model: 'iPhone 12',
                        contact: 'whatsapp',
                        contactInfo: '(31) 99999-8888',
                        description: 'Tela quebrada após queda',
                        status: 'PROCESSO',
                        technicianId: 'u1',
                        date: '2025-11-01',
                        budget: {
                            description: 'Troca de tela LCD original',
                            parts: 'Tela LCD iPhone 12, Adesivo',
                            value: 450.00,
                            deadline: 3,
                            approved: true
                        },
                        updates: [
                            { date: '2025-11-01 10:30', status: 'RECEBIDO', note: 'Chamado criado' },
                            { date: '2025-11-01 11:00', status: 'AVALIADO', note: 'Aparelho avaliado' },
                            { date: '2025-11-02 09:00', status: 'ANALISE', note: 'Orçamento enviado' },
                            { date: '2025-11-02 14:00', status: 'PROCESSO', note: 'Orçamento aprovado, iniciando reparo' }
                        ]
                    },
                    {
                        id: 'CF-2025-002',
                        clientName: 'Ana Costa',
                        clientEmail: 'ana@email.com',
                        model: 'Samsung Galaxy S21',
                        contact: 'email',
                        contactInfo: 'ana@email.com',
                        description: 'Bateria descarregando muito rápido',
                        status: 'RECEBIDO',
                        technicianId: null,
                        date: '2025-11-03',
                        updates: [
                            { date: '2025-11-03 08:15', status: 'RECEBIDO', note: 'Chamado criado' }
                        ]
                    },
                    {
                        id: 'CF-2025-003',
                        clientName: 'Carlos Mendes',
                        clientEmail: 'carlos@email.com',
                        model: 'Motorola Edge 30',
                        contact: 'telefone',
                        contactInfo: '(31) 98888-7777',
                        description: 'Não reconhece chip',
                        status: 'AVALIADO',
                        technicianId: 'u1',
                        date: '2025-11-02',
                        updates: [
                            { date: '2025-11-02 15:30', status: 'RECEBIDO', note: 'Chamado criado' },
                            { date: '2025-11-03 10:00', status: 'AVALIADO', note: 'Diagnóstico realizado' }
                        ]
                    },
                    {
                        id: 'CF-2025-004',
                        clientName: 'Fernanda Lima',
                        clientEmail: 'fernanda@email.com',
                        model: 'iPhone 11',
                        contact: 'whatsapp',
                        contactInfo: '(31) 97777-6666',
                        description: 'Câmera traseira não funciona',
                        status: 'CONCLUIDO',
                        technicianId: 'u1',
                        date: '2025-10-28',
                        completedDate: '2025-10-30',
                        rating: 5,
                        budget: {
                            description: 'Substituição de câmera traseira',
                            parts: 'Câmera traseira iPhone 11',
                            value: 280.00,
                            deadline: 2,
                            approved: true
                        },
                        updates: [
                            { date: '2025-10-28 09:00', status: 'RECEBIDO', note: 'Chamado criado' },
                            { date: '2025-10-28 14:00', status: 'AVALIADO', note: 'Diagnóstico concluído' },
                            { date: '2025-10-29 08:00', status: 'PROCESSO', note: 'Troca de câmera em andamento' },
                            { date: '2025-10-30 16:00', status: 'CONCLUIDO', note: 'Serviço finalizado' }
                        ]
                    },
                    {
                        id: 'CF-2025-005',
                        clientName: 'Roberto Alves',
                        clientEmail: 'roberto@email.com',
                        model: 'Xiaomi Redmi Note 10',
                        contact: 'whatsapp',
                        contactInfo: '(31) 96666-5555',
                        description: 'Celular molhou e não liga',
                        status: 'CONCLUIDO',
                        technicianId: 'u1',
                        date: '2025-10-25',
                        completedDate: '2025-10-29',
                        rating: 4,
                        budget: {
                            description: 'Limpeza de placa e troca de conector de carga',
                            parts: 'Conector USB-C, Álcool isopropílico',
                            value: 120.00,
                            deadline: 4,
                            approved: true
                        },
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

        // Variável global para armazenar usuário logado
        let currentUser = null;

        // Funções de Modal
        function openModal(modalId) {
            document.getElementById(modalId).classList.add('active');
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
        }

        function openLoginModal() {
            openModal('login-modal');
        }

        function openClientLoginModal() {
            openModal('client-login-modal');
        }

        function openScheduleModal() {
            const modal = document.getElementById('schedule-modal');
            
            // Se o usuário estiver logado como cliente, preencher os dados
            if (currentUser && currentUser.role === 'cliente') {
                document.getElementById('schedule-name').value = currentUser.name;
                document.getElementById('schedule-email').value = currentUser.email;
                document.getElementById('schedule-contact').value = 'whatsapp';
                document.getElementById('schedule-contact-info').value = currentUser.phone || '';
            } else {
                // Limpar campos se não estiver logado
                document.getElementById('schedule-form').reset();
            }
            
            openModal('schedule-modal');
        }

        function openTrackModal() {
            closeModal('confirmation-modal');
            openModal('track-modal');
        }

        function switchClientAuthTab(tab) {
            const loginTab = document.getElementById('client-login-tab');
            const registerTab = document.getElementById('client-register-tab');
            const tabs = document.querySelectorAll('#client-login-modal .tab');
            
            tabs.forEach(t => t.classList.remove('active'));
            
            if (tab === 'login') {
                loginTab.classList.remove('hidden');
                registerTab.classList.add('hidden');
                tabs[0].classList.add('active');
            } else {
                loginTab.classList.add('hidden');
                registerTab.classList.remove('hidden');
                tabs[1].classList.add('active');
            }
        }

        // Função de Login Staff
        document.getElementById('login-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            const users = JSON.parse(localStorage.getItem('users'));
            const user = users.find(u => u.email === email && u.password === password && (u.role === 'tecnico' || u.role === 'gestor'));
            
            if (user) {
                currentUser = user;
                closeModal('login-modal');
                showDashboard(user.role);
            } else {
                alert('Email ou senha incorretos!');
            }
        });

        // Função de Login Cliente
        document.getElementById('client-login-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('client-login-email').value;
            const password = document.getElementById('client-login-password').value;
            
            const users = JSON.parse(localStorage.getItem('users'));
            const user = users.find(u => u.email === email && u.password === password && u.role === 'cliente');
            
            if (user) {
                currentUser = user;
                closeModal('client-login-modal');
                showDashboard('cliente');
            } else {
                alert('Email ou senha incorretos!');
            }
        });

        // Função de Cadastro Cliente
        document.getElementById('client-register-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('client-register-name').value;
            const email = document.getElementById('client-register-email').value;
            const phone = document.getElementById('client-register-phone').value;
            const birthdate = document.getElementById('client-register-birthdate').value;
            const password = document.getElementById('client-register-password').value;
            const passwordConfirm = document.getElementById('client-register-password-confirm').value;
            
            if (password !== passwordConfirm) {
                alert('As senhas não coincidem!');
                return;
            }
            
            const users = JSON.parse(localStorage.getItem('users'));
            
            // Verificar se email já existe
            if (users.find(u => u.email === email)) {
                alert('Este email já está cadastrado!');
                return;
            }
            
            // Criar novo usuário
            const newUser = {
                id: 'u' + Date.now(),
                email,
                password,
                name,
                phone,
                birthdate,
                role: 'cliente'
            };
            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            alert('Cadastro realizado com sucesso! Faça login para continuar.');
            switchClientAuthTab('login');
            document.getElementById('client-register-form').reset();
        });

        // Função de Logout
        function logout() {
            currentUser = null;
            document.getElementById('landing-page').style.display = 'block';
            document.getElementById('tech-dashboard').classList.remove('active');
            document.getElementById('manager-dashboard').classList.remove('active');
            document.getElementById('client-dashboard').classList.remove('active');
        }

        // Função para mostrar dashboard
        function showDashboard(role) {
            document.getElementById('landing-page').style.display = 'none';
            
            if (role === 'tecnico') {
                document.getElementById('tech-name').textContent = currentUser.name;
                document.getElementById('tech-dashboard').classList.add('active');
                loadTechDashboard();
            } else if (role === 'gestor') {
                document.getElementById('manager-name').textContent = currentUser.name;
                document.getElementById('manager-dashboard').classList.add('active');
                loadManagerDashboard();
            } else if (role === 'cliente') {
                document.getElementById('client-name').textContent = currentUser.name;
                document.getElementById('client-dashboard').classList.add('active');
                loadClientDashboard();
            }
        }

        // Carregar Dashboard do Cliente
        function loadClientDashboard() {
            const tickets = JSON.parse(localStorage.getItem('tickets'));
            const clientTickets = tickets.filter(t => t.clientEmail === currentUser.email);
            
            // Atualizar estatísticas
            document.getElementById('client-total').textContent = clientTickets.length;
            document.getElementById('client-pending').textContent = clientTickets.filter(t => t.status !== 'CONCLUIDO').length;
            document.getElementById('client-completed').textContent = clientTickets.filter(t => t.status === 'CONCLUIDO').length;
            
            // Listar chamados
            const tbody = document.getElementById('client-tickets-list');
            tbody.innerHTML = '';
            
            clientTickets.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(ticket => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><strong>${ticket.id}</strong></td>
                    <td>${ticket.model}</td>
                    <td><span class="status-badge status-${ticket.status.toLowerCase()}">${ticket.status}</span></td>
                    <td>${formatDate(ticket.date)}</td>
                    <td class="actions">
                        <button class="btn btn-sm btn-primary" onclick="viewClientTicketDetails('${ticket.id}')">Ver Detalhes</button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }

        // Ver detalhes do chamado (cliente)
        function viewClientTicketDetails(ticketId) {
            const tickets = JSON.parse(localStorage.getItem('tickets'));
            const ticket = tickets.find(t => t.id === ticketId);
            
            if (!ticket) return;
            
            const statusMap = {
                'RECEBIDO': 'Recebido',
                'AVALIADO': 'Avaliado',
                'ANALISE': 'Em Análise',
                'PROCESSO': 'Em Processo',
                'CONCLUIDO': 'Concluído'
            };
            
            let html = `
                <div style="margin-bottom: 1.5rem;">
                    <h3>Código: ${ticket.id}</h3>
                    <p><strong>Modelo:</strong> ${ticket.model}</p>
                    <p><strong>Status:</strong> <span class="status-badge status-${ticket.status.toLowerCase()}">${statusMap[ticket.status]}</span></p>
                    <p><strong>Data:</strong> ${formatDate(ticket.date)}</p>
                    <p><strong>Descrição:</strong> ${ticket.description}</p>
                </div>
            `;
            
            if (ticket.budget && ticket.budget.approved === false) {
                html += `
                    <div class="alert alert-info">
                        <h4>Orçamento Pendente</h4>
                        <p><strong>Descrição:</strong> ${ticket.budget.description}</p>
                        <p><strong>Peças:</strong> ${ticket.budget.parts || 'N/A'}</p>
                        <p><strong>Valor:</strong> R$ ${ticket.budget.value.toFixed(2)}</p>
                        <p><strong>Prazo:</strong> ${ticket.budget.deadline} dias</p>
                        <div style="margin-top: 1rem; display: flex; gap: 1rem;">
                            <button class="btn btn-success" onclick="approveBudget('${ticket.id}', true)">Aprovar</button>
                            <button class="btn btn-danger" onclick="approveBudget('${ticket.id}', false)">Recusar</button>
                        </div>
                    </div>
                `;
            } else if (ticket.budget && ticket.budget.approved) {
                html += `
                    <div class="alert alert-success">
                        <h4>Orçamento Aprovado</h4>
                        <p><strong>Valor:</strong> R$ ${ticket.budget.value.toFixed(2)}</p>
                        <p><strong>Prazo:</strong> ${ticket.budget.deadline} dias</p>
                    </div>
                `;
            }
            
            if (ticket.status === 'CONCLUIDO' && !ticket.rating) {
                html += `
                    <div style="margin-top: 1.5rem;">
                        <h4>Avaliar Serviço</h4>
                        <div style="display: flex; gap: 0.5rem; margin: 1rem 0;">
                            ${[1,2,3,4,5].map(star => `
                                <button onclick="rateService('${ticket.id}', ${star})" 
                                        style="font-size: 2rem; background: none; border: none; cursor: pointer;">
                                    ⭐
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
            } else if (ticket.rating) {
                html += `
                    <div class="alert alert-success">
                        <p><strong>Sua avaliação:</strong> ${'⭐'.repeat(ticket.rating)}</p>
                    </div>
                `;
            }
            
            html += `
                <div style="margin-top: 1.5rem;">
                    <h4>Histórico de Atualizações</h4>
                    <div style="max-height: 300px; overflow-y: auto;">
                        ${ticket.updates.map(u => `
                            <div style="padding: 0.75rem; border-left: 3px solid var(--primary); margin-bottom: 0.5rem; background: var(--light);">
                                <p style="margin: 0; font-size: 0.85rem; color: var(--gray);">${u.date}</p>
                                <p style="margin: 0; font-weight: 600;">${statusMap[u.status]}</p>
                                <p style="margin: 0;">${u.note}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            
            document.getElementById('ticket-details-content').innerHTML = html;
            openModal('ticket-details-modal');
        }

        // Aprovar/Recusar orçamento
        function approveBudget(ticketId, approved) {
            const tickets = JSON.parse(localStorage.getItem('tickets'));
            const ticket = tickets.find(t => t.id === ticketId);
            
            if (ticket && ticket.budget) {
                ticket.budget.approved = approved;
                
                if (approved) {
                    ticket.status = 'PROCESSO';
                    ticket.updates.push({
                        date: new Date().toLocaleString('pt-BR'),
                        status: 'PROCESSO',
                        note: 'Orçamento aprovado pelo cliente'
                    });
                    alert('Orçamento aprovado! O técnico iniciará o reparo.');
                } else {
                    ticket.status = 'AVALIADO';
                    ticket.budget = null;
                    ticket.updates.push({
                        date: new Date().toLocaleString('pt-BR'),
                        status: 'AVALIADO',
                        note: 'Orçamento recusado pelo cliente'
                    });
                    alert('Orçamento recusado. O técnico foi notificado.');
                }
                
                localStorage.setItem('tickets', JSON.stringify(tickets));
                closeModal('ticket-details-modal');
                loadClientDashboard();
            }
        }

        // Avaliar serviço
        function rateService(ticketId, rating) {
            const tickets = JSON.parse(localStorage.getItem('tickets'));
            const ticket = tickets.find(t => t.id === ticketId);
            
            if (ticket) {
                ticket.rating = rating;
                localStorage.setItem('tickets', JSON.stringify(tickets));
                alert(`Obrigado pela sua avaliação de ${rating} estrelas!`);
                closeModal('ticket-details-modal');
                loadClientDashboard();
            }
        }

        // Carregar Dashboard do Técnico
        function loadTechDashboard() {
            const tickets = JSON.parse(localStorage.getItem('tickets'));
            
            // Atualizar estatísticas
            const pending = tickets.filter(t => t.status === 'RECEBIDO' || !t.technicianId).length;
            const inProgress = tickets.filter(t => t.technicianId === currentUser.id && (t.status === 'AVALIADO' || t.status === 'ANALISE' || t.status === 'PROCESSO')).length;
            
            const today = new Date().toISOString().split('T')[0];
            const completedToday = tickets.filter(t => t.technicianId === currentUser.id && t.status === 'CONCLUIDO' && t.completedDate === today).length;
            
            document.getElementById('tech-pending').textContent = pending;
            document.getElementById('tech-progress').textContent = inProgress;
            document.getElementById('tech-completed').textContent = completedToday;
            
            renderTechTickets();
        }

        function renderTechTickets(searchTerm = '') {
            const tickets = JSON.parse(localStorage.getItem('tickets'));
            let filteredTickets = tickets;
            
            if (searchTerm) {
                filteredTickets = tickets.filter(t => 
                    t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    t.clientName.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }
            
            const tbody = document.getElementById('tech-tickets-list');
            tbody.innerHTML = '';
            
            filteredTickets.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(ticket => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><strong>${ticket.id}</strong></td>
                    <td>${ticket.clientName}</td>
                    <td>${ticket.model}</td>
                    <td><span class="status-badge status-${ticket.status.toLowerCase()}">${ticket.status}</span></td>
                    <td>${formatDate(ticket.date)}</td>
                    <td class="actions">
                        <button class="btn btn-sm btn-primary" onclick="viewTicketDetails('${ticket.id}')">Ver</button>
                        ${!ticket.budget ? `<button class="btn btn-sm btn-success" onclick="openBudgetModal('${ticket.id}')">Orçar</button>` : ''}
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }

        document.getElementById('tech-search').addEventListener('input', function(e) {
            renderTechTickets(e.target.value);
        });

        // Carregar Dashboard do Gestor
        function loadManagerDashboard() {
            const tickets = JSON.parse(localStorage.getItem('tickets'));
            
            // Estatísticas gerais
            document.getElementById('manager-total').textContent = tickets.length;
            document.getElementById('manager-pending').textContent = tickets.filter(t => t.status !== 'CONCLUIDO').length;
            
            // Calcular tempo médio
            const completed = tickets.filter(t => t.status === 'CONCLUIDO' && t.completedDate);
            let avgDays = 0;
            if (completed.length > 0) {
                const totalDays = completed.reduce((sum, t) => {
                    const start = new Date(t.date);
                    const end = new Date(t.completedDate);
                    const diff = (end - start) / (1000 * 60 * 60 * 24);
                    return sum + diff;
                }, 0);
                avgDays = (totalDays / completed.length).toFixed(1);
            }
            document.getElementById('manager-avgtime').textContent = avgDays;
            
            // Calcular satisfação
            const rated = tickets.filter(t => t.rating);
            let avgRating = 0;
            if (rated.length > 0) {
                const totalRating = rated.reduce((sum, t) => sum + t.rating, 0);
                avgRating = ((totalRating / rated.length / 5) * 100).toFixed(0);
            }
            document.getElementById('manager-satisfaction').textContent = avgRating + '%';
            
            renderManagerTickets();
            renderManagerHistory();
            renderManagerMetrics();
        }

        function renderManagerTickets(searchTerm = '') {
            const tickets = JSON.parse(localStorage.getItem('tickets'));
            const users = JSON.parse(localStorage.getItem('users'));
            
            let filteredTickets = tickets.filter(t => t.status !== 'CONCLUIDO');
            
            if (searchTerm) {
                filteredTickets = filteredTickets.filter(t => 
                    t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    t.clientName.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }
            
            const tbody = document.getElementById('manager-tickets-list');
            tbody.innerHTML = '';
            
            filteredTickets.sort((a, b) => new Date(a.date) - new Date(b.date)).forEach(ticket => {
                const tech = users.find(u => u.id === ticket.technicianId);
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><strong>${ticket.id}</strong></td>
                    <td>${ticket.clientName}</td>
                    <td>${ticket.model}</td>
                    <td><span class="status-badge status-${ticket.status.toLowerCase()}">${ticket.status}</span></td>
                    <td>${tech ? tech.name : 'Não atribuído'}</td>
                    <td>${formatDate(ticket.date)}</td>
                    <td class="actions">
                        <button class="btn btn-sm btn-primary" onclick="viewTicketDetails('${ticket.id}')">Ver</button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }

        function renderManagerHistory() {
            const tickets = JSON.parse(localStorage.getItem('tickets'));
            const users = JSON.parse(localStorage.getItem('users'));
            const completed = tickets.filter(t => t.status === 'CONCLUIDO');
            
            const tbody = document.getElementById('manager-history-list');
            tbody.innerHTML = '';
            
            completed.sort((a, b) => new Date(b.completedDate) - new Date(a.completedDate)).forEach(ticket => {
                const tech = users.find(u => u.id === ticket.technicianId);
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><strong>${ticket.id}</strong></td>
                    <td>${ticket.clientName}</td>
                    <td>${ticket.model}</td>
                    <td>${tech ? tech.name : 'N/A'}</td>
                    <td>${ticket.budget ? 'R$ ' + ticket.budget.value.toFixed(2) : 'N/A'}</td>
                    <td>${ticket.rating ? '⭐'.repeat(ticket.rating) : 'Não avaliado'}</td>
                    <td>${formatDate(ticket.completedDate)}</td>
                `;
                tbody.appendChild(tr);
            });
        }

        function renderManagerMetrics() {
            const tickets = JSON.parse(localStorage.getItem('tickets'));
            const users = JSON.parse(localStorage.getItem('users'));
            
            // Métricas por status
            const statusCounts = {
                'RECEBIDO': 0,
                'AVALIADO': 0,
                'ANALISE': 0,
                'PROCESSO': 0,
                'CONCLUIDO': 0
            };
            
            tickets.forEach(t => {
                statusCounts[t.status]++;
            });
            
            let statusHTML = '';
            for (let status in statusCounts) {
                statusHTML += `
                    <div style="display: flex; justify-content: space-between; padding: 0.5rem; border-bottom: 1px solid var(--border);">
                        <span>${status}</span>
                        <strong>${statusCounts[status]}</strong>
                    </div>
                `;
            }
            document.getElementById('metrics-status').innerHTML = statusHTML;
            
            // Métricas por técnico
            const techs = users.filter(u => u.role === 'tecnico');
            let techHTML = '';
            
            techs.forEach(tech => {
                const techTickets = tickets.filter(t => t.technicianId === tech.id);
                const completed = techTickets.filter(t => t.status === 'CONCLUIDO');
                techHTML += `
                    <div style="margin-bottom: 1rem; padding: 0.5rem; border: 1px solid var(--border); border-radius: 5px;">
                        <h4>${tech.name}</h4>
                        <p>Total de Chamados: <strong>${techTickets.length}</strong></p>
                        <p>Concluídos: <strong>${completed.length}</strong></p>
                    </div>
                `;
            });
            document.getElementById('metrics-tech').innerHTML = techHTML;
        }

        function formatDate(dateString) {
            const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
            return new Date(dateString).toLocaleDateString(undefined, options);
        }
        // Inicialização
        initializeData();