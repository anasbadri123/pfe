"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'fr' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    dashboard: 'Dashboard',
    aiExtraction: 'AI Extraction',
    invoiceManagement: 'Invoice Management',
    aiAdvisor: 'AI Advisor',
    settings: 'Settings',
    logout: 'Logout',
    totalRevenue: 'Total Revenue',
    totalExpenses: 'Total Expenses',
    financialTrends: 'Financial Trends',
    uploadInvoice: 'Upload Invoice',
    dragDrop: 'Drag & drop your PDF or image here',
    extractedData: 'Extracted Data',
    date: 'Date',
    amount: 'Amount',
    vat: 'VAT',
    supplier: 'Supplier',
    saveInvoice: 'Save Invoice',
    askAI: 'Ask AI Advisor...',
    send: 'Send',
    createInvoice: 'Create Invoice',
    exportPDF: 'Export PDF',
    admin: 'Admin',
    client: 'Client',
    invoiceNumber: 'Invoice Number',
    status: 'Status',
    actions: 'Actions',
    month: 'Month',
    revenue: 'Revenue',
    expenses: 'Expenses',
    description: 'Description',
    allInvoices: 'All Invoices',
  },
  fr: {
    dashboard: 'Tableau de bord',
    aiExtraction: 'Extraction IA',
    invoiceManagement: 'Gestion des factures',
    aiAdvisor: 'Conseiller IA',
    settings: 'Paramètres',
    logout: 'Déconnexion',
    totalRevenue: 'Revenu total',
    totalExpenses: 'Dépenses totales',
    financialTrends: 'Tendances financières',
    uploadInvoice: 'Télécharger la facture',
    dragDrop: 'Glissez-déposez votre PDF ou image ici',
    extractedData: 'Données extraites',
    date: 'Date',
    amount: 'Montant',
    vat: 'TVA',
    supplier: 'Fournisseur',
    saveInvoice: 'Enregistrer la facture',
    askAI: 'Demander au conseiller IA...',
    send: 'Envoyer',
    createInvoice: 'Créer une facture',
    exportPDF: 'Exporter PDF',
    admin: 'Admin',
    client: 'Client',
    invoiceNumber: 'Numéro de facture',
    status: 'Statut',
    actions: 'Actions',
    month: 'Mois',
    revenue: 'Revenu',
    expenses: 'Dépenses',
    description: 'Description',
    allInvoices: 'Toutes les factures',
  },
  ar: {
    dashboard: 'لوحة القيادة',
    aiExtraction: 'استخراج الذكاء الاصطناعي',
    invoiceManagement: 'إدارة الفواتير',
    aiAdvisor: 'مستشار الذكاء الاصطناعي',
    settings: 'الإعدادات',
    logout: 'تسجيل خروج',
    totalRevenue: 'إجمالي الإيرادات',
    totalExpenses: 'إجمالي المصروفات',
    financialTrends: 'الاتجاهات المالية',
    uploadInvoice: 'تحميل الفاتورة',
    dragDrop: 'اسحب وأفلت ملف PDF أو الصورة هنا',
    extractedData: 'البيانات المستخرجة',
    date: 'التاريخ',
    amount: 'المبلغ',
    vat: 'ضريبة القيمة المضافة',
    supplier: 'المورد',
    saveInvoice: 'حفظ الفاتورة',
    askAI: 'اسأل مستشار الذكاء الاصطناعي...',
    send: 'إرسال',
    createInvoice: 'إنشاء فاتورة',
    exportPDF: 'تصدير PDF',
    admin: 'مسؤول',
    client: 'عميل',
    invoiceNumber: 'رقم الفاتورة',
    status: 'الحالة',
    actions: 'الإجراءات',
    month: 'الشهر',
    revenue: 'الإيرادات',
    expenses: 'المصروفات',
    description: 'الوصف',
    allInvoices: 'جميع الفواتير',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
