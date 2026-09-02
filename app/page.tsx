import { getUsers, getTweets, getWhoToFollow } from "./actions";
import { TwitterLayout } from "../components/TwitterLayout";

// Ensure page renders dynamically
export const dynamic = "force-dynamic";

export default async function Home() {
  const users = await getUsers();
  const initialUser = users.length > 0 ? users[0] : null;
  const initialTweets = await getTweets("for-you", initialUser?.id);
  const initialWhoToFollow = await getWhoToFollow(initialUser?.id);

  return (
    <TwitterLayout
      initialUsers={users}
      initialTweets={initialTweets}
      initialWhoToFollow={initialWhoToFollow}
    />
  );
}
