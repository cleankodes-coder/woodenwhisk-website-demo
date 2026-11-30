import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { CATERING_PRODUCTS } from '../data/businessCatalog';
import { useDemo } from '../context/DemoContext';
import { CateringEnquiry, QuoteLineItem } from '../types/demo';
import { formatAud } from '../utils/policyAndFormat';

interface QuoteBuilderModalProps {
  enquiry: CateringEnquiry;
  onClose: () => void;
  onCreated?: (quoteNumber: string) => void;
}

export const QuoteBuilderModal: React.FC<QuoteBuilderModalProps> = ({
  enquiry,
  onClose,
  onCreated,
}) => {
  const { state, createQuotation } = useDemo();

  const [lineItems, setLineItems] = useState<QuoteLineItem[]>(() =>
    enquiry.selectedItems.map((item, idx) => ({
      id: `ql-${idx}-${Date.now()}`,
      productId: item.productId,
      description: item.name,
      quantity: item.quantity,
      unitPriceAud: item.unitPriceAud,
      isVerifiedPrice: item.isVerifiedPrice,
    }))
  );
  const [deliveryChargeAud, setDeliveryChargeAud] = useState<number>(
    enquiry.fulfilmentMode === 'Delivery' ? state.policySettings.illustrativeDeliveryFeeAud : 0
  );
  const [deliveryChargeNote, setDeliveryChargeNote] = useState<string>(
    enquiry.fulfilmentMode === 'Delivery'
      ? 'Illustrative delivery charge (subject to manager confirmation)'
      : 'Collection from Shop 7 & 8, 38–46 Albany Street'
  );
  const [includeIllustrativeGst, setIncludeIllustrativeGst] = useState<boolean>(
    state.policySettings.applyIllustrativeGst
  );
  const [specialInstructions, setSpecialInstructions] = useState<string>(
    enquiry.allergiesAndInstructions || ''
  );
  const [addProdId, setAddProdId] = useState<string>(CATERING_PRODUCTS[0].id);

  const subtotal = lineItems.reduce((s, l) => s + l.quantity * l.unitPriceAud, 0);
  const gst = includeIllustrativeGst
    ? Number((((subtotal + deliveryChargeAud) * state.policySettings.gstRatePercent) / 100).toFixed(2))
    : 0;
  const total = subtotal + deliveryChargeAud + gst;

  const handleAddCatalogLine = () => {
    const prod = CATERING_PRODUCTS.find((p) => p.id === addProdId);
    if (!prod) return;
    setLineItems((prev) => [
      ...prev,
      {
        id: `ql-${Date.now()}`,
        productId: prod.id,
        description: prod.name,
        quantity: prod.minQuantity,
        unitPriceAud: prod.unitPriceAud,
        isVerifiedPrice: prod.isVerifiedPrice,
      },
    ]);
  };

  const handleSave = (submitForApproval: boolean) => {
    if (lineItems.length === 0) return;
    const created = createQuotation({
      enquiryId: enquiry.id,
      lineItems,
      deliveryChargeAud,
      deliveryChargeNote,
      includeIllustrativeGst,
      specialInstructions,
      submitForApproval,
    });
    onCreated?.(created.quoteNumber);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Prepare Quotation for ${enquiry.referenceId}`}
      className="fixed inset-0 z-50 bg-[#033E35]/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white rounded-2xl max-w-3xl w-full border border-[#E6EAE6] shadow-2xl overflow-hidden my-6">
        <div className="bg-[#F7F8F6] border-b border-[#E6EAE6] px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#075346] font-mono font-semibold">{enquiry.referenceId}</p>
            <h2 className="text-lg font-semibold text-[#202D27] font-sans">
              Prepare Quotation Draft — {enquiry.customerName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quotation builder"
            className="p-1.5 rounded-lg border border-[#E6EAE6] bg-white text-[#66736E] hover:text-[#202D27]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#202D27]">Quotation Line Items</p>
            <div className="space-y-2">
              {lineItems.map((line) => (
                <div
                  key={line.id}
                  className="grid grid-cols-12 gap-2 items-center p-2.5 rounded-xl bg-[#F7F8F6] border border-[#E6EAE6] text-xs"
                >
                  <div className="col-span-12 sm:col-span-5">
                    <input
                      type="text"
                      value={line.description}
                      onChange={(e) =>
                        setLineItems((prev) =>
                          prev.map((l) =>
                            l.id === line.id ? { ...l, description: e.target.value } : l
                          )
                        )
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg border border-[#E6EAE6] bg-white font-medium text-[#202D27]"
                    />
                    <span className="text-[10px] text-[#66736E]">
                      {line.isVerifiedPrice ? 'Verified catalog price' : 'Demo estimate'}
                    </span>
                  </div>
                  <div className="col-span-4 sm:col-span-2">
                    <input
                      type="number"
                      min={1}
                      value={line.quantity}
                      onChange={(e) =>
                        setLineItems((prev) =>
                          prev.map((l) =>
                            l.id === line.id
                              ? { ...l, quantity: Math.max(1, Number(e.target.value) || 1) }
                              : l
                          )
                        )
                      }
                      aria-label="Line quantity"
                      className="w-full px-2 py-1.5 rounded-lg border border-[#E6EAE6] bg-white font-mono tabular-nums text-right"
                    />
                  </div>
                  <div className="col-span-4 sm:col-span-2">
                    <input
                      type="number"
                      min={0}
                      step="0.10"
                      value={line.unitPriceAud}
                      onChange={(e) =>
                        setLineItems((prev) =>
                          prev.map((l) =>
                            l.id === line.id
                              ? { ...l, unitPriceAud: Math.max(0, Number(e.target.value) || 0) }
                              : l
                          )
                        )
                      }
                      aria-label="Unit price AUD"
                      className="w-full px-2 py-1.5 rounded-lg border border-[#E6EAE6] bg-white font-mono tabular-nums text-right"
                    />
                  </div>
                  <div className="col-span-3 sm:col-span-2 text-right font-mono tabular-nums font-semibold text-[#202D27]">
                    {formatAud(line.quantity * line.unitPriceAud)}
                  </div>
                  <div className="col-span-1 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        setLineItems((prev) => prev.filter((l) => l.id !== line.id))
                      }
                      aria-label="Remove line item"
                      className="p-1 text-[#66736E] hover:text-[#C65F54]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <select
                value={addProdId}
                onChange={(e) => setAddProdId(e.target.value)}
                className="flex-1 min-w-[200px] px-3 py-2 text-xs rounded-lg border border-[#E6EAE6] bg-white"
              >
                {CATERING_PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {formatAud(p.unitPriceAud)} ({p.unitLabel})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAddCatalogLine}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#E6EAE6] text-xs font-semibold hover:bg-[#F7F8F6]"
              >
                <Plus className="w-3.5 h-3.5 text-[#075346]" />
                Add Item
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#E6EAE6]">
            <div>
              <label className="block text-xs font-semibold text-[#202D27] mb-1">
                Illustrative Delivery Charge (AUD)
              </label>
              <input
                type="number"
                min={0}
                step="1"
                value={deliveryChargeAud}
                onChange={(e) => setDeliveryChargeAud(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#E6EAE6] font-mono tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202D27] mb-1">
                Delivery / Fulfilment Note
              </label>
              <input
                type="text"
                value={deliveryChargeNote}
                onChange={(e) => setDeliveryChargeNote(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#E6EAE6]"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-[#66736E]">
            <input
              type="checkbox"
              checked={includeIllustrativeGst}
              onChange={(e) => setIncludeIllustrativeGst(e.target.checked)}
              className="rounded border-[#E6EAE6]"
            />
            <span>
              Apply illustrative {state.policySettings.gstRatePercent}% GST calculation (requires
              client confirmation in production)
            </span>
          </label>

          <div>
            <label className="block text-xs font-semibold text-[#202D27] mb-1">
              Special &amp; Dietary Instructions
            </label>
            <textarea
              rows={2}
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#E6EAE6]"
            />
          </div>

          <div className="bg-[#F7F8F6] border border-[#E6EAE6] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
            <div className="text-xs text-[#66736E] space-y-0.5">
              <p className="font-mono tabular-nums">
                Subtotal: {formatAud(subtotal)} · Delivery: {formatAud(deliveryChargeAud)} · GST:{' '}
                {formatAud(gst)}
              </p>
              <p>Note: Staff cannot finalize or approve quotes; Manager review is required.</p>
            </div>
            <div className="font-mono text-lg font-semibold text-[#075346] tabular-nums">
              Total: {formatAud(total)}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#F7F8F6] border-t border-[#E6EAE6] flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[#E6EAE6] bg-white text-xs font-medium text-[#202D27]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={lineItems.length === 0}
            onClick={() => handleSave(false)}
            className="px-4 py-2 rounded-lg border border-[#075346] text-[#075346] bg-white text-xs font-semibold hover:bg-[#075346]/5 disabled:opacity-40"
          >
            Save as Draft
          </button>
          <button
            type="button"
            disabled={lineItems.length === 0}
            onClick={() => handleSave(true)}
            className="px-4 py-2 rounded-lg bg-[#075346] text-white text-xs font-semibold hover:bg-[#033E35] disabled:opacity-40"
          >
            Submit for Manager Approval
          </button>
        </div>
      </div>
    </div>
  );
};
