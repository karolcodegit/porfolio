import React, { useState } from "react";
import InputField from "./InputField/InputField";
import Notification from "../Notification/Notification";

const Form = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);


    const data = {
      name: event.target.name.value,
      email: event.target.email.value,
      message: event.target.message.value,
    };

    const response = await fetch(
      "https://us-central1-karolznojkiewicz.cloudfunctions.net/sendgrid",
      {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      // console.error("Błąd podczas wysyłania e-maila:", response.statusText);
      setToastMessage("Błąd podczas wysyłania e-maila");
    } else {
      // console.log("E-mail wysłany pomyślnie");
      setToastMessage("E-mail wysłany pomyślnie");
      setName(""); // Wyczyść pole name
      setEmail(""); // Wyczyść pole email
      setMessage(""); // Wyczyść pole message
    }
  };

  return (
    <>
      <form className="w-full lg:p-6" onSubmit={handleSubmit}>
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8">
          <div className="sm:col-span-4">
            <InputField
              label="Imię"
              id="username"
              type="text"
              autoComplete="username"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <InputField
              label="E-mail"
              id="email"
              type="email"
              autoComplete="email"
              name="_replyto"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              Tag="textarea"
              label="Wiadomość"
              id="message"
              autoComplete="message"
              name="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button
              className="float-right bg-gray-300 text-gray-700 px-4 py-2 rounded-sm"
              type="submit"
              disabled={isSubmitting} // Przycisk jest wyłączony podczas wysyłania formularza
            >
              Wyślij
            </button>
          </div>
        </div>
      </form>
      {toastMessage && <Notification message={toastMessage} />}
    </>
  );
};

export default Form;
