import React from 'react';
import { CheckCircle, Info, AlertCircle } from 'lucide-react';

const Toast = ({ message, type = 'info' }) => {
    const getIcon = () => {
        switch (type) {
            case 'success':
                return <CheckCircle size={20} />;
            case 'error':
                return <AlertCircle size={20} />;
            case 'info':
            default:
                return <Info size={20} />;
        }
    };

    const getIconColor = () => {
        switch (type) {
            case 'success':
                return '#28a745';
            case 'error':
                return '#dc3545';
            case 'info':
            default:
                return '#17a2b8';
        }
    };

    return (
        <div className={`toast toast-${type}`}>
            <div className="toast-icon" style={{ color: getIconColor() }}>
                {getIcon()}
            </div>
            <div className="toast-text">{message}</div>
        </div>
    );
};

export default Toast;