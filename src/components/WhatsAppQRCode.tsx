import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

interface WhatsAppQRCodeProps {
  title: string;
  subtitle: string;
}

export const WhatsAppQRCode: React.FC<WhatsAppQRCodeProps> = ({ title, subtitle }) => {
  return (
    <div className="hidden sm:flex flex-col items-center text-center bg-[#FFFFFF] border border-[#E5E2DA] p-6">
      <div className="p-3 bg-[#FAF8F3] border border-[#B8963E]/40">
        <QRCodeSVG
          value={BUSINESS_CONFIG.whatsappUrl}
          size={136}
          bgColor="#FAF8F3"
          fgColor="#0A0A0A"
          level="M"
        />
      </div>
      <h4 className="mt-4 font-display text-lg font-semibold text-[#0A0A0A]">{title}</h4>
      <p className="mt-1 text-xs text-[#6B6B6B] max-w-[180px] leading-relaxed">{subtitle}</p>
      <span className="mt-2 text-[11px] font-medium tracking-wider text-[#B8963E] tabular-nums">
        {BUSINESS_CONFIG.whatsappDisplay}
      </span>
    </div>
  );
};
