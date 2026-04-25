import React, { useState, useEffect } from 'react';
import { bookingService } from '../services/BookingService';

const VetDetails = ({ vet }) => {
    // 1. دي اللي هتشيل الحجوزات وتحدث الشاشة فوراً
    const [myBookings, setMyBookings] = useState([]);

    // 2. أول ما الصفحة تفتح تجيب الحجوزات القديمة لليوزر
    useEffect(() => {
        bookingService.getMyBookings()
            .then(res => setMyBookings(res.data))
            .catch(err => console.error("Error fetching", err));
    }, []);

    // 3. فنكشن الحجز (بتناديها لما اليوزر يدوس Confirm)
    const handleConfirmBooking = async (formData) => {
        const payload = {
            vetId: vet.id,
            petKind: formData.petKind, // لازم تبعتيه "DOG" أو "CAT" كبيتال
            symptoms: formData.symptoms,
            bookingDate: formData.date + "T" + formData.time, // صيغة LocalDateTime
            notes: formData.notes,
            price: vet.price // السعر اللي إنتي ضفتيه في الـ Entity
        };

        try {
            const response = await bookingService.addBooking(payload);
            if (response.status === 200) {
                // السطر ده هو اللي بيخلي الحجز يظهر فوراً من غير ريفرش
                setMyBookings([...myBookings, response.data]); 
                alert("تم الحجز بنجاح!");
            }
        } catch (error) {
            alert("فشل الحجز، تأكدي من تسجيل الدخول");
        }
    };

    return (
        <div>
            {/* هنا الفورم بتاعتك وزرار الـ Confirm */}
            <button onClick={() => handleConfirmBooking(yourData)}>Confirm</button>

            {/* هنا بنعرض الحجوزات اللي في الـ state */}
            <div className="list">
                {myBookings.map(b => (
                    <div key={b.id} className="card">
                        <p>دكتور: {b.vetName}</p>
                        <p>السعر: {b.price} EGP</p>
                        <p>الحالة: {b.status}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};