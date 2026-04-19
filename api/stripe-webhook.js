import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

export const config = { api: { bodyParser: false } };

async function getRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", chunk => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const rawBody = await getRawBody(req);
  const sig     = req.headers["stripe-signature"];

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Webhook signature error:", err.message);
    return res.status(400).json({ error: `Webhook error: ${err.message}` });
  }

  if (event.type === "checkout.session.completed") {
    const session   = event.data.object;
    const email     = session.customer_email || session.metadata?.email;

    if (email) {
      const { error } = await supabase
        .from("profiles")
        .update({ is_paid: true })
        .eq("email", email);

      if (error) {
        console.error("Supabase update error:", error);
        return res.status(500).json({ error: "Failed to update profile" });
      }
      console.log(`✅ Unlocked account for ${email}`);
    }
  }

  if (event.type === "customer.subscription.deleted") {
    const subscription = event.data.object;
    const customer     = await stripe.customers.retrieve(subscription.customer);
    const email        = customer.email;

    if (email) {
      await supabase
        .from("profiles")
        .update({ is_paid: false })
        .eq("email", email);
      console.log(`❌ Locked account for ${email} — subscription cancelled`);
    }
  }

  res.status(200).json({ received: true });
}
