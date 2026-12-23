import React, { useState } from 'react'
 
export default function StudentRegistrationForm() {
    const [student, setStudent] = useState({
        fullName: '',
        email: '',
        course: '',
        phone: '',
        notes: ''
    });
 
    const [isRegistered, setIsRegistered] = useState(false);
 
    const handleChange = (e) => {
        const { name, value } = e.target;
        setStudent({
            ...student,
            [name]: value
        });
    }
 
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsRegistered(true);
    }
 
    return (
<div style={{ display: 'flex', gap: '40px', padding: '20px' }}>
<form
                onSubmit={handleSubmit}
                style={{
                    border: '2px solid black',
                    padding: '20px',
                    width: '320px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                }}
>
<input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={student.fullName}
                    onChange={handleChange}
                />
 
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={student.email}
                    onChange={handleChange}
                />
 
                <input
                    type="text"
                    name="course"
                    placeholder="Course"
                    value={student.course}
                    onChange={handleChange}
                />
 
                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={student.phone}
                    onChange={handleChange}
                />
 
                <input
                    type="text"
                    name="notes"
                    placeholder="Notes"
                    value={student.notes}
                    onChange={handleChange}
                />
 
                <button
                    type="submit"
                    style={{
                        border: '2px solid #00a8e8',
                        background: 'transparent',
                        color: '#00a8e8',
                        padding: '8px',
                        cursor: 'pointer'
                    }}
>
                    Register
</button>
</form>
 
            <div style={{ width: '260px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
<div>
<p>{student.fullName}</p>
<p>{student.email}</p>
<p>{student.course}</p>
<p>{student.phone}</p>
<p>{student.notes}</p>
</div>
 
                {isRegistered && (
<h2 style={{ color: '#00a8e8', margin: 0 }}>
                        Student registered
</h2>
                )}
</div>
</div>
    )
}