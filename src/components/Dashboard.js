import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { Lock, User, Eye, EyeOff, Clock, MessageCircle, CheckCircle, Info, AlertCircle, FileText, Brain } from "lucide-react";
import ExcelExportButton from './ExcelExportButton';

ChartJS.register(ArcElement, Tooltip, Legend);

// Credenziali hardcoded
const VALID_CREDENTIALS = {
  username: 'urbanmedicalbeauty',
  password: ''
};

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

// Mapping servizi
const SERVICE_INFO = {
  STRETCHMARKS: {
    label: 'Smagliature',
    color: '#e74c3c',
    bgColor: '#fadbd8',
    icon: '🌟'
  },
  LONGEVITY: {
    label: 'Longevity',
    color: '#3498db',
    bgColor: '#d6eaf8',
    icon: '⚡'
  },
  MICROLIPOSUCTION: {
    label: 'Microliposuzione',
    color: '#f39c12',
    bgColor: '#fdebd0',
    icon: '💪'
  }
};

// Toast Component
const Toast = ({ message, type = 'info' }) => {
  const getIcon = () => {
    switch (type) {
      case 'success': return <CheckCircle size={20} />;
      case 'error': return <AlertCircle size={20} />;
      default: return <Info size={20} />;
    }
  };

  const getIconColor = () => {
    switch (type) {
      case 'success': return '#28a745';
      case 'error': return '#dc3545';
      default: return '#17a2b8';
    }
  };

  return (
    <div style={{
      background: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      boxShadow: '0 5px 15px rgba(0, 0, 0, 0.15)',
      marginTop: '0.75rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      animation: 'slideIn 0.3s ease',
      borderLeft: `4px solid ${getIconColor()}`
    }}>
      <div style={{ color: getIconColor() }}>{getIcon()}</div>
      <div>{message}</div>
    </div>
  );
};

// Service Badge Component
const ServiceBadge = ({ issue }) => {
  if (!issue || !SERVICE_INFO[issue]) return null;

  const info = SERVICE_INFO[issue];
  return (
    <span style={{
      padding: '0.4rem 0.8rem',
      borderRadius: '20px',
      fontSize: '0.8rem',
      fontWeight: '600',
      background: info.bgColor,
      color: info.color,
      border: `1px solid ${info.color}`,
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.3rem'
    }}>
      <span>{info.icon}</span>
      <span>{info.label}</span>
    </span>
  );
};

// Conversation Modal
const ConversationModal = ({ conversation, onClose }) => {
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0, 0, 0, 0.8)',
      zIndex: 1000,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px'
    }} onClick={handleOverlayClick}>
      <div style={{
        background: 'white',
        borderRadius: '12px',
        width: '100%',
        maxWidth: '600px',
        maxHeight: '80vh',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
      }}>
        <div style={{
          background: '#667eea',
          color: 'white',
          padding: '20px',
          fontSize: '1.2em',
          fontWeight: '600',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageCircle size={20} />
            Conversazione con {conversation.user?.fullName || 'Utente'}
          </span>
          <button onClick={onClose} style={{
            background: 'transparent',
            border: 'none',
            color: 'white',
            fontSize: '1.5em',
            cursor: 'pointer',
            padding: 0,
            width: '30px',
            height: '30px'
          }}>×</button>
        </div>

        <div style={{
          padding: '20px',
          maxHeight: '60vh',
          overflowY: 'auto'
        }}>
          {conversation.messages && conversation.messages.length > 0 ? (
            conversation.messages.map((message, index) => (
              <div key={index} style={{
                margin: '10px 0',
                padding: '12px 16px',
                borderRadius: '12px',
                maxWidth: '80%',
                background: message.role === 'bot' ? '#e3f2fd' : '#667eea',
                color: message.role === 'bot' ? '#0d47a1' : 'white',
                marginLeft: message.role === 'user' ? 'auto' : '0',
                marginRight: message.role === 'bot' ? 'auto' : '0'
              }}>
                <div style={{ fontWeight: '600', marginBottom: '4px' }}>
                  {message.role === 'bot' ? '🤖 ChatBot' : `👤 ${conversation.user?.fullName || 'Utente'}`}
                </div>
                <div>{message.text}</div>
                {message.timestamp && (
                  <div style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '4px' }}>
                    {new Date(message.timestamp).toLocaleString('it-IT')}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>
              Nessun messaggio disponibile
            </div>
          )}
        </div>

        <div style={{
          padding: '15px 20px',
          background: '#f8f9fa',
          borderTop: '1px solid #e9ecef',
          textAlign: 'center'
        }}>
          <button onClick={onClose} style={{
            background: '#667eea',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '500'
          }}>Chiudi</button>
        </div>
      </div>
    </div>
  );
};

// Patient Record Modal - Enhanced with service-specific fields
const PatientRecordModal = ({ patientRecord, onClose }) => {
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const renderField = (label, value) => {
    if (!value || value.trim() === '') return null;
    return (
      <div style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'flex-start' }}>
        <div style={{ fontWeight: '600', color: '#555', marginRight: '0.5rem', minWidth: '140px' }}>
          {label}:
        </div>
        <div style={{ color: '#333', flex: 1 }}>{value}</div>
      </div>
    );
  };

  const renderCommonFields = () => (
    <>
      {renderField('Obiettivo Principale', patientRecord.mainGoal)}
      {renderField('Budget Stimato', patientRecord.estimatedBudget)}
      {renderField('Urgenza', patientRecord.urgency)}
      {renderField('Note Aggiuntive', patientRecord.otherNotes)}
    </>
  );

  const renderStretchmarksFields = () => (
    <>
      {renderField('Durata del Problema', patientRecord.duration)}
      {renderField('Localizzazione', patientRecord.locations)}
      {renderField('Colore', patientRecord.color)}
      {renderField('Evento Scatenante', patientRecord.triggeringEvent)}
      {renderField('Cambiamenti di Peso', patientRecord.weightChanges)}
      {renderField('Trattamenti Precedenti', patientRecord.pastTreatments)}
      {renderField('Risultati Trattamenti', patientRecord.treatmentResults)}
      {renderField('Descrizione Dieta', patientRecord.dietDescription)}
      {renderField('Attività Fisica', patientRecord.physicalActivity)}
      {renderField('Carenze Conosciute', patientRecord.knownDeficiencies)}
      {renderField('Farmaci', patientRecord.medications)}
      {renderField('Fumo/Alcol', patientRecord.smokingDrinking)}
    </>
  );

  const renderLongevityFields = () => (
    <>
      {renderField('Città', patientRecord.city)}
      {renderField('Stile di Vita', patientRecord.lifestyle)}
      {renderField('Condizioni Mediche', patientRecord.medicalConditions)}
      {renderField('Problema Principale', patientRecord.mainProblem)}
    </>
  );

  const renderMicroliposuctionFields = () => (
    <>
      {renderField('Zone da Trattare', patientRecord.treatmentAreas)}
      {renderField('Altezza', patientRecord.height ? `${patientRecord.height} cm` : '')}
      {renderField('Peso', patientRecord.weight ? `${patientRecord.weight} kg` : '')}
      {renderField('Peso Stabile', patientRecord.weightStable)}
      {renderField('Allergie', patientRecord.allergies)}
      {renderField('Coagulazione', patientRecord.bloodCoagulation)}
      {renderField('Condizioni Preesistenti', patientRecord.preexistingConditions)}
      {renderField('Foto Inviate', patientRecord.photosSent)}
    </>
  );

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0, 0, 0, 0.8)',
      zIndex: 1000,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px'
    }} onClick={handleOverlayClick}>
      <div style={{
        background: 'white',
        borderRadius: '12px',
        width: '100%',
        maxWidth: '600px',
        maxHeight: '80vh',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
      }}>
        <div style={{
          background: '#667eea',
          color: 'white',
          padding: '20px',
          fontSize: '1.2em',
          fontWeight: '600',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Brain size={20} />
            Riassunto AI - Informazioni Paziente
          </span>
          <button onClick={onClose} style={{
            background: 'transparent',
            border: 'none',
            color: 'white',
            fontSize: '1.5em',
            cursor: 'pointer',
            padding: 0
          }}>×</button>
        </div>

        <div style={{
          padding: '20px',
          maxHeight: '60vh',
          overflowY: 'auto'
        }}>
          {patientRecord ? (
            <div style={{
              background: '#f8f9fa',
              borderRadius: '8px',
              padding: '1rem',
              borderLeft: '4px solid #28a745'
            }}>
              <div style={{
                fontWeight: '600',
                color: '#28a745',
                marginBottom: '1rem',
                fontSize: '1.1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <FileText size={16} />
                Informazioni raccolte dall'AI
              </div>

              {/* Service Badge */}
              {patientRecord.issue && (
                <div style={{ marginBottom: '1rem' }}>
                  <ServiceBadge issue={patientRecord.issue} />
                </div>
              )}

              {/* Interest Level */}
              {patientRecord.interestLevel && (
                <div style={{
                  marginBottom: '1rem',
                  padding: '0.75rem',
                  background: patientRecord.interestLevel.toLowerCase().includes('alto') ? '#d4edda' :
                    patientRecord.interestLevel.toLowerCase().includes('medio') ? '#fff3cd' : '#f8d7da',
                  border: `2px solid ${patientRecord.interestLevel.toLowerCase().includes('alto') ? '#28a745' :
                    patientRecord.interestLevel.toLowerCase().includes('medio') ? '#ffc107' : '#dc3545'}`,
                  borderRadius: '8px',
                  color: patientRecord.interestLevel.toLowerCase().includes('alto') ? '#155724' :
                    patientRecord.interestLevel.toLowerCase().includes('medio') ? '#856404' : '#721c24'
                }}>
                  <strong>Livello di Interesse: {patientRecord.interestLevel}</strong>
                </div>
              )}

              {/* Common Fields */}
              {renderCommonFields()}

              {/* Service-specific Fields */}
              {patientRecord.issue === 'STRETCHMARKS' && renderStretchmarksFields()}
              {patientRecord.issue === 'LONGEVITY' && renderLongevityFields()}
              {patientRecord.issue === 'MICROLIPOSUCTION' && renderMicroliposuctionFields()}

              {/* Consultation Info */}
              {patientRecord.consultationRequested && (
                <div style={{
                  marginTop: '1rem',
                  padding: '0.75rem',
                  background: patientRecord.consultationRequested.toLowerCase() === 'sì' ||
                    patientRecord.consultationRequested.toLowerCase() === 'si' ? '#d4edda' : '#f8d7da',
                  border: `1px solid ${patientRecord.consultationRequested.toLowerCase() === 'sì' ||
                    patientRecord.consultationRequested.toLowerCase() === 'si' ? '#c3e6cb' : '#f5c6cb'}`,
                  borderRadius: '6px'
                }}>
                  <strong>Richiesta Consulenza:</strong> {patientRecord.consultationRequested}
                </div>
              )}

              {patientRecord.preferredContactTime && (
                <div style={{
                  marginTop: '1rem',
                  padding: '0.75rem',
                  background: '#e3f2fd',
                  border: '1px solid #90caf9',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <Clock size={16} style={{ color: '#1976d2' }} />
                  <div>
                    <strong style={{ color: '#1976d2' }}>Orario Preferito:</strong>
                    <div style={{ marginTop: '4px', fontSize: '0.95rem' }}>
                      {patientRecord.preferredContactTime}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>
              <Brain size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <p>Nessun riassunto AI disponibile per questa conversazione.</p>
            </div>
          )}
        </div>

        <div style={{
          padding: '15px 20px',
          background: '#f8f9fa',
          borderTop: '1px solid #e9ecef',
          textAlign: 'center'
        }}>
          <button onClick={onClose} style={{
            background: '#667eea',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '500'
          }}>Chiudi</button>
        </div>
      </div>
    </div>
  );
};

// Main Dashboard Component
const Dashboard = () => {
  const [conversations, setConversations] = useState([]);
  const [filteredConversations, setFilteredConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentTab, setCurrentTab] = useState('unread');
  const [filters, setFilters] = useState({ interest: '', search: '', service: '' });
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [selectedPatientRecord, setSelectedPatientRecord] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [patientRecords, setPatientRecords] = useState({});

  useEffect(() => {
    fetchConversations();
    fetchAllPatientRecords();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [conversations, currentTab, filters, patientRecords]);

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
      setError('Failed to load conversations.');
    } finally {
      setLoading(false);
    }
  };

  const fetchAllPatientRecords = async () => {
    try {
      const response = await axios.get('/umb/api/patient-records');
      const recordsMap = {};
      response.data.forEach(record => {
        if (record.patient?.mobilePhone) {
          recordsMap[record.patient.mobilePhone] = record;
        }
      });
      setPatientRecords(recordsMap);
    } catch (err) {
      console.error('Error fetching patient records:', err);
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

  const getServiceForConversation = (conv) => {
    const phoneNumber = conv.user?.mobilePhone;
    if (phoneNumber && patientRecords[phoneNumber]) {
      return patientRecords[phoneNumber].issue;
    }
    return null;
  };

  const applyFilters = () => {
    let filtered = conversations.filter(conv => {
      if (currentTab === 'unread' && conv.isRead) return false;
      if (currentTab === 'read' && !conv.isRead) return false;
      if (filters.interest && conv.interestLevel !== filters.interest) return false;

      // Service filter
      if (filters.service) {
        const convService = getServiceForConversation(conv);
        if (convService !== filters.service) return false;
      }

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
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const markAsContacted = async (conversationId) => {
    try {
      await axios.patch(`/umb/api/conversations/${conversationId}/mark-contacted`);
      await fetchConversations();
      await fetchAllPatientRecords();
      showToast('Contatto segnalato come contattato', 'success');
    } catch {
      showToast('Errore nell\'aggiornamento', 'error');
    }
  };

  const markAsUnread = async (conversationId) => {
    try {
      await axios.patch(`/umb/api/conversations/${conversationId}/mark-unread`);
      await fetchConversations();
      await fetchAllPatientRecords();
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
      await fetchAllPatientRecords();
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

  // Stats by service
  const totalContacts = conversations.length;
  const highInterest = conversations.filter(c => c.interestLevel === 'alto').length;
  const mediumInterest = conversations.filter(c => c.interestLevel === 'medio').length;
  const lowInterest = conversations.filter(c => c.interestLevel === 'basso').length;
  const unreadCount = conversations.filter(c => !c.isRead).length;
  const readCount = conversations.filter(c => c.isRead).length;

  const serviceStats = {
    STRETCHMARKS: conversations.filter(c => getServiceForConversation(c) === 'STRETCHMARKS').length,
    LONGEVITY: conversations.filter(c => getServiceForConversation(c) === 'LONGEVITY').length,
    MICROLIPOSUCTION: conversations.filter(c => getServiceForConversation(c) === 'MICROLIPOSUCTION').length
  };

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

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <p style={{ marginTop: '1rem', color: '#666' }}>Caricamento dati...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ margin: 0, fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh' }}>
      <div style={{ margin: '0 auto', background: 'white', minHeight: '100vh', boxShadow: '0 0 30px rgba(0, 0, 0, 0.1)' }}>
        <header style={{ background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)', color: 'white', padding: '2rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Report Contatti Clienti</h1>
          <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>Dashboard interna per la segreteria — analisi e gestione dei contatti provenienti dal chatbot WhatsApp</p>
        </header>

        <main style={{ padding: '2rem' }}>
          {error && (
            <div style={{ background: '#f8d7da', color: '#721c24', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', border: '1px solid #f5c6cb' }}>
              {error}
              <button onClick={fetchConversations} style={{ marginLeft: '1rem', padding: '0.25rem 0.5rem' }}>Riprova</button>
            </div>
          )}

          {/* Filters */}
          <section style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontWeight: '600', color: '#555', fontSize: '0.9rem' }}>Livello di Interesse</label>
                <select value={filters.interest} onChange={(e) => setFilters(prev => ({ ...prev, interest: e.target.value }))} style={{
                  padding: '0.75rem',
                  border: '2px solid #e9ecef',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}>
                  <option value="">Tutti i livelli</option>
                  <option value="alto">Alto interesse</option>
                  <option value="medio">Medio interesse</option>
                  <option value="basso">Basso interesse</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontWeight: '600', color: '#555', fontSize: '0.9rem' }}>Tipo di Servizio</label>
                <select value={filters.service} onChange={(e) => setFilters(prev => ({ ...prev, service: e.target.value }))} style={{
                  padding: '0.75rem',
                  border: '2px solid #e9ecef',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}>
                  <option value="">Tutti i servizi</option>
                  <option value="STRETCHMARKS">🌟 Smagliature</option>
                  <option value="LONGEVITY">⚡ Longevity</option>
                  <option value="MICROLIPOSUCTION">💪 Microliposuzione</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontWeight: '600', color: '#555', fontSize: '0.9rem' }}>Ricerca</label>
                <input type="text" placeholder="Nome, telefono o data..." value={filters.search} onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))} style={{
                  padding: '0.75rem',
                  border: '2px solid #e9ecef',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontWeight: '600', color: '#555', fontSize: '0.9rem' }}>Esporta Dati</label>
                <ExcelExportButton
                  conversations={conversations}
                  patientRecords={patientRecords}
                />
              </div>
            </div>
          </section>

          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2c3e50', marginBottom: '0.5rem' }}>{totalContacts}</div>
              <div style={{ color: '#666', fontSize: '0.9rem' }}>Contatti Totali</div>
            </div>
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2c3e50', marginBottom: '0.5rem' }}>{highInterest}</div>
              <div style={{ color: '#666', fontSize: '0.9rem' }}>Alto Interesse</div>
            </div>
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2c3e50', marginBottom: '0.5rem' }}>{mediumInterest}</div>
              <div style={{ color: '#666', fontSize: '0.9rem' }}>Medio Interesse</div>
            </div>
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2c3e50', marginBottom: '0.5rem' }}>{lowInterest}</div>
              <div style={{ color: '#666', fontSize: '0.9rem' }}>Basso Interesse</div>
            </div>
          </div>

          {/* Service Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)', textAlign: 'center', borderTop: '4px solid #e74c3c' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e74c3c', marginBottom: '0.5rem' }}>{serviceStats.STRETCHMARKS}</div>
              <div style={{ color: '#666', fontSize: '0.9rem' }}>🌟 Smagliature</div>
            </div>
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)', textAlign: 'center', borderTop: '4px solid #3498db' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3498db', marginBottom: '0.5rem' }}>{serviceStats.LONGEVITY}</div>
              <div style={{ color: '#666', fontSize: '0.9rem' }}>⚡ Longevity</div>
            </div>
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)', textAlign: 'center', borderTop: '4px solid #f39c12' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f39c12', marginBottom: '0.5rem' }}>{serviceStats.MICROLIPOSUCTION}</div>
              <div style={{ color: '#666', fontSize: '0.9rem' }}>💪 Microliposuzione</div>
            </div>
          </div>

          {/* Chart */}
          <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)', marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', color: '#2c3e50' }}>Distribuzione Livelli di Interesse</h3>
            <div style={{ height: '300px', position: 'relative' }}>
              <Doughnut data={chartData} options={chartOptions} />
            </div>
          </div>

          {/* Tabs */}
          <div style={{ background: '#f8f9fa', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', borderBottom: '1px solid #e9ecef' }}>
              <button onClick={() => setCurrentTab('unread')} style={{
                flex: 1,
                padding: '1.2rem',
                background: 'transparent',
                border: 'none',
                borderBottom: currentTab === 'unread' ? '3px solid #667eea' : '3px solid transparent',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                color: currentTab === 'unread' ? '#667eea' : '#666',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                Nuovi Contatti
                <span style={{
                  background: currentTab === 'unread' ? '#667eea' : '#e9ecef',
                  color: currentTab === 'unread' ? 'white' : '#495057',
                  borderRadius: '12px',
                  padding: '0.15rem 0.6rem',
                  fontSize: '0.85rem',
                  fontWeight: '600'
                }}>{unreadCount}</span>
              </button>
              <button onClick={() => setCurrentTab('read')} style={{
                flex: 1,
                padding: '1.2rem',
                background: 'transparent',
                border: 'none',
                borderBottom: currentTab === 'read' ? '3px solid #667eea' : '3px solid transparent',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                color: currentTab === 'read' ? '#667eea' : '#666',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                Già Contattati
                <span style={{
                  background: currentTab === 'read' ? '#667eea' : '#e9ecef',
                  color: currentTab === 'read' ? 'white' : '#495057',
                  borderRadius: '12px',
                  padding: '0.15rem 0.6rem',
                  fontSize: '0.85rem',
                  fontWeight: '600'
                }}>{readCount}</span>
              </button>
            </div>
          </div>

          {/* Contacts */}
          <section style={{ background: 'white', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)', overflow: 'hidden' }}>
            <div style={{ background: '#f8f9fa', padding: '1rem 1.5rem', borderBottom: '1px solid #e9ecef', fontWeight: '600', color: '#2c3e50' }}>
              <h3>Elenco Contatti</h3>
            </div>
            <div>
              {filteredConversations.length === 0 ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
                  Nessun contatto trovato con i filtri selezionati.
                </div>
              ) : (
                filteredConversations.map(conversation => {
                  const service = getServiceForConversation(conversation);
                  return (
                    <div key={conversation.id} style={{
                      padding: '1.5rem',
                      borderBottom: '1px solid #e9ecef',
                      transition: 'background-color 0.3s'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                        <div style={{ flex: 1, minWidth: '200px' }}>
                          <div style={{
                            fontSize: '1.2rem',
                            fontWeight: '600',
                            color: '#2c3e50',
                            marginBottom: '0.25rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            flexWrap: 'wrap'
                          }}>
                            {conversation.user?.fullName || 'Nome non disponibile'}
                            {conversation.isRead && (
                              <span style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '24px',
                                height: '24px',
                                background: '#28a745',
                                color: 'white',
                                borderRadius: '50%',
                                fontSize: '0.8rem'
                              }} title="Già contattato">✓</span>
                            )}
                            {service && <ServiceBadge issue={service} />}
                          </div>
                          <div style={{ color: '#666', marginBottom: '0.25rem' }}>{conversation.user?.mobilePhone}</div>
                          <div style={{ color: '#888', fontSize: '0.9rem' }}>
                            Primo contatto: {formatDate(conversation.createdAt)}
                            {conversation.contactedDate && <> <br />Contattato: {formatDate(conversation.contactedDate)}</>}
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <span style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '20px',
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            background: conversation.interestLevel === 'alto' ? '#d4edda' :
                              conversation.interestLevel === 'medio' ? '#fff3cd' : '#f8d7da',
                            color: conversation.interestLevel === 'alto' ? '#155724' :
                              conversation.interestLevel === 'medio' ? '#856404' : '#721c24',
                            border: conversation.interestLevel === 'alto' ? '1px solid #c3e6cb' :
                              conversation.interestLevel === 'medio' ? '1px solid #ffeaa7' : '1px solid #f5c6cb'
                          }}>
                            {conversation.interestLevel === 'alto' ? 'Alto' :
                              conversation.interestLevel === 'medio' ? 'Medio' : 'Basso'} Interesse
                          </span>
                        </div>
                      </div>
                      <div style={{
                        background: '#f8f9fa',
                        padding: '1rem',
                        borderRadius: '8px',
                        margin: '1rem 0',
                        fontStyle: 'italic',
                        color: '#555',
                        borderLeft: '4px solid #667eea'
                      }}>
                        <strong>Ultimo messaggio:</strong> "{conversation.lastMessage}"
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <button onClick={() => viewConversation(conversation)} style={{
                          padding: '0.5rem 1rem',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: '500',
                          background: '#667eea',
                          color: 'white'
                        }}>Storico Chat</button>
                        <button onClick={() => viewPatientRecord(conversation.id)} style={{
                          padding: '0.5rem 1rem',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: '500',
                          background: '#ffc107',
                          color: '#212529'
                        }}>Riassunto AI</button>
                        {conversation.isRead ? (
                          <button onClick={() => markAsUnread(conversation.id)} style={{
                            padding: '0.5rem 1rem',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontWeight: '500',
                            background: '#17a2b8',
                            color: 'white'
                          }}>Segna come non letto</button>
                        ) : (
                          <button onClick={() => markAsContacted(conversation.id)} style={{
                            padding: '0.5rem 1rem',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontWeight: '500',
                            background: '#28a745',
                            color: 'white'
                          }}>Segnala come contattato</button>
                        )}
                        <button onClick={() => deleteConversation(conversation.id)} style={{
                          padding: '0.5rem 1rem',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: '500',
                          background: '#dc3545',
                          color: 'white'
                        }}>Elimina</button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </main>

        {/* Modals */}
        {selectedConversation && <ConversationModal conversation={selectedConversation} onClose={() => setSelectedConversation(null)} />}
        {selectedPatientRecord && <PatientRecordModal patientRecord={selectedPatientRecord} onClose={() => setSelectedPatientRecord(null)} />}

        {/* Toasts */}
        <div style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 1000,
          maxWidth: '350px'
        }}>
          {toasts.map(toast => <Toast key={toast.id} message={toast.message} type={toast.type} />)}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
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
