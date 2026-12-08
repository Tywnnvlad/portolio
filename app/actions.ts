"use server";

import { headers } from "next/headers";
import { Resend } from "resend";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

// Best-effort in-memory per-IP sliding window (resets on serverless cold starts)
const submissionTimestamps = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
	const now = Date.now();
	const cutoff = now - RATE_LIMIT_WINDOW_MS;

	// Prune stale entries periodically to bound map size
	if (submissionTimestamps.size > 500) {
		for (const [key, timestamps] of submissionTimestamps) {
			const recent = timestamps.filter((t) => t > cutoff);
			if (recent.length === 0) {
				submissionTimestamps.delete(key);
			} else {
				submissionTimestamps.set(key, recent);
			}
		}
	}

	const recent = (submissionTimestamps.get(ip) ?? []).filter(
		(t) => t > cutoff
	);
	if (recent.length >= RATE_LIMIT_MAX) {
		submissionTimestamps.set(ip, recent);
		return true;
	}

	recent.push(now);
	submissionTimestamps.set(ip, recent);
	return false;
}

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

	const toAddress = process.env.CONTACT_TO_EMAIL || "gcal@gcal.dev";

	const headerList = await headers();
	const forwardedFor = headerList.get("x-forwarded-for");
	const clientIp =
		forwardedFor?.split(",")[0]?.trim() ||
		headerList.get("x-real-ip") ||
		"unknown";

	if (isRateLimited(clientIp)) {
		return {
			ok: false,
			message: `Too many messages sent recently. Please wait a bit or email ${toAddress} directly.`,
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

	if (email.length > 254 || !EMAIL_REGEX.test(email)) {
		return {
			ok: false,
			message: "Please enter a valid email address.",
		};
	}

	if (name.length > 100 || message.length > 5000) {
		return {
			ok: false,
			message:
				"Message or name is too long. Please shorten it and try again.",
		};
	}

	const apiKey = process.env.RESEND_API_KEY;
	if (!apiKey) {
		console.error("RESEND_API_KEY is not configured.");
		return {
			ok: false,
			message: `Email service is not configured yet. Please reach out directly at ${toAddress}.`,
		};
	}

	const resend = new Resend(apiKey);
	const fromAddress =
		process.env.RESEND_FROM_EMAIL || "gcal.dev Contact <contact@gcal.dev>";
	const safeSubjectName = name.replace(/[\r\n]+/g, " ");

	try {
		const { error } = await resend.emails.send({
			from: fromAddress,
			to: [toAddress],
			replyTo: email,
			subject: `Portfolio contact from ${safeSubjectName}`,
			text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
		});

		if (error) {
			console.error("Failed to send contact email via Resend:", error);
			return {
				ok: false,
				message: `Failed to send message. Please try again or email ${toAddress} directly.`,
			};
		}
	} catch (err) {
		console.error("Unexpected error sending contact email via Resend:", err);
		return {
			ok: false,
			message: `Failed to send message. Please try again or email ${toAddress} directly.`,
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
