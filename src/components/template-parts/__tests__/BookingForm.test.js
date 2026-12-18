import React from 'react'
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import BookingForm from '../BookingForm'

const originalFetch = global.fetch

describe('BookingForm', () => {
    beforeEach(() => {
        jest.spyOn(window, 'alert').mockImplementation(() => {})
    })

    afterEach(() => {
        jest.restoreAllMocks()

        if (originalFetch) {
            global.fetch = originalFetch
        } else {
            delete global.fetch
        }
    })

    it('associates every visible label with its control and uses valid input types', () => {
        render(<BookingForm />)

        const name = screen.getByLabelText('Name')
        const email = screen.getByLabelText(/^email$/i)
        const phone = screen.getByLabelText(/^phone$/i)
        const date = screen.getByLabelText(/pick date/i)
        const time = screen.getByLabelText(/pick time/i)
        const person = screen.getByLabelText(/^person$/i)

        expect(name).toHaveAttribute('name', 'name')
        expect(email).toHaveAttribute('type', 'email')
        expect(phone).toHaveAttribute('type', 'tel')
        expect(date).toHaveAttribute('type', 'date')
        expect(time.tagName).toBe('SELECT')
        expect(person.tagName).toBe('SELECT')
    })

    it('prevents native submit and disables the button while sending', async () => {
        let resolveFetch

        global.fetch = jest.fn(
            () =>
                new Promise(resolve => {
                    resolveFetch = resolve
                })
        )

        render(<BookingForm />)

        const submit = screen.getByRole('button', { name: 'Submit' })
        const dispatched = fireEvent.submit(submit.closest('form'))

        // fireEvent returns false when the event's default was prevented.
        expect(dispatched).toBe(false)
        expect(global.fetch).toHaveBeenCalledTimes(1)
        expect(submit).toBeDisabled()
        expect(submit).toHaveValue('Submitting...')

        const [, options] = global.fetch.mock.calls[0]
        const body = new URLSearchParams(options.body)
        expect(body.get('form-name')).toBe('bookForm')
        expect(body.get('bot-field')).toBe('')

        await act(async () => {
            resolveFetch()
        })

        await waitFor(() => expect(submit).not.toBeDisabled())
        expect(window.alert).toHaveBeenCalledWith('Success')
    })
})
