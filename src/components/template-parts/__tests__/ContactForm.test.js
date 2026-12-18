import React from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import ContactForm from '../ContactForm'

const fillForm = container => {
    fireEvent.change(container.querySelector('input[name="name"]'), {
        target: { value: 'Bivek' },
    })
    fireEvent.change(container.querySelector('input[name="email"]'), {
        target: { value: 'bivek@example.com' },
    })
    fireEvent.change(container.querySelector('input[name="phone"]'), {
        target: { value: '9800000000' },
    })
    fireEvent.change(container.querySelector('textarea[name="message"]'), {
        target: { value: 'Hello there' },
    })
}

describe('ContactForm', () => {
    beforeEach(() => {
        global.fetch = jest.fn()
    })

    afterEach(() => {
        delete global.fetch
    })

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

    it('associates every visible label with its control', () => {
        render(<ContactForm />)

        expect(screen.getByLabelText('Name')).toHaveAttribute('name', 'name')
        expect(screen.getByLabelText(/^email$/i)).toHaveAttribute(
            'name',
            'email'
        )
        expect(screen.getByLabelText(/^phone$/i)).toHaveAttribute(
            'name',
            'phone'
        )
        expect(screen.getByLabelText('Message')).toHaveAttribute(
            'name',
            'message'
        )
    })

    it('uses valid input types and keeps fields controlled', () => {
        const { container } = render(<ContactForm />)

        expect(container.querySelector('input[name="email"]')).toHaveAttribute(
            'type',
            'email'
        )
        expect(container.querySelector('input[name="phone"]')).toHaveAttribute(
            'type',
            'tel'
        )

        fillForm(container)

        expect(container.querySelector('input[name="name"]')).toHaveValue(
            'Bivek'
        )
        expect(container.querySelector('textarea[name="message"]')).toHaveValue(
            'Hello there'
        )
    })

    it('prevents default, posts a urlencoded body and locks submit while pending', async () => {
        let resolveFetch
        global.fetch.mockReturnValue(
            new Promise(resolve => {
                resolveFetch = resolve
            })
        )

        const { container } = render(<ContactForm />)
        fillForm(container)

        const notPrevented = fireEvent.submit(container.querySelector('form'))

        expect(notPrevented).toBe(false)
        expect(global.fetch).toHaveBeenCalledTimes(1)

        const [url, options] = global.fetch.mock.calls[0]
        expect(url).toBe('/')
        expect(options.method).toBe('POST')
        expect(options.headers['Content-Type']).toBe(
            'application/x-www-form-urlencoded'
        )
        expect(options.body).toContain('form-name=contactForm')
        expect(options.body).toContain('name=Bivek')
        expect(options.body).toContain('email=bivek%40example.com')
        expect(options.body).toContain('phone=9800000000')
        expect(options.body).toContain('message=Hello+there')

        expect(screen.getByDisplayValue('Sending...')).toBeDisabled()

        resolveFetch({ ok: true, status: 200 })

        await waitFor(() =>
            expect(screen.getByRole('status')).toBeInTheDocument()
        )
        expect(screen.getByDisplayValue('Submit')).not.toBeDisabled()
        expect(container.querySelector('input[name="name"]')).toHaveValue('')
    })

    it('ignores a second submit while the first is pending', () => {
        global.fetch.mockReturnValue(new Promise(() => {}))

        const { container } = render(<ContactForm />)
        fillForm(container)

        const form = container.querySelector('form')
        fireEvent.submit(form)
        fireEvent.submit(form)

        expect(global.fetch).toHaveBeenCalledTimes(1)
    })

    it('shows an error and re-enables submit when the request fails', async () => {
        global.fetch.mockRejectedValue(new Error('network down'))

        const { container } = render(<ContactForm />)
        fillForm(container)
        fireEvent.submit(container.querySelector('form'))

        await waitFor(() =>
            expect(screen.getByRole('alert')).toBeInTheDocument()
        )
        expect(screen.getByDisplayValue('Submit')).not.toBeDisabled()
    })

    it('shows an error when Netlify responds with a failure status', async () => {
        global.fetch.mockResolvedValue({ ok: false, status: 400 })

        const { container } = render(<ContactForm />)
        fillForm(container)
        fireEvent.submit(container.querySelector('form'))

        await waitFor(() =>
            expect(screen.getByRole('alert')).toBeInTheDocument()
        )
    })
})
