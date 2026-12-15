import { useState } from "react";
import { useSubmit } from "@formspree/react";
import { isSubmissionError } from "@formspree/core";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { ArrowUpRight } from "lucide-react";
import { contactSchema, type ContactFormData } from "./contactSchema";
import styles from "./Contact.module.css";

const messageLimit = 500;

export default function Contact() {
  const submit = useSubmit<ContactFormData>("xzeggogj");
  const [sent, setSent] = useState(false);
  const {
    control,
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
  });

  const message = useWatch({
    control,
    name: "message",
    defaultValue: "",
  });

  async function onSubmit(data: ContactFormData) {
    setSent(false);
    try {
      const result = await submit(data);
      if (isSubmissionError(result)) {
        let hasFieldError = false;
        for (const [field, issues] of result.getAllFieldErrors()) {
          if (Object.hasOwn(data, field) && issues.length > 0) {
            setError(field, { message: issues[0].message });
            hasFieldError = true;
          }
        }
        if (!hasFieldError || result.getFormErrors().length > 0) {
          setError("root", {
            message: "Your message wasn't sent. Please try again in a moment.",
          });
        }
        return;
      }
      reset();
      setSent(true);
    } catch {
      setError("root", {
        message:
          "Couldn’t confirm delivery. Check your connection and try again.",
      });
    }
  }

  return (
    <section
      className={styles.contact}
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Contact</p>
          <h2 id="contact-heading">
            Get in <em>touch.</em>
          </h2>
          <p>
            Have a project in mind? Tell me what you’re working on and where you
            could use a hand.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          onChange={() => setSent(false)}
          className={styles.form}
          noValidate
        >
          <div className={styles.pair}>
            <div>
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                autoComplete="name"
                required
                maxLength={100}
                readOnly={isSubmitting}
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName && "name-error"}
                {...register("fullName")}
              />
              {errors.fullName && (
                <p id="name-error" role="alert">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                readOnly={isSubmitting}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email && "email-error"}
                {...register("email")}
              />
              {errors.email && (
                <p id="email-error" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="contact-subject">Project type</label>
            <input
              id="contact-subject"
              required
              maxLength={100}
              readOnly={isSubmitting}
              aria-invalid={!!errors.subject}
              aria-describedby={errors.subject && "subject-error"}
              {...register("subject")}
            />
            {errors.subject && (
              <p id="subject-error" role="alert">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              rows={4}
              required
              maxLength={messageLimit}
              readOnly={isSubmitting}
              aria-invalid={!!errors.message}
              aria-describedby={
                errors.message ? "message-count message-error" : "message-count"
              }
              {...register("message")}
            />
            <p id="message-count" className={styles.characterCount}>
              {message.length}/{messageLimit} characters
            </p>
            {errors.message && (
              <p id="message-error" role="alert">
                {errors.message.message}
              </p>
            )}
          </div>
          <div className={styles.actions}>
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : "Send message"}
              <ArrowUpRight size={20} aria-hidden="true" />
            </button>
            <p role="status">
              {sent && "Thanks for getting in touch. Your message was sent."}
            </p>
            {errors.root && <p role="alert">{errors.root.message}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
