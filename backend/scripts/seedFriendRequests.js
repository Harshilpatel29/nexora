import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../src/models/User.js';
import FriendRequest from '../src/models/FriendRequest.js';

const [, , targetEmail] = process.argv;

async function seedFriendRequests() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    const users = await User.find({}).select('_id fullname email');

    console.log(`\n📋 Found ${users.length} users:`);
    users.forEach((user, index) => {
      console.log(`   ${index + 1}. ${user.fullname} (${user.email}) - ${user._id}`);
    });

    if (users.length < 2) {
      console.log('\n❌ Need at least 2 users to create friend requests.');
      return;
    }

    let actor = users.find((user) => user.email === targetEmail);

    if (!actor) {
      actor = users[0];
      if (targetEmail) {
        console.warn(
          `\n⚠️  Could not find user with email "${targetEmail}". Using ${actor.email} instead.`
        );
      } else {
        console.log(`\nℹ️  No email provided. Using ${actor.email} as the target user.`);
      }
    } else {
      console.log(`\n🎯 Target user: ${actor.fullname} (${actor.email})`);
    }

    const others = users.filter((user) => user._id.toString() !== actor._id.toString());

    if (others.length === 0) {
      console.log('\n❌ No other users found to create friend requests.');
      return;
    }

    const { deletedCount } = await FriendRequest.deleteMany({});
    console.log(`\n🗑️  Deleted ${deletedCount} existing friend requests.`);

    const requests = [];

    // Create pending requests to the target user
    others.forEach((user) => {
      requests.push({
        sender: user._id,
        recipient: actor._id,
        status: 'pending',
      });
    });

    // Create an accepted request from target user to the first other user
    requests.push({
      sender: actor._id,
      recipient: others[0]._id,
      status: 'accepted',
    });

    const inserted = await FriendRequest.insertMany(requests);

    console.log(`\n✅ Created ${inserted.length} friend requests:`);
    inserted.forEach((request, index) => {
      const sender = request.sender.toString() === actor._id.toString() ? actor : others.find((user) => user._id.equals(request.sender));
      const recipient = request.recipient.toString() === actor._id.toString() ? actor : others.find((user) => user._id.equals(request.recipient));
      console.log(`   ${index + 1}. ${sender?.fullname ?? sender} -> ${recipient?.fullname ?? recipient} (${request.status})`);
    });

    console.log('\n✅ Friend requests seeded successfully.');
    console.log('💡 Run with: node scripts/seedFriendRequests.js [targetEmail]');
    console.log('   Example: node scripts/seedFriendRequests.js harshilpatel1029@gmail.com');
  } catch (error) {
    console.error('\n❌ Error seeding friend requests:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n👋 Disconnected from MongoDB');
  }
}

seedFriendRequests();
