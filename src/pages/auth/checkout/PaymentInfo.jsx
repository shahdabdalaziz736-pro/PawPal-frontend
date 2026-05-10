import React from 'react';

const PaymentInfo = ({ onNext, onBack }) => {
    return (
        <div className="p-10 text-center border-2 border-dashed border-gray-200 rounded-3xl">
            <h2 className="text-xl font-bold text-gray-400 uppercase tracking-widest">
                Payment Information Frame (Coming Soon)
            </h2>
            <div className="mt-6 flex justify-center gap-4">
                <button onClick={onBack} className="px-6 py-2 bg-gray-100 rounded-xl">Back</button>
                <button onClick={onNext} className="px-6 py-2 bg-[#78a19b] text-white rounded-xl">Next</button>
            </div>
        </div>
    );
};

export default PaymentInfo;