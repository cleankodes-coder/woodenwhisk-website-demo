import React from 'react';
import { Printer, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessCatalog';
import { DemoQuotation } from '../types/demo';
import { formatAud, formatDisplayDate } from '../utils/policyAndFormat';

interface PrintableQuoteModalProps {
  quote: DemoQuotation;
  onClose: () => void;
}

export const PrintableQuoteModal: React.FC<PrintableQuoteModalProps> = ({ quote, onClose }) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Printable Quotation ${quote.quoteNumber}`}
      className="fixed inset-0 z-50 bg-[#033E35]/55 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white rounded-2xl max-w-3xl w-full border border-[#E6EAE6] shadow-2xl overflow-hidden my-6">
        {/* Non-print Action Bar */}
        <div className="no-print bg-[#033E35] text-white px-5 py-3 flex items-center justify-between gap-4">
          <span className="text-xs font-medium text-white/85 font-mono">
            Quotation Document · {quote.quoteNumber}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#EFC4A2] text-[#033E35] text-xs font-semibold hover:bg-[#f4d2b7]"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quote preview"
              className="p-1.5 rounded-lg text-white/75 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Business Document */}
        <div className="relative p-8 sm:p-10 space-y-6 bg-white text-[#202D27]">
          {/* Explicit Required DEMO Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <span className="font-editorial text-7xl sm:text-8xl font-bold tracking-[0.25em] text-[#075346]/[0.05] -rotate-12">
              DEMO
            </span>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E6EAE6] pb-6">
            <div>
              <p className="text-xs font-mono text-[#075346] font-semibold">
                DEMO QUOTATION DOCUMENT — NOT A LIVE INVOICE
              </p>
              <h2 className="font-editorial text-3xl font-semibold text-[#202D27] mt-1">
                {BUSINESS_INFO.name}
              </h2>
              <p className="text-xs text-[#66736E] mt-1">
                {BUSINESS_INFO.fullAddress} · {BUSINESS_INFO.phoneDisplay} · {BUSINESS_INFO.email}
              </p>
            </div>
            <div className="sm:text-right space-y-0.5 text-xs">
              <p className="font-mono text-base font-semibold text-[#075346]">
                {quote.quoteNumber}
              </p>
              <p className="text-[#66736E]">Linked Enquiry: {quote.enquiryRef}</p>
              <p className="text-[#66736E]">
                Valid Until: {formatDisplayDate(quote.validUntilDate)}
              </p>
              <p className="font-semibold text-[#202D27] pt-1">Status: {quote.status}</p>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-wider font-semibold text-[#66736E]">
                Prepared For
              </p>
              <p className="font-semibold text-[#202D27]">{quote.customerName}</p>
              {quote.company && <p className="text-xs text-[#202D27]">{quote.company}</p>}
              <p className="text-xs text-[#66736E]">{quote.customerEmail}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-wider font-semibold text-[#66736E]">
                Event Schedule
              </p>
              <p className="font-semibold text-[#202D27]">
                {formatDisplayDate(quote.eventDate)} at {quote.serviceTime}
              </p>
              <p className="text-xs text-[#66736E]">
                {quote.guestCount} guests · {quote.fulfilmentMode}
                {quote.deliveryAddress ? ` (${quote.deliveryAddress})` : ''}
              </p>
            </div>
          </div>

          <div className="relative z-10 border border-[#E6EAE6] rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#F7F8F6] text-xs text-[#66736E] border-b border-[#E6EAE6]">
                <tr>
                  <th className="text-left px-4 py-2.5 font-semibold">Description</th>
                  <th className="text-right px-4 py-2.5 font-semibold">Qty</th>
                  <th className="text-right px-4 py-2.5 font-semibold">Unit Price</th>
                  <th className="text-right px-4 py-2.5 font-semibold">Line Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EAE6]">
                {quote.lineItems.map((line) => (
                  <tr key={line.id}>
                    <td className="px-4 py-2.5">
                      <p className="font-medium text-[#202D27]">{line.description}</p>
                      <p className="text-[11px] text-[#66736E]">
                        {line.isVerifiedPrice ? 'Verified menu rate' : 'Demo estimate'}
                      </p>
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums">
                      {line.quantity}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums">
                      {formatAud(line.unitPriceAud)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums font-medium">
                      {formatAud(line.quantity * line.unitPriceAud)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row justify-between gap-6 border-t border-[#E6EAE6] pt-4">
            <div className="space-y-2 text-xs text-[#66736E] max-w-md">
              <p className="font-semibold text-[#202D27]">Special Instructions &amp; Approval</p>
              <p>{quote.specialInstructions || 'None noted.'}</p>
              <p className="text-[11px] text-[#66736E] pt-1">
                Prepared by: {quote.preparedByName}
                {quote.approvedByName ? ` · Approved by: ${quote.approvedByName}` : ''}
              </p>
            </div>

            <div className="w-full sm:w-64 space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#66736E]">Items Subtotal</span>
                <span className="font-mono tabular-nums">{formatAud(quote.subtotalAud)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#66736E]">Delivery Charge</span>
                <span className="font-mono tabular-nums">{formatAud(quote.deliveryChargeAud)}</span>
              </div>
              <p className="text-[11px] text-[#66736E]">{quote.deliveryChargeNote}</p>
              <div className="flex justify-between">
                <span className="text-[#66736E]">
                  Tax ({quote.includeIllustrativeGst ? 'Illustrative 10% GST' : 'Not applied'})
                </span>
                <span className="font-mono tabular-nums">{formatAud(quote.gstAmountAud)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E6EAE6] font-semibold text-[#075346] text-base">
                <span>Indicative Total (AUD)</span>
                <span className="font-mono tabular-nums">{formatAud(quote.totalAud)}</span>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-[11px] text-[#66736E] border-t border-[#E6EAE6] pt-4">
            DEMO WATERMARK: Generated in Zavyo AI Studio’s preview for The Wooden Whisk. Not an
            official tax invoice or binding contract. Severe allergy requirements must be confirmed
            directly with café management.
          </p>
        </div>
      </div>
    </div>
  );
};
