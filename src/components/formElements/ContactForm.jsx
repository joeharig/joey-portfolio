import React, { useCallback, useReducer, useState } from 'react';
import { 
    VALIDATOR_REQUIRE, 
    VALIDATOR_EMAIL, 
    VALIDATOR_MINLENGTH
} from './validators';
import Input from './Input';
import './contact-form.scss';

const formReducer = (state, action) => {
    switch (action.type) {
        case 'INPUT_CHANGE':
            let formIsValid = true;
            for (const inputId in state.inputs) {
                if (inputId === action.inputId) {
                    formIsValid = formIsValid && action.isValid;
                } else {
                    formIsValid = formIsValid && state.inputs[inputId].isValid;
                }
            }
            return {
                ...state,
                inputs: {
                    ...state.inputs,
                    [action.inputId]: {
                        value: action.value,
                        isValid: action.isValid
                    }
                },
                isValid: formIsValid
            }
        default:
            return state;
    }
};

const ContactForm = () => {

    const [formState, dispatch] = useReducer(formReducer, {
        inputs: {
            name: {
                value: '',
                isValid: false
            },
            email: {
                value: '',
                isValid: false
            },
            subject: {
                value: '',
                isValid: false
            },
            message: {
                value: '',
                isValid: false
            }
        },
        isValid: false
    });
    const [status, setStatus] = useState('idle');

    const inputHandler = useCallback((id, value, isValid) => {
        dispatch({
            type: id !== 'submit' ? 'INPUT_CHANGE' : '',
            inputId: id,
            isValid: isValid,
            value: value
        });
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!formState.isValid || status === 'sending') return;

        setStatus('sending');
        try {
            const body = new URLSearchParams(new FormData(event.currentTarget)).toString();
            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body,
            });
            if (!response.ok) {
                throw new Error('Form submission failed');
            }
            setStatus('success');
        } catch (error) {
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <p className="form-status" role="status">
                Thanks, your message has been sent.
            </p>
        );
    }

    return (
        <form 
            className="contact-form"
            name="contact"
            method="post"
            action="/"
            onSubmit={handleSubmit}
        >
            <input 
                type="hidden" 
                name="form-name" 
                value="contact" 
            />
            <p hidden>
                <label>
                    Don't fill this out if you're human: <input name="bot-field" />
                </label>
            </p>
            <Input
                type="text"
                id="name"
                validators={[VALIDATOR_REQUIRE()]}
                placeholder="Full Name"
                errorText="Please enter a valid name"
                onInput={ inputHandler }
            />
            <Input
                type="text"
                id="email"
                validators={[
                    VALIDATOR_REQUIRE(),
                    VALIDATOR_EMAIL()
                ]}
                placeholder="Email"
                errorText="Please enter a valid email"
                onInput={ inputHandler }
            />
            <Input
                type="text"
                id="subject"
                validators={[VALIDATOR_REQUIRE()]}
                placeholder="Subject"
                errorText="Please enter a valid subject line"
                onInput={ inputHandler }
            />
            <Input
                type="textarea"
                id="message"
                validators={[VALIDATOR_REQUIRE(), VALIDATOR_MINLENGTH(5)]}
                placeholder="Message"
                errorText="Please enter a valid message"
                onInput={ inputHandler }
            />
            { status === 'error' && (
                <p className="form-status" role="alert">
                    Something went wrong. Please try again.
                </p>
            )}
            <button
                type="submit"
                disabled={ !formState.isValid || status === 'sending' }
                className={ `${formState.isValid ? "valid" : "disabled"} input_submit` }
            >
                Send
            </button>
        </form>
    );
};

export default ContactForm;
