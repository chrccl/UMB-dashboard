import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import ConversationModal from './ConversationModal';
import PatientRecordModal from './PatientRecordModal';
import Toast from './Toast';
import { Lock, User, Eye, EyeOff, Clock } from "lucide-react";
import Navigation from './Navigation';

// Credenziali hardcoded (in produzione dovresti usare un sistema più sicuro)
const VALID_CREDENTIALS = {
  username: 'urbanmedicalbeauty',
  password: '***'
};

// Durata del login in millisecondi (12 ore)
const LOGIN_DURATION = 12 * 60 * 60 * 1000;

const LoginForm = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    setIsLoading(true);
    setError('');

    // Simula un piccolo delay per UX
    setTimeout(() => {
      if (username === VALID_CREDENTIALS.username && password === VALID_CREDENTIALS.password) {
        // Salva il login con timestamp
        const loginData = {
          timestamp: Date.now(),
          username: username
        };
        localStorage.setItem('urbanmedical_login', JSON.stringify(loginData));
        onLogin(true);
      } else {
        setError('Credenziali non valide. Riprova.');
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f8f9fa',
      padding: '1rem'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '400px'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '2rem'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            backgroundColor: '#007bff',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem auto'
          }}>
            <Lock size={32} color="white" />
          </div>
          <h2 style={{ 
            margin: 0, 
            color: '#333',
            fontSize: '1.5rem',
            fontWeight: '600'
          }}>
            Urban Medical Beauty
          </h2>
          <p style={{ 
            margin: '0.5rem 0 0 0', 
            color: '#666',
            fontSize: '0.9rem'
          }}>
            Accedi per continuare
          </p>
        </div>

        <div>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: '#333',
              fontSize: '0.9rem',
              fontWeight: '500'
            }}>
              Username
            </label>
            <div style={{ position: 'relative' }}>
              <User 
                size={18} 
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#666'
                }}
              />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 12px 12px 40px',
                  border: '2px solid #e9ecef',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  transition: 'border-color 0.3s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#007bff'}
                onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: '#333',
              fontSize: '0.9rem',
              fontWeight: '500'
            }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock 
                size={18} 
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#666'
                }}
              />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 40px 12px 40px',
                  border: '2px solid #e9ecef',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  transition: 'border-color 0.3s',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#007bff'}
                onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                placeholder="Inserisci password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '0',
                  color: '#666'
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <div style={{
              backgroundColor: '#f8d7da',
              color: '#721c24',
              padding: '0.75rem',
              borderRadius: '6px',
              marginBottom: '1.5rem',
              fontSize: '0.9rem',
              textAlign: 'center'
            }}>
              {error}
            </div>
          )}

          <button
            disabled={isLoading}
            onClick={handleSubmit}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: isLoading ? '#6c757d' : '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.3s'
            }}
          >
            {isLoading ? 'Accesso in corso...' : 'Accedi'}
          </button>
        </div>

        <div style={{
          textAlign: 'center',
          marginTop: '1.5rem',
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <p style={{ 
            margin: 0, 
            fontSize: '0.8rem', 
            color: '#666'
          }}>
            <Clock size={14} style={{ marginRight: '4px', verticalAlign: 'text-bottom' }} />
            La sessione durerà 12 ore dall'accesso
          </p>
        </div>
      </div>
    </div>
  );
};

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const [conversations, setConversations] = useState([]);
  const [filteredConversations, setFilteredConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentTab, setCurrentTab] = useState('unread');
  const [filters, setFilters] = useState({ interest: '', search: '' });
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [selectedPatientRecord, setSelectedPatientRecord] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Load conversations from backend
  useEffect(() => {
    fetchConversations();
  }, []);

  // Apply filters when data or filters change
  useEffect(() => {
    applyFilters();
  }, [conversations, currentTab, filters]);

  const fetchConversations = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/umb/api/conversations');
      const processedData = response.data.map(conv => ({
        ...conv,
        isRead: conv.contactedDate != null,
        interestLevel: determineInterestLevel(conv),
        lastMessage: getLastUserMessage(conv.messages)
      }));
      setConversations(processedData);
      setError(null);
    } catch (err) {
      console.error('Error fetching conversations:', err);
      setError('Failed to load conversations. Please check if the backend is running.');
      setConversations(getMockData()); // fallback
    } finally {
      setLoading(false);
    }
  };

  const determineInterestLevel = (conversation) => {
    const messages = conversation.messages || [];
    const userMessages = messages.filter(m => m.role === 'user');
    if (userMessages.length > 8) return 'alto';
    if (userMessages.length > 4) return 'medio';
    return 'basso';
  };

  const getLastUserMessage = (messages) => {
    const userMessages = messages.filter(m => m.role === 'user');
    return userMessages.length > 0 ? userMessages[userMessages.length - 1].text : 'No messages';
  };

  const applyFilters = () => {
    let filtered = conversations.filter(conv => {
      if (currentTab === 'unread' && conv.isRead) return false;
      if (currentTab === 'read' && !conv.isRead) return false;
      if (filters.interest && conv.interestLevel !== filters.interest) return false;
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        const searchableText = `${conv.user?.fullName || ''} ${conv.user?.mobilePhone || ''} ${formatDate(conv.createdAt)}`.toLowerCase();
        if (!searchableText.includes(searchTerm)) return false;
      }
      return true;
    });
    setFilteredConversations(filtered);
  };

  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('it-IT');

  const showToast = (message, type = 'info') => {
    const id = Date.now();
    const toast = { id, message, type };
    setToasts(prev => [...prev, toast]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const markAsContacted = async (conversationId) => {
    try {
      await axios.patch(`/umb/api/conversations/${conversationId}/mark-contacted`);
      await fetchConversations();
      showToast('Contatto segnalato come contattato', 'success');
    } catch {
      showToast('Errore nell\'aggiornamento', 'error');
    }
  };

  const markAsUnread = async (conversationId) => {
    try {
      await axios.patch(`/umb/api/conversations/${conversationId}/mark-unread`);
      await fetchConversations();
      showToast('Contatto riportato tra i nuovi', 'info');
    } catch {
      showToast('Errore nell\'aggiornamento', 'error');
    }
  };

  const deleteConversation = async (conversationId) => {
    if (!window.confirm('Sei sicuro di voler eliminare questa conversazione?')) return;
    try {
      await axios.delete(`/umb/api/conversations/${conversationId}`);
      await fetchConversations();
      showToast('Conversazione eliminata', 'success');
    } catch {
      showToast('Errore nell\'eliminazione', 'error');
    }
  };

  const viewConversation = (conversation) => setSelectedConversation(conversation);

  const viewPatientRecord = async (conversationId) => {
    try {
      const response = await axios.get(`/umb/api/patient-records/conversation/${conversationId}`);
      setSelectedPatientRecord(response.data);
    } catch {
      showToast('Errore nel caricamento del riassunto', 'error');
    }
  };

  // Stats
  const totalContacts = conversations.length;
  const highInterest = conversations.filter(c => c.interestLevel === 'alto').length;
  const mediumInterest = conversations.filter(c => c.interestLevel === 'medio').length;
  const lowInterest = conversations.filter(c => c.interestLevel === 'basso').length;
  const unreadCount = conversations.filter(c => !c.isRead).length;
  const readCount = conversations.filter(c => c.isRead).length;

  // Chart
  const chartData = {
    labels: ['Alto Interesse', 'Medio Interesse', 'Basso Interesse'],
    datasets: [{
      data: [highInterest, mediumInterest, lowInterest],
      backgroundColor: ['#28a745', '#ffc107', '#dc3545'],
      borderWidth: 3,
      borderColor: '#fff'
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { padding: 20, usePointStyle: true, font: { size: 14 } }
      }
    }
  };

  const getMockData = () => [
    {
      id: 1,
      user: { fullName: "Marco Rossi", mobilePhone: "+39 335 1234567" },
      createdAt: "2025-08-05T10:00:00",
      contactedDate: null,
      messages: [
        { role: "bot", text: "Ciao! Come posso aiutarti?" },
        { role: "user", text: "Sono interessato a una consulenza per liposuzione" },
        { role: "bot", text: "Perfetto! Raccogliamo alcune informazioni..." },
        { role: "user", text: "Vorrei fissare un appuntamento" }
      ]
    }
  ];

  if (loading) {
    return (
      <div className="container">
        <header className="header">
          <h1>Report Contatti Clienti</h1>
          <p>Caricamento in corso...</p>
        </header>
        <main className="main-content">
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div className="loading-spinner"></div>
            <p>Caricamento dati...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="container">
      <Navigation />
      <header className="header">
        <h1>Report Contatti Clienti</h1>
        <p>Dashboard interna per la segreteria — analisi e gestione dei contatti provenienti dal chatbot WhatsApp</p>
      </header>

      <main className="main-content">
        {/* Error Banner */}
        {error && (
          <div style={{
            background: '#f8d7da',
            color: '#721c24',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1rem',
            border: '1px solid #f5c6cb'
          }}>
            {error}
            <button onClick={fetchConversations} style={{ marginLeft: '1rem', padding: '0.25rem 0.5rem' }}>
              Riprova
            </button>
          </div>
        )}

        {/* Filters */}
        <section className="filters-section">
          <div className="filters-grid">
            <div className="filter-group">
              <label htmlFor="interesse-filter">Livello di Interesse</label>
              <select
                id="interesse-filter"
                className="filter-input"
                value={filters.interest}
                onChange={(e) => setFilters(prev => ({ ...prev, interest: e.target.value }))}
              >
                <option value="">Tutti i livelli</option>
                <option value="alto">Alto interesse</option>
                <option value="medio">Medio interesse</option>
                <option value="basso">Basso interesse</option>
              </select>
            </div>
            <div className="filter-group">
              <label htmlFor="search-input">Ricerca</label>
              <input
                type="text"
                id="search-input"
                className="filter-input"
                placeholder="Nome, telefono o data..."
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              />
            </div>
          </div>
        </section>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card"><div className="stat-number">{totalContacts}</div><div className="stat-label">Contatti Totali</div></div>
          <div className="stat-card"><div className="stat-number">{highInterest}</div><div className="stat-label">Alto Interesse</div></div>
          <div className="stat-card"><div className="stat-number">{mediumInterest}</div><div className="stat-label">Medio Interesse</div></div>
          <div className="stat-card"><div className="stat-number">{lowInterest}</div><div className="stat-label">Basso Interesse</div></div>
        </div>

        {/* Chart */}
        <div className="chart-container">
          <h3 style={{ marginBottom: '1rem', color: '#2c3e50' }}>Distribuzione Livelli di Interesse</h3>
          <div style={{ height: '300px', position: 'relative' }}>
            <Doughnut data={chartData} options={chartOptions} />
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs-container">
          <div className="tabs">
            <button className={`tab-btn ${currentTab === 'unread' ? 'active' : ''}`} onClick={() => setCurrentTab('unread')}>
              Nuovi Contatti <span className="count-badge">{unreadCount}</span>
            </button>
            <button className={`tab-btn ${currentTab === 'read' ? 'active' : ''}`} onClick={() => setCurrentTab('read')}>
              Già Contattati <span className="count-badge">{readCount}</span>
            </button>
          </div>
        </div>

        {/* Contacts */}
        <section className="contacts-section">
          <div className="section-header"><h3>Elenco Contatti</h3></div>
          <div id="contacts-list">
            {filteredConversations.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
                Nessun contatto trovato con i filtri selezionati.
              </div>
            ) : (
              filteredConversations.map(conversation => (
                <div key={conversation.id} className="contact-card">
                  <div className="contact-header">
                    <div className="contact-info">
                      <div className="contact-name">
                        {conversation.user?.fullName || 'Nome non disponibile'}
                        {conversation.isRead && <span className="read-indicator" title="Già contattato">✓</span>}
                      </div>
                      <div className="contact-phone">{conversation.user?.mobilePhone}</div>
                      <div className="contact-date">
                        Primo contatto: {formatDate(conversation.createdAt)}
                        {conversation.contactedDate && <> <br />Contattato: {formatDate(conversation.contactedDate)}</>}
                      </div>
                    </div>
                    <div className="contact-actions">
                      <span className={`interest-badge interest-${conversation.interestLevel}`}>
                        {conversation.interestLevel === 'alto' ? 'Alto' :
                          conversation.interestLevel === 'medio' ? 'Medio' : 'Basso'} Interesse
                      </span>
                    </div>
                  </div>
                  <div className="contact-message">
                    <strong>Ultimo messaggio:</strong> "{conversation.lastMessage}"
                  </div>
                  <div className="contact-actions">
                    <button className="btn btn-primary" onClick={() => viewConversation(conversation)}>Storico Chat</button>
                    <button className="btn btn-warning" onClick={() => viewPatientRecord(conversation.id)}>Riassunto AI</button>
                    {conversation.isRead ? (
                      <button className="btn btn-info" onClick={() => markAsUnread(conversation.id)}>Segna come non letto</button>
                    ) : (
                      <button className="btn btn-success" onClick={() => markAsContacted(conversation.id)}>Segnala come contattato</button>
                    )}
                    <button className="btn btn-danger" onClick={() => deleteConversation(conversation.id)}>Elimina</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      {/* Modals */}
      {selectedConversation && <ConversationModal conversation={selectedConversation} onClose={() => setSelectedConversation(null)} />}
      {selectedPatientRecord && <PatientRecordModal patientRecord={selectedPatientRecord} onClose={() => setSelectedPatientRecord(null)} />}

      {/* Toasts */}
      <div className="toast-container">
        {toasts.map(toast => <Toast key={toast.id} message={toast.message} type={toast.type} />)}
      </div>
    </div>
  );
};

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Verifica login all'avvio
  useEffect(() => {
    const checkAuth = () => {
      const loginData = localStorage.getItem('urbanmedical_login');
      if (loginData) {
        try {
          const parsedData = JSON.parse(loginData);
          const now = Date.now();
          const timeElapsed = now - parsedData.timestamp;
          
          if (timeElapsed < LOGIN_DURATION) {
            setIsAuthenticated(true);
          } else {
            // Login scaduto, rimuovi i dati
            localStorage.removeItem('urbanmedical_login');
          }
        } catch (error) {
          // Dati corrotti, rimuovi
          localStorage.removeItem('urbanmedical_login');
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const handleLogin = (success) => {
    if (success) {
      setIsAuthenticated(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('urbanmedical_login');
    setIsAuthenticated(false);
  };

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #007bff',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem auto'
          }} />
          <p style={{ color: '#666' }}>Caricamento...</p>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return <Dashboard onLogout={handleLogout} />;
};

export default App;
