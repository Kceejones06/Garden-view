import User from "../models/User.js";
import { Webhook } from "svix";

const clerkWebhooks = async (req, res) => {
  try {
    // Create a Svix instance with your Clerk Webhook Secret
    const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET); // ✅ fixed typo here

    // Get headers from the incoming request
    const headers = {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    };

    // Verify the webhook event is valid
    await wh.verify(JSON.stringify(req.body), headers);

    // Extract data and event type from the request body
    const { data, type } = req.body;

    // Prepare user data
    const userData = {
      _id: data.id,
      email: data.email_addresses[0].email_address,
      username: `${data.first_name} ${data.last_name}`, // ✅ fixed typo: usename → username
      image: data.image_url,
    };

    // Handle different webhook event types
    switch (type) {
      case "user.created": {
        await User.create(userData);
        break;
      }

      case "user.updated": {
        await User.findByIdAndUpdate(data.id, userData); // ✅ fixed typo: Upate → Update
        break;
      }

      case "user.deleted": {
        await User.findByIdAndDelete(data.id); // ✅ removed invalid second argument
        break;
      }

      default:
        console.log(`Unhandled event type: ${type}`);
        break;
    }

    return res.status(200).json({ success: true, message: "Webhook received and processed." });
  } catch (error) {
    console.error("Clerk Webhook Error:", error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export default clerkWebhooks;
