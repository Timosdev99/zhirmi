import "server-only";

type NotificationInput = {
  apiKey: string;
  subject: string;
  text: string;
};

export async function sendNotification({
  apiKey,
  subject,
  text,
}: NotificationInput) {
  const to = process.env.NOTIFICATION_TO_EMAIL ?? "zhirmitech@gmail.com";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.RESEND_FROM_EMAIL ??
          "Zhirmitech Website <website@zhirmitech.com>",
        to: [to],
        subject,
        text,
      }),
    });

    if (!response.ok) {
      console.error(
        "Notification email failed:",
        response.status,
        await response.text(),
      );
    }
  } catch (error) {
    console.error("Notification email failed:", error);
  }
}
