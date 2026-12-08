"use server";

import { Resend } from "resend";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactFormResult = {
	ok: boolean;
	message: string;
};

export async function submitContactForm(
	formData: FormData
): Promise<ContactFormResult> {
	// Silently accept honeypot bot submissions without sending email
	const website = String(formData.get("website") ?? "").trim();
	if (website) {
		return {
			ok: true,
			message: "Thanks for your message! I'll get back to you soon.",
		};
	}

	const name = String(formData.get("name") ?? "").trim();
	const email = String(formData.get("email") ?? "").trim();
	const message = String(formData.get("message") ?? "").trim();

	if (!name || !email || !message) {
		return {
			ok: false,
			message: "Please fill out your name, email, and message.",
		};
	}

	if (!EMAIL_REGEX.test(email)) {
		return {
			ok: false,
			message: "Please enter a valid email address.",
		};
	}

	if (name.length > 100 || message.length > 5000) {
		return {
			ok: false,
			message: "Message or name is too long. Please shorten it and try again.",
		};
	}

	const apiKey = process.env.RESEND_API_KEY;
	if (!apiKey) {
		console.error("RESEND_API_KEY is not configured.");
		return {
			ok: false,
			message:
				"Email service is not configured yet. Please reach out directly at gcal@gcal.dev.",
		};
	}

	const resend = new Resend(apiKey);
	const fromAddress =
		process.env.RESEND_FROM_EMAIL || "gcal.dev Contact <contact@gcal.dev>";
	const toAddress = process.env.CONTACT_TO_EMAIL || "gcal@gcal.dev";

	const { error } = await resend.emails.send({
		from: fromAddress,
		to: [toAddress],
		replyTo: email,
		subject: `Portfolio contact from ${name}`,
		text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
	});

	if (error) {
		console.error("Failed to send contact email via Resend:", error);
		return {
			ok: false,
			message:
				"Failed to send message. Please try again or email gcal@gcal.dev directly.",
		};
	}

	return {
		ok: true,
		message: "Thanks for your message! I'll get back to you soon.",
	};
}
export async function trackResumeInteraction(type: "download" | "view") {
	// Log the interaction
	console.log(`Resume ${type} recorded at ${new Date().toISOString()}`);

	// In a real implementation, you might:
	// - Save to a database (e.g., using Prisma, Drizzle, etc.)
	// - Send data to an analytics service (e.g., Google Analytics, Plausible)

	// Simulate potential async operation
	await new Promise((resolve) => setTimeout(resolve, 50)); // Small delay

	return { success: true, type, timestamp: new Date().toISOString() };
}
