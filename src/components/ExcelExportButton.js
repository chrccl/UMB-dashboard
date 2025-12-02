import React, { useState } from 'react';
import { Download, Loader } from 'lucide-react';
import * as XLSX from 'xlsx';

const ExcelExportButton = ({ conversations, patientRecords }) => {
  const [isExporting, setIsExporting] = useState(false);

  const getServiceForConversation = (conv) => {
    const phoneNumber = conv.user?.mobilePhone;
    if (phoneNumber && patientRecords[phoneNumber]) {
      return patientRecords[phoneNumber].issue;
    }
    return null;
  };

  const formatPatientData = (record, conversation) => {
    const baseData = {
      'Nome': conversation.user?.fullName || 'N/A',
      'Telefono': conversation.user?.mobilePhone || 'N/A',
      'Data Primo Contatto': new Date(conversation.createdAt).toLocaleDateString('it-IT'),
      'Livello di Interesse': record.interestLevel || 'N/A',
      'Obiettivo Principale': record.mainGoal || '',
      'Budget Stimato': record.estimatedBudget || '',
      'Urgenza': record.urgency || '',
      'Richiesta Consulenza': record.consultationRequested || '',
      'Orario Preferito Contatto': record.preferredContactTime || '',
      'Note Aggiuntive': record.otherNotes || ''
    };

    // Add service-specific fields based on issue type
    if (record.issue === 'STRETCHMARKS') {
      return {
        ...baseData,
        'Durata del Problema': record.duration || '',
        'Localizzazione': record.locations || '',
        'Colore': record.color || '',
        'Evento Scatenante': record.triggeringEvent || '',
        'Cambiamenti di Peso': record.weightChanges || '',
        'Trattamenti Precedenti': record.pastTreatments || '',
        'Risultati Trattamenti': record.treatmentResults || '',
        'Descrizione Dieta': record.dietDescription || '',
        'Attività Fisica': record.physicalActivity || '',
        'Carenze Conosciute': record.knownDeficiencies || '',
        'Farmaci': record.medications || '',
        'Fumo/Alcol': record.smokingDrinking || ''
      };
    } else if (record.issue === 'LONGEVITY') {
      return {
        ...baseData,
        'Città': record.city || '',
        'Stile di Vita': record.lifestyle || '',
        'Condizioni Mediche': record.medicalConditions || '',
        'Problema Principale': record.mainProblem || ''
      };
    } else if (record.issue === 'MICROLIPOSUCTION') {
      return {
        ...baseData,
        'Zone da Trattare': record.treatmentAreas || '',
        'Altezza': record.height ? `${record.height} cm` : '',
        'Peso': record.weight ? `${record.weight} kg` : '',
        'Peso Stabile': record.weightStable || '',
        'Allergie': record.allergies || '',
        'Coagulazione': record.bloodCoagulation || '',
        'Condizioni Preesistenti': record.preexistingConditions || '',
        'Foto Inviate': record.photosSent || ''
      };
    }

    return baseData;
  };

  const exportToExcel = async () => {
    setIsExporting(true);

    try {
      // Organize conversations by service
      const serviceData = {
        STRETCHMARKS: [],
        LONGEVITY: [],
        MICROLIPOSUCTION: []
      };

      conversations.forEach(conv => {
        const service = getServiceForConversation(conv);
        const phoneNumber = conv.user?.mobilePhone;
        
        if (service && phoneNumber && patientRecords[phoneNumber]) {
          const record = patientRecords[phoneNumber];
          const formattedData = formatPatientData(record, conv);
          serviceData[service].push(formattedData);
        }
      });

      // Create workbook
      const workbook = XLSX.utils.book_new();

      // Add sheets for each service
      const serviceNames = {
        STRETCHMARKS: 'Smagliature',
        LONGEVITY: 'Longevity',
        MICROLIPOSUCTION: 'Microliposuzione'
      };

      Object.entries(serviceData).forEach(([serviceKey, data]) => {
        if (data.length > 0) {
          const worksheet = XLSX.utils.json_to_sheet(data);
          
          // Set column widths
          const columnWidths = Object.keys(data[0]).map(key => ({
            wch: Math.max(key.length, 20)
          }));
          worksheet['!cols'] = columnWidths;

          XLSX.utils.book_append_sheet(workbook, worksheet, serviceNames[serviceKey]);
        }
      });

      // Add summary sheet
      const summaryData = [
        {
          'Servizio': 'Smagliature',
          'Totale Pazienti': serviceData.STRETCHMARKS.length,
          'Alto Interesse': serviceData.STRETCHMARKS.filter(p => p['Livello di Interesse']?.toLowerCase().includes('alto')).length,
          'Medio Interesse': serviceData.STRETCHMARKS.filter(p => p['Livello di Interesse']?.toLowerCase().includes('medio')).length,
          'Basso Interesse': serviceData.STRETCHMARKS.filter(p => p['Livello di Interesse']?.toLowerCase().includes('basso')).length
        },
        {
          'Servizio': 'Longevity',
          'Totale Pazienti': serviceData.LONGEVITY.length,
          'Alto Interesse': serviceData.LONGEVITY.filter(p => p['Livello di Interesse']?.toLowerCase().includes('alto')).length,
          'Medio Interesse': serviceData.LONGEVITY.filter(p => p['Livello di Interesse']?.toLowerCase().includes('medio')).length,
          'Basso Interesse': serviceData.LONGEVITY.filter(p => p['Livello di Interesse']?.toLowerCase().includes('basso')).length
        },
        {
          'Servizio': 'Microliposuzione',
          'Totale Pazienti': serviceData.MICROLIPOSUCTION.length,
          'Alto Interesse': serviceData.MICROLIPOSUCTION.filter(p => p['Livello di Interesse']?.toLowerCase().includes('alto')).length,
          'Medio Interesse': serviceData.MICROLIPOSUCTION.filter(p => p['Livello di Interesse']?.toLowerCase().includes('medio')).length,
          'Basso Interesse': serviceData.MICROLIPOSUCTION.filter(p => p['Livello di Interesse']?.toLowerCase().includes('basso')).length
        }
      ];

      const summarySheet = XLSX.utils.json_to_sheet(summaryData);
      summarySheet['!cols'] = [{ wch: 20 }, { wch: 18 }, { wch: 18 }, { wch: 18 }, { wch: 18 }];
      XLSX.utils.book_append_sheet(workbook, summarySheet, 'Riepilogo', true);

      // Generate filename with current date
      const date = new Date().toLocaleDateString('it-IT').replace(/\//g, '-');
      const filename = `UMB_Pazienti_${date}.xlsx`;

      // Write file
      XLSX.writeFile(workbook, filename);

    } catch (error) {
      console.error('Error exporting to Excel:', error);
      alert('Errore durante l\'esportazione del file Excel');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      onClick={exportToExcel}
      disabled={isExporting}
      style={{
        background: isExporting ? '#6c757d' : '#285077ff',
        color: 'white',
        padding: '12px 20px',
        borderRadius: '8px',
        border: 'none',
        cursor: isExporting ? 'not-allowed' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontWeight: '600',
        fontSize: '1rem',
        transition: 'all 0.3s ease',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}
      onMouseEnter={(e) => {
        if (!isExporting) {
          e.currentTarget.style.background = '#132a42ff';
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isExporting) {
          e.currentTarget.style.background = '#285077ff';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        }
      }}
    >
      {isExporting ? (
        <>
          <Loader size={20} style={{ animation: 'spin 1s linear infinite' }} />
          <span>Esportazione...</span>
        </>
      ) : (
        <>
          <Download size={20} />
          <span>Esporta in Excel</span>
        </>
      )}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </button>
  );
};

export default ExcelExportButton;