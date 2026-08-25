import React, { useRef } from "react";
import Card from "./Card";

const FormRef = () => {
    const fullNameRef = useRef(null);
    const emailRef = useRef(null);
    const passwordRef = useRef(null);
    const passwordConfirmationRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = {
            fullName: fullNameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value,
            passwordConfirmation: passwordConfirmationRef.current.value,
        };
        console.log("Submitted with useRef:", formData);
    };
    return (
        <Card>
            <h2>
                Form with useRef (Section 2)
            </h2>
            <form id="info-form" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="full_name">Full Name:</label>
                    <input type="text" id="full_name" name="full_name" ref={fullNameRef} />
                </div>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" name="email" ref={emailRef} />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" name="password" ref={passwordRef} />
                </div>
                <div>
                    <label htmlFor="password_confirmation">Password Confirmation:</label>
                    <input
                        type="password"
                        id="password_confirmation"
                        name="password_confirmation"
                        ref={passwordConfirmationRef}
                    />
                </div>
                <button type="submit">Submit</button>
            </form>
        </Card >
    );
};

export default FormRef;