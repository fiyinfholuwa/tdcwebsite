const TDC_WHATSAPP_NUMBER = '2347055778282';

export interface WhatsAppField {
  label: string;
  value: string;
}

export function buildWhatsAppInquiryUrl(requestType: string, fields: WhatsAppField[]) {
  const message = [
    'Hello The Dr.3pleA Company,',
    '',
    `NEW ${requestType.toUpperCase()} INQUIRY`,
    '--------------------------------',
    ...fields.map(({ label, value }) => `${label}: ${value.trim() || 'Not provided'}`),
    '',
    'Sent from the TDC website.',
  ].join('\n');

  return `https://wa.me/${TDC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
