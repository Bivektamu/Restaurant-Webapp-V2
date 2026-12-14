import React from 'react'
import { render } from '@testing-library/react'
import ContactForm from '../ContactForm'

describe('ContactForm', () => {
    it('declares the fields Netlify Forms needs to accept a submission', () => {
        const { container } = render(<ContactForm />)
        const form = container.querySelector('form')

        expect(form).toHaveAttribute('data-netlify', 'true')
        expect(form).toHaveAttribute('name', 'contactForm')
        expect(form).toHaveAttribute('action', '/')
        expect(form).toHaveAttribute('netlify-honeypot', 'bot-field')

        expect(container.querySelector('input[name="form-name"]')).toHaveValue(
            'contactForm'
        )
        expect(
            container.querySelector('input[name="bot-field"]')
        ).not.toBeNull()
        expect(
            container.querySelector('textarea[name="message"]')
        ).not.toBeNull()
    })
})
