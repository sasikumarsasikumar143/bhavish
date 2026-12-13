import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { MapPin } from 'lucide-react';
import { INVITATION_CONFIG } from '../config/invitationConfig';

interface LocationQRCodeProps {
  url?: string;
  caption?: string;
  size?: number;
  compact?: boolean;
}

export const LocationQRCode: React.FC<LocationQRCodeProps> = ({
  url = INVITATION_CONFIG.googleMapsUrl,
  caption = INVITATION_CONFIG.poster.qrCaption,
  size = 112,
  compact = false,
}) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${caption} — opens venue location in Google Maps`}
      className={`group inline-flex flex-col items-center rounded-2xl border border-[#c9a25e]/40 bg-white/95 text-center shadow-[0_12px_30px_-10px_rgba(37,41,64,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c9a25e] hover:shadow-[0_16px_36px_-10px_rgba(201,162,94,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a25e] ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      <div className="mb-1.5 flex items-center gap-1 text-[10px] font-semibold tracking-wider text-[#9c783b]">
        <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Scan for Location</span>
      </div>

      <div className="rounded-xl border border-[#f0e4cc] bg-white p-2">
        <QRCodeSVG
          value={url}
          size={size}
          bgColor="#FFFFFF"
          fgColor="#252940"
          level="H"
          includeMargin={false}
        />
      </div>

      <span className="mt-2 text-[10px] font-bold tracking-[0.14em] text-[#252940] uppercase group-hover:text-[#9c783b]">
        {caption}
      </span>
    </a>
  );
};
