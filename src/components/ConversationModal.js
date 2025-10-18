import React from 'react';
import { MessageCircle, User } from 'lucide-react';

const ConversationModal = ({ conversation, onClose }) => {
    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal-content">
                <div className="modal-header">
                    <span>
                        <MessageCircle size={20} style={{ marginRight: '8px' }} />
                        Conversazione con {conversation.user?.fullName || 'Utente'}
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
                    {conversation.messages && conversation.messages.length > 0 ? (
                        conversation.messages.map((message, index) => (
                            <div 
                                key={index} 
                                className={`conversation-message ${message.role}`}
                            >
                                <div className="message-sender">
                                    {message.role === 'bot' ? (
                                        <>🤖 ChatBot</>
                                    ) : (
                                        <>👤 {conversation.user?.fullName || 'Utente'}</>
                                    )}
                                </div>
                                <div>{message.text}</div>
                                {message.timestamp && (
                                    <div style={{ 
                                        fontSize: '0.8rem', 
                                        opacity: 0.7, 
                                        marginTop: '4px' 
                                    }}>
                                        {new Date(message.timestamp).toLocaleString('it-IT')}
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        <div style={{ 
                            textAlign: 'center', 
                            color: '#666', 
                            padding: '2rem' 
                        }}>
                            Nessun messaggio disponibile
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

export default ConversationModal;