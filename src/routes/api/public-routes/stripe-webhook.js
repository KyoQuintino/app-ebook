import { createFileRoute } from "@tanstack/react-router";

// Stripe calls this URL directly, so it lives under the public-routes prefix and
// proves itself with its signature. The server-only imports stay inside the handler.
export const Route = createFileRoute("/api/public-routes/stripe-webhook")({
  server: {
    handlers: {
      POST: async ({ request, context }) => {
        const { verifyStripeSignature, grantPurchase } = await import("@/lib/stripe.server");

        const event = await verifyStripeSignature({ request });
        if (!event) return Response.json({ error: "Unauthorized" }, { status: 401 });

        const session = event?.data?.object;
        if (
          event?.type === "checkout.session.completed" ||
          event?.type === "checkout.session.async_payment_succeeded"
        ) {
          try {
            const result = await grantPurchase(context.getBase44().asServiceRole, session);
            console.log("stripe_webhook", event.type, session?.id, result.granted);
          } catch (error) {
            console.error("stripe_webhook_error", session?.id, error?.message);
          }
        }

        return Response.json({ received: true });
      },
    },
  },
});