'use client';

import { useState } from 'react';
import EnquiryForm from './EnquiryForm';
import Button from './Button';

interface EnquiryModalProps {
  birdId: string;
  birdName: string;
}

export default function EnquiryModal({ birdId, birdName }: EnquiryModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="primary" size="lg" onClick={() => setOpen(true)}>
        Enquire to Purchase
      </Button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-lg relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl font-bold">&times;</button>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Enquire About {birdName}</h2>
            <p className="text-gray-500 text-sm mb-6">Fill in your details and we&apos;ll get back to you promptly.</p>
            <EnquiryForm birdId={birdId} birdName={birdName} />
          </div>
        </div>
      )}
    </>
  );
}
