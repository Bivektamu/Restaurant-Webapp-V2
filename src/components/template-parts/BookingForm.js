import React, { useState } from 'react'

function BookingForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        person: '',
    })

    const [isSubmitting, setIsSubmitting] = useState(false)

    const { name, email, phone, date, time, person } = formData

    // ReactModal.setAppElement('#root');

    const onChange = e =>
        setFormData({ ...formData, [e.target.name]: e.target.value })

    const onSubmit = e => {
        e.preventDefault()

        if (isSubmitting) return

        setIsSubmitting(true)

        fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                'form-name': 'bookForm',
                'bot-field': '',
                ...formData,
            }).toString(),
        })
            .then(() => alert('Success'))
            .catch(error => alert(error))
            .finally(() => setIsSubmitting(false))
    }

    return (
        <section id='booking-form'>
            <h1 className='heading'>Make Reservation</h1>

            <form
                method='POST'
                action='/'
                data-netlify='true'
                netlify-honeypot='bot-field'
                name='bookForm'
                onSubmit={onSubmit}
            >
                <input type='hidden' name='form-name' value='bookForm' />
                <p hidden>
                    <label>
                        Do not fill this out if you are human:
                        <input name='bot-field' />
                    </label>
                </p>
                <div className='wrapper '>
                    <label htmlFor='book-name'>Name</label>
                    <input
                        id='book-name'
                        required
                        type='text'
                        name='name'
                        value={name}
                        onChange={e => onChange(e)}
                    />
                </div>

                <div className='wrapper'>
                    <label htmlFor='book-email'>email</label>
                    <input
                        id='book-email'
                        required
                        type='email'
                        name='email'
                        value={email}
                        onChange={e => onChange(e)}
                    />
                </div>

                <div className='wrapper'>
                    <label htmlFor='book-phone'>phone</label>
                    <input
                        id='book-phone'
                        required
                        type='tel'
                        name='phone'
                        value={phone}
                        onChange={e => onChange(e)}
                    />
                </div>

                <div className='wrapper'>
                    <label htmlFor='book-date'>Pick date</label>
                    <input
                        id='book-date'
                        required
                        type='date'
                        name='date'
                        value={date}
                        onChange={e => onChange(e)}
                    />
                </div>

                <div className='wrapper'>
                    <label htmlFor='book-time'>pick time</label>
                    <select
                        id='book-time'
                        required
                        name='time'
                        value={time}
                        onChange={e => onChange(e)}
                    >
                        <option></option>
                        <option value='10'>10:00am</option>
                        <option value='12'>12:00pm</option>
                        <option value='14'>2:00pm</option>
                        <option value='16'>4:00pm</option>
                        <option value='18'>6:00pm</option>
                        <option value='20'>8:00pm</option>
                        <option value='22'>10:00pm</option>
                        <option value='24'>12:00am</option>
                    </select>
                </div>
                <div className='wrapper'>
                    <label htmlFor='book-person'>person</label>
                    <select
                        id='book-person'
                        required
                        name='person'
                        value={person}
                        onChange={e => onChange(e)}
                    >
                        <option></option>
                        <option value='2'>2</option>
                        <option value='3'>3</option>
                        <option value='4'>4</option>
                        <option value='5'>5</option>
                        <option value='6'>6</option>
                        <option value='7'>7</option>
                        <option value='8'>8</option>
                        <option value='9'>9</option>
                        <option value='10'>10</option>
                    </select>
                </div>
                <input
                    type='submit'
                    className='button submit'
                    value={isSubmitting ? 'Submitting...' : 'Submit'}
                    disabled={isSubmitting}
                />
            </form>
        </section>
    )
}

export default BookingForm
