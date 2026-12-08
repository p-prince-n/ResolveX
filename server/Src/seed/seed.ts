
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

import User from "../models/user.model.js";
import Ticket from "../models/ticket.model.js";

dotenv.config();

const MONGODB_URI = process.env.MONGO_URI;
const DEMO_PASSWORD = "ResolveX@123";

type SeedGender =
  | "MALE"
  | "FEMALE"
  | "OTHER"
  | "PREFER_NOT_TO_SAY";

type SeedUser = {
  name: string;
  username: string;
  email: string;
  mobileNumber: string;
  gender: SeedGender;
  bio: string;
};

type SeedTicket = {
  title: string;
  description: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED";
};

const admin: SeedUser = {
  name: "Prince Administrator",
  username: "admin",
  email: "admin@resolvex.com",
  mobileNumber: "+919876540000",
  gender: "MALE",
  bio: "Platform administrator responsible for managing ResolveX support operations.",
};


const users: SeedUser[] = [
  {
    name: "Rahul Sharma",
    username: "rahul_sharma",
    email: "rahul@example.com",
    mobileNumber: "+919876543210",
    gender: "MALE",
    bio: "Frontend developer passionate about React and modern web technologies.",
  },
  {
    name: "Priya Patel",
    username: "priya_patel",
    email: "priya@example.com",
    mobileNumber: "+919876543211",
    gender: "FEMALE",
    bio: "UI/UX enthusiast who loves creating beautiful user experiences.",
  },
  {
    name: "Amit Verma",
    username: "amit_verma",
    email: "amit@example.com",
    mobileNumber: "+919876543212",
    gender: "MALE",
    bio: "Backend developer specializing in Node.js and MongoDB.",
  },
  {
    name: "Sneha Desai",
    username: "sneha_desai",
    email: "sneha@example.com",
    mobileNumber: "+919876543213",
    gender: "FEMALE",
    bio: "Full-stack developer interested in building scalable applications.",
  },
  {
    name: "Arjun Mehta",
    username: "arjun_mehta",
    email: "arjun@example.com",
    mobileNumber: "+919876543214",
    gender: "MALE",
    bio: "Software engineer who enjoys solving challenging problems.",
  },
  {
    name: "Neha Joshi",
    username: "neha_joshi",
    email: "neha@example.com",
    mobileNumber: "+919876543215",
    gender: "FEMALE",
    bio: "React developer focused on responsive and accessible interfaces.",
  },
  {
    name: "Karan Shah",
    username: "karan_shah",
    email: "karan@example.com",
    mobileNumber: "+919876543216",
    gender: "MALE",
    bio: "Cloud computing enthusiast and backend developer.",
  },
  {
    name: "Anjali Gupta",
    username: "anjali_gupta",
    email: "anjali@example.com",
    mobileNumber: "+919876543217",
    gender: "FEMALE",
    bio: "Product-minded developer interested in improving user experiences.",
  },
  {
    name: "Rohit Kumar",
    username: "rohit_kumar",
    email: "rohit@example.com",
    mobileNumber: "+919876543218",
    gender: "MALE",
    bio: "Full-stack developer working with modern JavaScript technologies.",
  },
  {
    name: "Pooja Singh",
    username: "pooja_singh",
    email: "pooja@example.com",
    mobileNumber: "+919876543219",
    gender: "FEMALE",
    bio: "Technology enthusiast exploring modern web development.",
  },
];

const tickets: SeedTicket[] = [
  {
    title: "Unable to login to my account",
    description:
      "I am unable to log in to my account even after entering the correct email and password. The application displays an invalid credentials message. Please investigate the authentication functionality.",
    priority: "HIGH",
    status: "OPEN",
  },
  {
    title: "Password reset email not received",
    description:
      "I requested a password reset link multiple times, but I have not received any email. I have also checked my spam folder. Please investigate the email notification service.",
    priority: "MEDIUM",
    status: "IN_PROGRESS",
  },
  {
    title: "Dashboard loading very slowly",
    description:
      "The dashboard takes approximately 15 seconds to load after login. Other pages are also responding slowly. Please investigate the API response times and database queries.",
    priority: "HIGH",
    status: "OPEN",
  },
  {
    title: "Profile picture not updating",
    description:
      "Whenever I upload a new profile picture, the old image continues to appear on my profile. Please check the image upload and update functionality.",
    priority: "LOW",
    status: "RESOLVED",
  },
  {
    title: "Incorrect profile information displayed",
    description:
      "My profile page displays outdated personal information even after saving the latest changes. Please investigate the profile update functionality.",
    priority: "MEDIUM",
    status: "OPEN",
  },
  {
    title: "Internal server error on dashboard",
    description:
      "I occasionally receive a 500 internal server error while navigating through the application. The issue happens randomly. Please investigate the backend logs.",
    priority: "HIGH",
    status: "IN_PROGRESS",
  },
  {
    title: "Unable to update email address",
    description:
      "The application does not save my updated email address when I submit the profile form. It keeps displaying my previous email address. Please help resolve this issue.",
    priority: "MEDIUM",
    status: "OPEN",
  },
  {
    title: "Notification preferences not working",
    description:
      "I changed my notification preferences, but I continue receiving notifications that I disabled. Please check the notification settings functionality.",
    priority: "LOW",
    status: "RESOLVED",
  },
  {
    title: "Mobile dashboard layout is broken",
    description:
      "The dashboard layout is not displaying correctly on smaller mobile screens. Some buttons and sections overlap, making the application difficult to use.",
    priority: "MEDIUM",
    status: "IN_PROGRESS",
  },
  {
    title: "Ticket description is not saving",
    description:
      "When creating a support ticket, the description sometimes disappears after submitting the form. The ticket is created without the complete description.",
    priority: "HIGH",
    status: "OPEN",
  },
  {
    title: "Unable to delete old support tickets",
    description:
      "I am unable to delete my previously created support tickets. The delete action does not seem to work correctly, and the ticket remains visible in the listing.",
    priority: "LOW",
    status: "OPEN",
  },
  {
    title: "Google authentication is failing",
    description:
      "The Google sign-in process redirects me back to the login page without authenticating my account. Please investigate the Firebase authentication integration.",
    priority: "HIGH",
    status: "IN_PROGRESS",
  },
  {
    title: "Search returns incorrect ticket results",
    description:
      "Searching for existing support tickets sometimes returns unrelated results or no results. Please check the ticket search implementation and database queries.",
    priority: "MEDIUM",
    status: "RESOLVED",
  },
  {
    title: "Session expires unexpectedly",
    description:
      "My session expires unexpectedly while I am actively using the application. Please investigate the access token expiration and refresh token implementation.",
    priority: "HIGH",
    status: "OPEN",
  },
  {
    title: "Unable to change account password",
    description:
      "The change password functionality does not accept my current password even though I am entering the correct credentials. Please investigate password verification.",
    priority: "MEDIUM",
    status: "IN_PROGRESS",
  },
  {
    title: "Admin dashboard statistics incorrect",
    description:
      "The total number of users and support tickets displayed on the admin dashboard does not match the actual database records. Please verify the statistics APIs.",
    priority: "MEDIUM",
    status: "OPEN",
  },
  {
    title: "Ticket status not updating",
    description:
      "After changing a support ticket status, the updated status is not immediately reflected in the ticket listing. Please investigate the update API and frontend state.",
    priority: "HIGH",
    status: "IN_PROGRESS",
  },
  {
    title: "Registration validation issue",
    description:
      "The registration form accepts some invalid inputs and displays inconsistent validation messages. Please review the frontend and backend validation rules.",
    priority: "LOW",
    status: "RESOLVED",
  },
  {
    title: "Unable to access user dashboard",
    description:
      "After successful authentication, I am redirected to an incorrect page instead of the user dashboard. Please investigate role-based route protection.",
    priority: "HIGH",
    status: "OPEN",
  },
  {
    title: "API response takes too long",
    description:
      "Several API requests take longer than expected to return responses. Please investigate database queries, server performance, and API response handling.",
    priority: "MEDIUM",
    status: "IN_PROGRESS",
  },
];


const seedUsers = async (passwordHash: string) => {
  console.log("\nCreating admin account...");

  const adminUser = await User.findOneAndUpdate(
    { email: admin.email },
    {
      $setOnInsert: {
        ...admin,
        passwordHash,
        authProviders: ["PASSWORD"],
        role: "ADMIN",
        isActive: true,
      },
    },
    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    },
  );

  console.log(`Admin ready: ${adminUser.email}`);

  console.log("\nCreating normal users...");

  const createdUsers = [];

  for (const user of users) {
    const createdUser = await User.findOneAndUpdate(
      { email: user.email },
      {
        $setOnInsert: {
          ...user,
          passwordHash,
          authProviders: ["PASSWORD"],
          role: "USER",
          isActive: true,
        },
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      },
    );

    createdUsers.push(createdUser);

    console.log(`User ready: ${createdUser.email}`);
  }

  return {
    adminUser,
    createdUsers,
  };
};


const seedTickets = async (createdUsers: any[]) => {
  console.log("\nCreating support tickets...");

  let inserted = 0;
  let existing = 0;

  for (let i = 0; i < tickets.length; i++) {
    const ticket = tickets[i];

    const user = createdUsers[i % createdUsers.length];

    const result = await Ticket.updateOne(
      {
        title: ticket.title,
        createdBy: user._id,
      },
      {
        $setOnInsert: {
          ...ticket,
          createdBy: user._id,
        },
      },
      {
        upsert: true,
      },
    );

    if (result.upsertedCount > 0) {
      inserted++;
      console.log(`Created: ${ticket.title}`);
    } else {
      existing++;
      console.log(`Already exists: ${ticket.title}`);
    }
  }

  return { inserted, existing };
};

const seedDatabase = async () => {
  try {
    if (!MONGODB_URI) {
      throw new Error(
        "MONGODB_URI is missing from your .env file.",
      );
    }

    console.log("\n================================");
    console.log("      RESOLVEX DATABASE SEED");
    console.log("================================\n");

    await mongoose.connect(MONGODB_URI);

    console.log("MongoDB connected successfully.");

    // Hash the common demo password.
    const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 12);

    // Create admin and users.
    const { createdUsers } = await seedUsers(passwordHash);

    // Create tickets.
    const ticketResult = await seedTickets(createdUsers);

    // Final summary.
    console.log("\n================================");
    console.log("       SEEDING COMPLETED");
    console.log("================================");

    console.log(`Admin accounts : 1`);
    console.log(`Normal users   : ${createdUsers.length}`);
    console.log(`Total tickets  : ${tickets.length}`);
    console.log(`New tickets    : ${ticketResult.inserted}`);
    console.log(`Existing       : ${ticketResult.existing}`);

    console.log("\n========== DEMO LOGIN ==========");

    console.log("\nADMIN");
    console.log("Email    : admin@resolvex.com");
    console.log(`Password : ${DEMO_PASSWORD}`);

    console.log("\nUSER");
    console.log("Email    : rahul@example.com");
    console.log(`Password : ${DEMO_PASSWORD}`);

    console.log("\n================================\n");
  } catch (error) {
    console.error("\nDatabase seeding failed:", error);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }

    console.log("MongoDB connection closed.");
  }
};

await seedDatabase();
