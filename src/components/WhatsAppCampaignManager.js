import React, { useState } from 'react';
import { Send, Plus, Upload, FileText, Image, Calendar, Users, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import Navigation from './Navigation';

export default function WhatsAppCampaignManager() {
  const [activeTab, setActiveTab] = useState('campaigns');
  const [templates, setTemplates] = useState([
    { id: 1, name: 'Promo Trattamento Viso', text: 'Ciao {nome}! 🌟 Abbiamo una promozione speciale per te sul trattamento viso. Sconto del 20% fino al 31/12!', image: 'promo-viso.jpg', status: 'approved' },
    { id: 2, name: 'Reminder Appuntamento', text: 'Gentile {nome}, le ricordiamo il suo appuntamento del {data} alle ore {ora}. A presto!', image: null, status: 'approved' },
    { id: 3, name: 'Nuovo Trattamento Corpo', text: 'Scopri il nostro nuovo trattamento corpo rigenerante! Prenota ora e ricevi un omaggio speciale 🎁', image: 'nuovo-corpo.jpg', status: 'pending' }
  ]);
  
  const [campaigns, setCampaigns] = useState([
    { id: 1, name: 'Promo Black Friday', template: 'Promo Trattamento Viso', contacts: 156, sent: 156, scheduled: '15/11/2024', status: 'completed' },
    { id: 2, name: 'Reminder Dicembre', template: 'Reminder Appuntamento', contacts: 89, sent: 45, scheduled: '01/12/2024', status: 'sending' }
  ]);

  const [showNewTemplate, setShowNewTemplate] = useState(false);
  const [showNewCampaign, setShowNewCampaign] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  
  const [newTemplate, setNewTemplate] = useState({
    name: '',
    text: '',
    hasImage: false
  });

  const [newCampaign, setNewCampaign] = useState({
    name: '',
    templateId: '',
    dailyLimit: 200
  });

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile({
        name: file.name,
        size: (file.size / 1024).toFixed(2) + ' KB',
        contacts: Math.floor(Math.random() * 200) + 50
      });
    }
  };

  const createTemplate = () => {
    if (newTemplate.name && newTemplate.text) {
      const template = {
        id: templates.length + 1,
        name: newTemplate.name,
        text: newTemplate.text,
        image: newTemplate.hasImage ? 'placeholder.jpg' : null,
        status: 'pending'
      };
      setTemplates([...templates, template]);
      setNewTemplate({ name: '', text: '', hasImage: false });
      setShowNewTemplate(false);
    }
  };

  const createCampaign = () => {
    if (newCampaign.name && newCampaign.templateId && uploadedFile) {
      const campaign = {
        id: campaigns.length + 1,
        name: newCampaign.name,
        template: templates.find(t => t.id === parseInt(newCampaign.templateId))?.name,
        contacts: uploadedFile.contacts,
        sent: 0,
        scheduled: new Date().toLocaleDateString('it-IT'),
        status: 'scheduled'
      };
      setCampaigns([...campaigns, campaign]);
      setNewCampaign({ name: '', templateId: '', dailyLimit: 200 });
      setUploadedFile(null);
      setShowNewCampaign(false);
      setActiveTab('campaigns');
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      approved: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-blue-100 text-blue-800',
      sending: 'bg-purple-100 text-purple-800',
      scheduled: 'bg-orange-100 text-orange-800'
    };
    
    const labels = {
      approved: 'Approvato',
      pending: 'In Approvazione',
      completed: 'Completata',
      sending: 'In Invio',
      scheduled: 'Programmata'
    };

    return (
      <span style={{
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '0.75rem',
        fontWeight: '500',
        background: styles[status].includes('green') ? '#d4edda' : 
                   styles[status].includes('yellow') ? '#fff3cd' :
                   styles[status].includes('blue') ? '#cfe2ff' :
                   styles[status].includes('purple') ? '#e2d9f3' : '#ffe5b4',
        color: styles[status].includes('green') ? '#155724' :
               styles[status].includes('yellow') ? '#856404' :
               styles[status].includes('blue') ? '#084298' :
               styles[status].includes('purple') ? '#432874' : '#cc8800'
      }}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa', padding: '24px', paddingLeft: '80px' }}>
      <Navigation />
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)', 
          padding: '24px',
          marginBottom: '24px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2c3e50', margin: 0 }}>
                Gestione Campagne WhatsApp
              </h1>
              <p style={{ color: '#666', marginTop: '4px', marginBottom: 0 }}>
                Crea e gestisci le tue campagne promozionali
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: '24px' }}>
          <div style={{ borderBottom: '1px solid #e9ecef' }}>
            <nav style={{ display: 'flex', gap: '32px', padding: '0 24px' }}>
              <button
                onClick={() => setActiveTab('campaigns')}
                style={{
                  padding: '16px 8px',
                  border: 'none',
                  borderBottom: activeTab === 'campaigns' ? '3px solid #28a745' : '3px solid transparent',
                  background: 'transparent',
                  color: activeTab === 'campaigns' ? '#28a745' : '#666',
                  fontWeight: '500',
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.3s'
                }}
              >
                <Send size={18} />
                <span>Campagne</span>
              </button>
              <button
                onClick={() => setActiveTab('templates')}
                style={{
                  padding: '16px 8px',
                  border: 'none',
                  borderBottom: activeTab === 'templates' ? '3px solid #28a745' : '3px solid transparent',
                  background: 'transparent',
                  color: activeTab === 'templates' ? '#28a745' : '#666',
                  fontWeight: '500',
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.3s'
                }}
              >
                <FileText size={18} />
                <span>Template</span>
              </button>
            </nav>
          </div>

          {/* Campaigns Tab */}
          {activeTab === 'campaigns' && (
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#2c3e50', margin: 0 }}>Le Tue Campagne</h2>
                <button
                  onClick={() => setShowNewCampaign(true)}
                  style={{
                    background: '#28a745',
                    color: 'white',
                    padding: '10px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontWeight: '500',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#218838'}
                  onMouseLeave={(e) => e.currentTarget.style.background = '#28a745'}
                >
                  <Plus size={20} />
                  <span>Nuova Campagna</span>
                </button>
              </div>

              {showNewCampaign && (
                <div style={{ 
                  background: '#f8f9fa', 
                  border: '1px solid #e9ecef', 
                  borderRadius: '8px', 
                  padding: '24px',
                  marginBottom: '24px'
                }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#2c3e50', marginBottom: '16px' }}>
                    Crea Nuova Campagna
                  </h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', color: '#555', marginBottom: '8px' }}>
                        Nome Campagna
                      </label>
                      <input
                        type="text"
                        value={newCampaign.name}
                        onChange={(e) => setNewCampaign({...newCampaign, name: e.target.value})}
                        placeholder="Es: Promo Natale 2024"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          border: '1px solid #ced4da',
                          borderRadius: '6px',
                          fontSize: '1rem'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', color: '#555', marginBottom: '8px' }}>
                        Seleziona Template
                      </label>
                      <select
                        value={newCampaign.templateId}
                        onChange={(e) => setNewCampaign({...newCampaign, templateId: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          border: '1px solid #ced4da',
                          borderRadius: '6px',
                          fontSize: '1rem'
                        }}
                      >
                        <option value="">Scegli un template...</option>
                        {templates.filter(t => t.status === 'approved').map(t => (
                          <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', color: '#555', marginBottom: '8px' }}>
                        Carica Lista Contatti (Excel)
                      </label>
                      <div style={{
                        border: '2px dashed #ced4da',
                        borderRadius: '8px',
                        padding: '24px',
                        textAlign: 'center',
                        cursor: 'pointer'
                      }}>
                        <input
                          type="file"
                          accept=".xlsx,.xls,.csv"
                          onChange={handleFileUpload}
                          style={{ display: 'none' }}
                          id="file-upload"
                        />
                        <label htmlFor="file-upload" style={{ cursor: 'pointer' }}>
                          <Upload style={{ margin: '0 auto', height: '48px', width: '48px', color: '#999' }} />
                          <p style={{ marginTop: '8px', fontSize: '0.9rem', color: '#666' }}>
                            Clicca per caricare o trascina il file qui
                          </p>
                          <p style={{ fontSize: '0.75rem', color: '#999', marginTop: '4px' }}>
                            Excel (.xlsx, .xls) o CSV
                          </p>
                        </label>
                      </div>
                      
                      {uploadedFile && (
                        <div style={{
                          marginTop: '12px',
                          background: 'white',
                          border: '1px solid #e9ecef',
                          borderRadius: '8px',
                          padding: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <FileText style={{ color: '#28a745' }} size={24} />
                            <div>
                              <p style={{ fontSize: '0.9rem', fontWeight: '500', color: '#2c3e50', margin: 0 }}>
                                {uploadedFile.name}
                              </p>
                              <p style={{ fontSize: '0.75rem', color: '#666', margin: 0 }}>
                                {uploadedFile.size} • {uploadedFile.contacts} contatti
                              </p>
                            </div>
                          </div>
                          <CheckCircle style={{ color: '#28a745' }} size={20} />
                        </div>
                      )}
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', color: '#555', marginBottom: '8px' }}>
                        Limite Giornaliero (messaggi/giorno)
                      </label>
                      <input
                        type="number"
                        value={newCampaign.dailyLimit}
                        onChange={(e) => setNewCampaign({...newCampaign, dailyLimit: e.target.value})}
                        max="200"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          border: '1px solid #ced4da',
                          borderRadius: '6px',
                          fontSize: '1rem'
                        }}
                      />
                      <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '4px' }}>
                        Massimo 200 messaggi al giorno per evitare spam
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', paddingTop: '16px' }}>
                      <button
                        onClick={createCampaign}
                        disabled={!newCampaign.name || !newCampaign.templateId || !uploadedFile}
                        style={{
                          flex: 1,
                          background: (!newCampaign.name || !newCampaign.templateId || !uploadedFile) ? '#ccc' : '#28a745',
                          color: 'white',
                          padding: '10px 16px',
                          borderRadius: '8px',
                          border: 'none',
                          cursor: (!newCampaign.name || !newCampaign.templateId || !uploadedFile) ? 'not-allowed' : 'pointer',
                          fontWeight: '500'
                        }}
                      >
                        Crea Campagna
                      </button>
                      <button
                        onClick={() => setShowNewCampaign(false)}
                        style={{
                          padding: '10px 16px',
                          border: '1px solid #ced4da',
                          borderRadius: '8px',
                          background: 'white',
                          cursor: 'pointer',
                          fontWeight: '500'
                        }}
                      >
                        Annulla
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {campaigns.map(campaign => (
                  <div key={campaign.id} style={{
                    background: 'white',
                    border: '1px solid #e9ecef',
                    borderRadius: '8px',
                    padding: '20px',
                    transition: 'all 0.3s'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'start', justifyContent: 'space-between' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#2c3e50', margin: 0 }}>
                            {campaign.name}
                          </h3>
                          {getStatusBadge(campaign.status)}
                        </div>
                        <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '12px' }}>
                          Template: {campaign.template}
                        </p>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                            <Users size={16} style={{ color: '#999' }} />
                            <span style={{ color: '#666' }}>{campaign.contacts} contatti</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                            <Calendar size={16} style={{ color: '#999' }} />
                            <span style={{ color: '#666' }}>Avviata: {campaign.scheduled}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                            <Send size={16} style={{ color: '#999' }} />
                            <span style={{ color: '#666' }}>{campaign.sent}/{campaign.contacts} inviati</span>
                          </div>
                        </div>

                        {campaign.status === 'sending' && (
                          <div style={{ marginTop: '12px' }}>
                            <div style={{ background: '#e9ecef', borderRadius: '10px', height: '8px' }}>
                              <div 
                                style={{ 
                                  background: '#28a745', 
                                  height: '8px', 
                                  borderRadius: '10px',
                                  width: `${(campaign.sent / campaign.contacts) * 100}%`,
                                  transition: 'width 0.3s'
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Templates Tab */}
          {activeTab === 'templates' && (
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#2c3e50', margin: 0 }}>I Tuoi Template</h2>
                <button
                  onClick={() => setShowNewTemplate(true)}
                  style={{
                    background: '#28a745',
                    color: 'white',
                    padding: '10px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontWeight: '500',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#218838'}
                  onMouseLeave={(e) => e.currentTarget.style.background = '#28a745'}
                >
                  <Plus size={20} />
                  <span>Nuovo Template</span>
                </button>
              </div>

              {showNewTemplate && (
                <div style={{ 
                  background: '#f8f9fa', 
                  border: '1px solid #e9ecef', 
                  borderRadius: '8px', 
                  padding: '24px',
                  marginBottom: '24px'
                }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#2c3e50', marginBottom: '16px' }}>
                    Crea Nuovo Template
                  </h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', color: '#555', marginBottom: '8px' }}>
                        Nome Template
                      </label>
                      <input
                        type="text"
                        value={newTemplate.name}
                        onChange={(e) => setNewTemplate({...newTemplate, name: e.target.value})}
                        placeholder="Es: Promo Trattamento Estate"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          border: '1px solid #ced4da',
                          borderRadius: '6px',
                          fontSize: '1rem'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', color: '#555', marginBottom: '8px' }}>
                        Testo Messaggio
                      </label>
                      <textarea
                        value={newTemplate.text}
                        onChange={(e) => setNewTemplate({...newTemplate, text: e.target.value})}
                        placeholder="Scrivi il messaggio qui... Usa {nome}, {data}, {ora} per i campi dinamici"
                        rows="4"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          border: '1px solid #ced4da',
                          borderRadius: '6px',
                          fontSize: '1rem',
                          fontFamily: 'inherit',
                          resize: 'vertical'
                        }}
                      />
                      <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '4px' }}>
                        Usa variabili come {"{nome}"}, {"{data}"}, {"{ora}"} per personalizzare
                      </p>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', color: '#555', marginBottom: '8px' }}>
                        Immagine (opzionale)
                      </label>
                      <div style={{
                        border: '2px dashed #ced4da',
                        borderRadius: '8px',
                        padding: '16px',
                        textAlign: 'center',
                        cursor: 'pointer'
                      }}>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            if (e.target.files[0]) {
                              setNewTemplate({...newTemplate, hasImage: true});
                            }
                          }}
                          style={{ display: 'none' }}
                          id="template-image-upload"
                        />
                        <label htmlFor="template-image-upload" style={{ cursor: 'pointer' }}>
                          <Image style={{ margin: '0 auto', height: '40px', width: '40px', color: '#999' }} />
                          <p style={{ marginTop: '8px', fontSize: '0.9rem', color: '#666' }}>
                            Clicca per caricare un'immagine
                          </p>
                          <p style={{ fontSize: '0.75rem', color: '#999', marginTop: '4px' }}>
                            PNG, JPG fino a 5MB
                          </p>
                        </label>
                        {newTemplate.hasImage && (
                          <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#28a745' }}>
                            <CheckCircle size={16} />
                            <span style={{ fontSize: '0.9rem' }}>Immagine caricata</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div style={{
                      background: '#fff3cd',
                      border: '1px solid #ffc107',
                      borderRadius: '8px',
                      padding: '12px',
                      display: 'flex',
                      alignItems: 'start',
                      gap: '8px'
                    }}>
                      <AlertCircle style={{ color: '#856404', flexShrink: 0, marginTop: '2px' }} size={18} />
                      <p style={{ fontSize: '0.75rem', color: '#856404', margin: 0 }}>
                        Il template sarà inviato per approvazione a WhatsApp Business API. L'approvazione richiede 24-48 ore.
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', paddingTop: '16px' }}>
                      <button
                        onClick={createTemplate}
                        disabled={!newTemplate.name || !newTemplate.text}
                        style={{
                          flex: 1,
                          background: (!newTemplate.name || !newTemplate.text) ? '#ccc' : '#28a745',
                          color: 'white',
                          padding: '10px 16px',
                          borderRadius: '8px',
                          border: 'none',
                          cursor: (!newTemplate.name || !newTemplate.text) ? 'not-allowed' : 'pointer',
                          fontWeight: '500'
                        }}
                      >
                        Crea Template
                      </button>
                      <button
                        onClick={() => setShowNewTemplate(false)}
                        style={{
                          padding: '10px 16px',
                          border: '1px solid #ced4da',
                          borderRadius: '8px',
                          background: 'white',
                          cursor: 'pointer',
                          fontWeight: '500'
                        }}
                      >
                        Annulla
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
                {templates.map(template => (
                  <div key={template.id} style={{
                    background: 'white',
                    border: '1px solid #e9ecef',
                    borderRadius: '8px',
                    padding: '20px',
                    transition: 'all 0.3s'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'start', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#2c3e50', margin: 0 }}>
                        {template.name}
                      </h3>
                      {getStatusBadge(template.status)}
                    </div>
                    
                    <p style={{
                      fontSize: '0.9rem',
                      color: '#555',
                      marginBottom: '12px',
                      background: '#f8f9fa',
                      padding: '12px',
                      borderRadius: '6px',
                      border: '1px solid #e9ecef'
                    }}>
                      {template.text}
                    </p>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.9rem', color: '#666' }}>
                      {template.image && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Image size={16} style={{ color: '#28a745' }} />
                          <span>Con immagine</span>
                        </div>
                      )}
                      {template.status === 'pending' && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={16} style={{ color: '#ffc107' }} />
                          <span>In attesa di approvazione (24-48h)</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}