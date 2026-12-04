const asyncHandler = require('express-async-handler');


exports.webhookCheckout = asyncHandler(async (req, res) => {
     let notification;
  // Get the signature sent by Stripe
  const signature = req.headers['stripe-signature'];
  try {
    // Verify the signature and parse the thin event notification
    notification = stripe.parseEventNotification(
      req.body,
      signature,
      process.env.EWBHOOK_SECRET
    );
  } catch (err) {
    console.log(`Webhook signature verification failed.`, err.message);
    return res.sendStatus(400);
  }
  if(notification.type === 'checkout.session.completed') {
    console.log('Checkout session completed');
  }
})