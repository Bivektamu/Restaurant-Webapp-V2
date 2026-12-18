import React, { useState } from 'react'

const emptyForm = {
    name: '',
    email: '',
    phone: '',
    message: '',
}

function ContactForm() {
    const [formData, setFormData] = useState(emptyForm)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [status, setStatus] = useState(null)

    const { name, email, phone, message } = formData

    const onChange = e =>
        setFormData({ ...formData, [e.target.name]: e.target.value })

    const onSubmit = e => {
        e.preventDefault()

        if (isSubmitting) return

        setIsSubmitting(true)
        setStatus(null)

        fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                'form-name': 'contactForm',
                'bot-field': '',
                ...formData,
            }).toString(),
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Submission failed (${response.status})`)
                }
                setFormData(emptyForm)
                setStatus('success')
            })
            .catch(() => setStatus('error'))
            .finally(() => setIsSubmitting(false))
    }

    return (
        <section id='contact-form'>
            <div className='wrapper'>
                <h1 className='heading'>Get in Touch</h1>
                <form
                    method='post'
                    action='/'
                    netlify-honeypot='bot-field'
                    data-netlify='true'
                    name='contactForm'
                    onSubmit={onSubmit}
                >
                    <input type='hidden' name='form-name' value='contactForm' />
                    <p hidden>
                        <label>
                            Do not fill this out if you are human:
                            <input name='bot-field' />
                        </label>
                    </p>
                    <div className='wrapper '>
                        <label htmlFor='contact-name'>Name</label>
                        <input
                            id='contact-name'
                            required
                            type='text'
                            name='name'
                            value={name}
                            onChange={onChange}
                        />
                    </div>

                    <div className='wrapper'>
                        <label htmlFor='contact-email'>email</label>
                        <input
                            id='contact-email'
                            required
                            type='email'
                            name='email'
                            value={email}
                            onChange={onChange}
                        />
                    </div>

                    <div className='wrapper'>
                        <label htmlFor='contact-phone'>phone</label>
                        <input
                            id='contact-phone'
                            required
                            type='tel'
                            name='phone'
                            value={phone}
                            onChange={onChange}
                        />
                    </div>

                    <div className='wrapper'>
                        <label htmlFor='contact-message'>Message</label>
                        <textarea
                            id='contact-message'
                            name='message'
                            value={message}
                            onChange={onChange}
                        ></textarea>
                    </div>

                    {status === 'success' && (
                        <p role='status'>
                            Thanks for reaching out — we will get back to you
                            soon.
                        </p>
                    )}
                    {status === 'error' && (
                        <p role='alert'>
                            Sorry, your message could not be sent. Please try
                            again.
                        </p>
                    )}

                    <input
                        type='submit'
                        className='button submit'
                        value={isSubmitting ? 'Sending...' : 'Submit'}
                        disabled={isSubmitting}
                    />
                </form>
            </div>
        </section>
    )
}

export default ContactForm
