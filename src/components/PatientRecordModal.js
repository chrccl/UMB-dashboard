import React from 'react';
import { FileText, Brain, Clock } from 'lucide-react';

const PatientRecordModal = ({ patientRecord, onClose }) => {
    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const renderSummaryItem = (label, value) => {
        if (!value || value.trim() === '') return null;
        
        return (
            <div className="summary-item">
                <div className="summary-label">{label}:</div>
                <div className="summary-value">{value}</div>
            </div>
        );
    };

    const getInterestLevelColor = (level) => {
        switch(level?.toLowerCase()) {
            case 'molto interessato':
            case 'alto':
                return '#28a745';
            case 'moderatamente interessato':
            case 'medio':
                return '#ffc107';
            case 'poco interessato':
            case 'basso':
                return '#dc3545';
            default:
                return '#6c757d';
        }
    };

    const getInterestLevelText = (level) => {
        switch(level?.toLowerCase()) {
            case 'molto interessato':
            case 'alto':
                return 'Alto Interesse';
            case 'moderatamente interessato':
            case 'medio':
                return 'Medio Interesse';
            case 'poco interessato':
            case 'basso':
                return 'Basso Interesse';
            default:
                return level || 'Non specificato';
        }
    };

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal-content">
                <div className="modal-header">
                    <span>
                        <Brain size={20} style={{ marginRight: '8px' }} />
                        Riassunto AI - Informazioni Paziente
                    </span>
                    <button 
                        className="modal-close" 
                        onClick={onClose}
                        aria-label="Chiudi"
                    >
                        ×
                    </button>
                </div>
                
                <div className="modal-body">
                    {patientRecord ? (
                        <div className="patient-record-summary">
                            <div className="summary-title">
                                <FileText size={16} style={{ marginRight: '8px' }} />
                                Informazioni raccolte dall'AI
                            </div>

                            {/* Interest Level - Highlighted */}
                            {patientRecord.interestLevel && (
                                <div style={{ 
                                    marginBottom: '1rem',
                                    padding: '0.75rem',
                                    backgroundColor: getInterestLevelColor(patientRecord.interestLevel) + '15',
                                    border: `2px solid ${getInterestLevelColor(patientRecord.interestLevel)}`,
                                    borderRadius: '8px'
                                }}>
                                    <strong style={{ color: getInterestLevelColor(patientRecord.interestLevel) }}>
                                        Livello di Interesse: {getInterestLevelText(patientRecord.interestLevel)}
                                    </strong>
                                </div>
                            )}

                            {/* Main Goal */}
                            {renderSummaryItem('Obiettivo Principale', patientRecord.mainGoal)}
                            
                            {/* Duration */}
                            {renderSummaryItem('Durata del Problema', patientRecord.duration)}
                            
                            {/* Locations */}
                            {renderSummaryItem('Localizzazione', patientRecord.locations)}
                            
                            {/* Color */}
                            {renderSummaryItem('Colore', patientRecord.color)}
                            
                            {/* Triggering Event */}
                            {renderSummaryItem('Evento Scatenante', patientRecord.triggeringEvent)}
                            
                            {/* Weight Changes */}
                            {renderSummaryItem('Cambiamenti di Peso', patientRecord.weightChanges)}
                            
                            {/* Past Treatments */}
                            {renderSummaryItem('Trattamenti Precedenti', patientRecord.pastTreatments)}
                            
                            {/* Treatment Results */}
                            {renderSummaryItem('Risultati Trattamenti', patientRecord.treatmentResults)}
                            
                            {/* Diet */}
                            {renderSummaryItem('Descrizione Dieta', patientRecord.dietDescription)}
                            
                            {/* Physical Activity */}
                            {renderSummaryItem('Attività Fisica', patientRecord.physicalActivity)}
                            
                            {/* Known Deficiencies */}
                            {renderSummaryItem('Carenze Conosciute', patientRecord.knownDeficiencies)}
                            
                            {/* Medications */}
                            {renderSummaryItem('Farmaci', patientRecord.medications)}
                            
                            {/* Smoking/Drinking */}
                            {renderSummaryItem('Fumo/Alcol', patientRecord.smokingDrinking)}
                            
                            {/* Budget */}
                            {renderSummaryItem('Budget Stimato', patientRecord.estimatedBudget)}
                            
                            {/* Urgency */}
                            {renderSummaryItem('Urgenza', patientRecord.urgency)}
                            
                            {/* Consultation Requested */}
                            {patientRecord.consultationRequested && (
                                <div style={{
                                    marginTop: '1rem',
                                    padding: '0.75rem',
                                    backgroundColor: patientRecord.consultationRequested.toLowerCase() === 'sì' || 
                                                   patientRecord.consultationRequested.toLowerCase() === 'si' ||
                                                   patientRecord.consultationRequested.toLowerCase() === 'yes' ? 
                                                   '#d4edda' : '#f8d7da',
                                    border: `1px solid ${patientRecord.consultationRequested.toLowerCase() === 'sì' || 
                                                         patientRecord.consultationRequested.toLowerCase() === 'si' ||
                                                         patientRecord.consultationRequested.toLowerCase() === 'yes' ? 
                                                         '#c3e6cb' : '#f5c6cb'}`,
                                    borderRadius: '6px'
                                }}>
                                    <strong>Richiesta Consulenza:</strong> {patientRecord.consultationRequested}
                                </div>
                            )}
                            
                            {/* AGGIUNTO: Preferred Contact Time - Evidenziato se presente */}
                            {patientRecord.preferredContactTime && (
                                <div style={{
                                    marginTop: '1rem',
                                    padding: '0.75rem',
                                    backgroundColor: '#e3f2fd',
                                    border: '1px solid #90caf9',
                                    borderRadius: '6px',
                                    display: 'flex',
                                    alignItems: 'center'
                                }}>
                                    <Clock size={16} style={{ marginRight: '8px', color: '#1976d2' }} />
                                    <div>
                                        <strong style={{ color: '#1976d2' }}>Orario Preferito per Contatto:</strong>
                                        <div style={{ marginTop: '4px', fontSize: '0.95rem' }}>
                                            {patientRecord.preferredContactTime}
                                        </div>
                                    </div>
                                </div>
                            )}
                            
                            {/* Other Notes */}
                            {renderSummaryItem('Note Aggiuntive', patientRecord.otherNotes)}
                            
                            {/* Issue Type */}
                            {patientRecord.issue && (
                                <div style={{ 
                                    marginTop: '1rem',
                                    fontSize: '0.9rem',
                                    color: '#666',
                                    borderTop: '1px solid #e9ecef',
                                    paddingTop: '0.5rem'
                                }}>
                                    <strong>Tipo di Problema:</strong> {patientRecord.issue}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div style={{ 
                            textAlign: 'center', 
                            color: '#666', 
                            padding: '2rem' 
                        }}>
                            <Brain size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                            <p>Nessun riassunto AI disponibile per questa conversazione.</p>
                            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                                Il sistema potrebbe non aver ancora elaborato i dati o la conversazione è troppo breve.
                            </p>
                        </div>
                    )}
                </div>
                
                <div className="modal-footer">
                    <button 
                        className="btn btn-primary" 
                        onClick={onClose}
                    >
                        Chiudi
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PatientRecordModal;