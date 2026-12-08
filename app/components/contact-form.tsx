"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useRef, useState, type FormEvent } from "react";
import { submitContactForm, type ContactFormResult } from "../actions";

export default function ContactForm() {
	const [pending, setPending] = useState(false);
	const [status, setStatus] = useState<ContactFormResult | null>(null);
	const formRef = useRef<HTMLFormElement>(null);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget);

		setPending(true);
		setStatus(null);
		try {
			const response = await submitContactForm(formData);
			setStatus(response);
			if (response.ok) {
				formRef.current?.reset();
			}
		} catch {
			setStatus({
				ok: false,
				message:
					"Something went wrong. Please try again or email gcal@gcal.dev directly.",
			});
		} finally {
			setPending(false);
		}
	}

	return (
		<Card className="p-6 bg-black/50 border-gray-800 text-white backdrop-blur-sm">
			<form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
				{/* Honeypot field for spam bots */}
				<input
					type="text"
					name="website"
					tabIndex={-1}
					autoComplete="off"
					aria-hidden="true"
					className="hidden"
				/>
				<div>
					<label
						htmlFor="name"
						className="block text-sm font-medium mb-2 text-gray-200">
						Name
					</label>
					<Input
						id="name"
						name="name"
						placeholder="Your name"
						required
						maxLength={100}
						className="bg-black/30 border-gray-700 text-white placeholder:text-gray-500"
					/>
				</div>
				<div>
					<label
						htmlFor="email"
						className="block text-sm font-medium mb-2 text-gray-200">
						Email
					</label>
					<Input
						id="email"
						name="email"
						type="email"
						placeholder="you@example.com"
						required
						maxLength={254}
						className="bg-black/30 border-gray-700 text-white placeholder:text-gray-500"
					/>
				</div>
				<div>
					<label
						htmlFor="message"
						className="block text-sm font-medium mb-2 text-gray-200">
						Message
					</label>
					<Textarea
						id="message"
						name="message"
						placeholder="Tell me about your project or just say hi..."
						rows={5}
						required
						maxLength={5000}
						className="bg-black/30 border-gray-700 text-white placeholder:text-gray-500"
					/>
				</div>
				<Button
					type="submit"
					className="w-full bg-white text-gray-900 hover:bg-blue-500 hover:text-white transition-colors"
					disabled={pending}>
					{pending ? "Sending..." : "Send Message"}
				</Button>
				{status && (
					<p
						role={status.ok ? "status" : "alert"}
						className={`text-sm text-center mt-4 ${
							status.ok ? "text-emerald-400" : "text-red-400"
						}`}>
						{status.message}
					</p>
				)}
			</form>
		</Card>
	);
}
