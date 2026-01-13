"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Upload, FileText, Check } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { useLanguage } from '../contexts/LanguageContext';

export const AIExtraction = () => {
  const { t } = useLanguage();
  const [extractedData, setExtractedData] = useState({
    date: '',
    amount: '',
    vat: '',
    supplier: '',
  });
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [isExtracted, setIsExtracted] = useState(false);

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    setUploadedFile(file);
    setIsExtracting(true);
    setIsExtracted(false);
    
    // Simulate AI extraction with LLaMA 2
    setTimeout(() => {
      setExtractedData({
        date: '2024-12-22',
        amount: '1,250.00',
        vat: '250.00',
        supplier: 'ABC Tech Solutions',
      });
      setIsExtracting(false);
      setIsExtracted(true);
    }, 2000);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.png', '.jpg', '.jpeg'],
    },
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      {/* Drag and Drop Zone */}
      <Card className="bg-white flex flex-col">
        <CardHeader>
          <CardTitle className="text-[#0A2540]">{t('uploadInvoice')}</CardTitle>
          <p className="text-sm text-muted-foreground">
            Powered by <span className="font-semibold text-[#10B981]">LLaMA 2</span> AI Model
          </p>
        </CardHeader>
        <CardContent className="flex-1">
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-12 flex flex-col items-center justify-center min-h-[500px] cursor-pointer transition-all ${
              isDragActive
                ? 'border-[#10B981] bg-[#10B981]/5 scale-[1.02]'
                : 'border-border hover:border-[#10B981]/50 hover:bg-[#10B981]/5'
            }`}
          >
            <input {...getInputProps()} />
            <div className={`transition-all ${isExtracting ? 'animate-pulse' : ''}`}>
              <Upload className={`h-16 w-16 mb-4 ${isDragActive ? 'text-[#10B981]' : 'text-muted-foreground'}`} />
            </div>
            <p className="text-center mb-4">
              {isExtracting ? (
                <span className="text-[#10B981] font-semibold">Extracting data with AI...</span>
              ) : isDragActive ? (
                <span className="text-[#10B981] font-semibold">Drop the file here...</span>
              ) : (
                <>
                  <span className="block mb-2 font-medium">{t('dragDrop')}</span>
                  <span className="text-sm text-muted-foreground">
                    or click to browse files
                  </span>
                </>
              )}
            </p>
            {uploadedFile && (
              <div className="mt-4 flex items-center gap-2 px-4 py-2 bg-[#10B981]/10 rounded-lg">
                <FileText className="h-4 w-4 text-[#10B981]" />
                <span className="text-sm text-[#10B981] font-medium">{uploadedFile.name}</span>
                {isExtracted && <Check className="h-4 w-4 text-[#10B981]" />}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Extracted Data Form */}
      <Card className="bg-white flex flex-col">
        <CardHeader>
          <CardTitle className="text-[#0A2540]">{t('extractedData')}</CardTitle>
          <p className="text-sm text-muted-foreground">
            Review and edit the extracted information
          </p>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col">
          <div className="space-y-4 flex-1">
            <div className="space-y-2">
              <Label htmlFor="date">{t('date')}</Label>
              <Input
                id="date"
                type="date"
                value={extractedData.date}
                onChange={(e) => setExtractedData({ ...extractedData, date: e.target.value })}
                className="border-[#0A2540]/20 focus:border-[#10B981]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">{t('amount')}</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">
                  $
                </span>
                <Input
                  id="amount"
                  type="text"
                  value={extractedData.amount}
                  onChange={(e) => setExtractedData({ ...extractedData, amount: e.target.value })}
                  className="pl-7 border-[#0A2540]/20 focus:border-[#10B981]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="vat">{t('vat')}</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">
                  $
                </span>
                <Input
                  id="vat"
                  type="text"
                  value={extractedData.vat}
                  onChange={(e) => setExtractedData({ ...extractedData, vat: e.target.value })}
                  className="pl-7 border-[#0A2540]/20 focus:border-[#10B981]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="supplier">{t('supplier')}</Label>
              <Input
                id="supplier"
                type="text"
                value={extractedData.supplier}
                onChange={(e) => setExtractedData({ ...extractedData, supplier: e.target.value })}
                className="border-[#0A2540]/20 focus:border-[#10B981]"
              />
            </div>
          </div>

          <Button 
            className="mt-6 bg-[#10B981] hover:bg-[#10B981]/90 text-white"
            disabled={!isExtracted}
          >
            <Check className="h-4 w-4 mr-2" />
            {t('saveInvoice')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
