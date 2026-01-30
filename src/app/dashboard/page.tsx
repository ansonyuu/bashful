import { db, schema } from "@/db";
import { eq } from "drizzle-orm";

async function getUserData(userId: string) {
  const user = db
    .select()
    .from(schema.users)
    .where(eq(schema.users.id, userId))
    .get();

  if (!user) return null;

  const profile = db
    .select()
    .from(schema.profiles)
    .where(eq(schema.profiles.userId, userId))
    .get();

  const agent = db
    .select()
    .from(schema.datingAgents)
    .where(eq(schema.datingAgents.userId, userId))
    .get();

  return { user, profile, agent };
}

export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<{ user?: string }>;
}) {
  const params = await searchParams;
  const userId = params.user;

  if (!userId) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-[#F5F5F5] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-[#868686]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </div>
          <h1 className="ty-3xl text-black mb-2">No profile found</h1>
          <p className="ty-base text-[#5E5E5E] mb-6">
            Join Bashful to see your dashboard
          </p>
          <a href="/" className="btn-primary">
            Get Started
          </a>
        </div>
      </div>
    );
  }

  const data = await getUserData(userId);

  if (!data) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-[#FBE9E7] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-[#CC2200]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h1 className="ty-3xl text-black mb-2">User not found</h1>
          <p className="ty-base text-[#5E5E5E] mb-6">
            This profile doesn&apos;t exist
          </p>
          <a href="/" className="btn-primary">
            Go to Homepage
          </a>
        </div>
      </div>
    );
  }

  const { user, profile, agent } = data;
  const interests = profile?.interests ? JSON.parse(profile.interests) : [];

  return (
    <div className="min-h-screen bg-[#FBFBFB]">
      {/* Header */}
      <header className="h-14 bg-white border-b border-[#F2F2F2] flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#7A2E42] rounded flex items-center justify-center">
              <span className="text-[#F5F0EB] text-sm font-bold">B</span>
            </div>
            <span className="ty-sm font-medium text-black">Bashful</span>
          </a>
          <div className="h-4 w-px bg-[#E8E8E8]" />
          <span className="ty-sm text-[#5E5E5E]">Dashboard</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="badge badge-active">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7A2E42] mr-1.5" />
            Agent Active
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="ty-3xl text-black mb-2">Welcome back, {user.name}</h1>
          <p className="ty-base text-[#5E5E5E]">
            Your dating agent is actively searching for compatible matches.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Profile Card - Spans 2 columns */}
          <div className="card lg:col-span-2">
            <div className="p-4 border-b border-[#F2F2F2] flex items-center justify-between">
              <h2 className="ty-sm font-medium text-black">Your Profile</h2>
              <button className="ty-xs text-[#7A2E42] hover:underline">Edit</button>
            </div>
            <div className="p-6">
              <div className="flex gap-6 mb-6">
                <div className="w-20 h-20 bg-[#7A2E42] rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl text-[#F5F0EB] font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="ty-xl text-black mb-1">
                    {user.name}, {user.age}
                  </h3>
                  <div className="flex items-center gap-1.5 ty-sm text-[#5E5E5E]">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    {user.location}
                  </div>
                </div>
              </div>

              {profile?.bio && (
                <div className="mb-6">
                  <h4 className="ty-xs uppercase tracking-wider text-[#868686] mb-2">Bio</h4>
                  <p className="ty-base text-[#393939]">{profile.bio}</p>
                </div>
              )}

              {interests.length > 0 && (
                <div className="mb-6">
                  <h4 className="ty-xs uppercase tracking-wider text-[#868686] mb-3">Interests</h4>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((interest: string, i: number) => (
                      <span
                        key={i}
                        className="badge badge-info"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {profile?.lookingFor && (
                <div className="mb-6">
                  <h4 className="ty-xs uppercase tracking-wider text-[#868686] mb-2">Looking For</h4>
                  <p className="ty-base text-[#393939]">{profile.lookingFor}</p>
                </div>
              )}

              {profile?.personality && (
                <div>
                  <h4 className="ty-xs uppercase tracking-wider text-[#868686] mb-2">Personality</h4>
                  <p className="ty-base text-[#393939]">{profile.personality}</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Cards */}
          <div className="space-y-6">
            {/* Agent Status Card */}
            <div className="card">
              <div className="p-4 border-b border-[#F2F2F2]">
                <h2 className="ty-sm font-medium text-black">Agent Status</h2>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`status-indicator ${agent?.active ? "active" : "inactive"}`} />
                  <span className="ty-sm text-[#393939]">
                    {agent?.active ? "Active and searching" : "Inactive"}
                  </span>
                </div>
                <p className="ty-xs text-[#868686]">
                  Your AI agent is working to find compatible matches based on your profile.
                </p>
              </div>
            </div>

            {/* Stats Card */}
            <div className="card">
              <div className="p-4 border-b border-[#F2F2F2]">
                <h2 className="ty-sm font-medium text-black">Activity</h2>
              </div>
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="ty-sm text-[#5E5E5E]">Matches</span>
                  <span className="ty-sm font-medium text-black">0</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="ty-sm text-[#5E5E5E]">Conversations</span>
                  <span className="ty-sm font-medium text-black">0</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="ty-sm text-[#5E5E5E]">Profile views</span>
                  <span className="ty-sm font-medium text-black">0</span>
                </div>
              </div>
            </div>

            {/* Coming Soon Card */}
            <div className="card border-dashed border-[#DDDDDD]">
              <div className="p-4">
                <h3 className="ty-sm font-medium text-[#868686] mb-3">Coming Soon</h3>
                <ul className="ty-xs text-[#868686] space-y-2">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    View your matches
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    Chat with connections
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    Adjust preferences
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
