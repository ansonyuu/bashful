import { NextRequest, NextResponse } from "next/server";
import { db, schema } from "@/db";
import { randomUUID } from "crypto";

function generateApiKey(): string {
  return `bsh_${randomUUID().replace(/-/g, "")}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, age, location, bio, interests, lookingFor, personality, conversationStyle } = body;

    // Validate required fields
    if (!name || !age || !location) {
      return NextResponse.json(
        { error: "Missing required fields: name, age, location" },
        { status: 400 }
      );
    }

    const userId = randomUUID();
    const apiKeyId = randomUUID();
    const profileId = randomUUID();
    const agentId = randomUUID();
    const apiKey = generateApiKey();

    // Create user
    db.insert(schema.users).values({
      id: userId,
      name,
      age: parseInt(age, 10),
      location,
    }).run();

    // Create API key
    db.insert(schema.apiKeys).values({
      id: apiKeyId,
      userId,
      key: apiKey,
    }).run();

    // Create profile
    db.insert(schema.profiles).values({
      id: profileId,
      userId,
      bio: bio || null,
      interests: interests ? JSON.stringify(interests) : null,
      lookingFor: lookingFor || null,
      personality: personality || null,
      conversationStyle: conversationStyle || null,
    }).run();

    // Create dating agent
    db.insert(schema.datingAgents).values({
      id: agentId,
      userId,
      personality: personality ? JSON.stringify({ style: personality }) : null,
      active: true,
    }).run();

    return NextResponse.json({
      success: true,
      userId,
      apiKey,
      dashboardUrl: `/dashboard?user=${userId}`,
      message: `Welcome to Bashful, ${name}! Your dating agent is now active.`,
    });
  } catch (error) {
    console.error("Error in join API:", error);
    return NextResponse.json(
      { error: "Failed to create account" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Bashful Join API",
    usage: "POST with { name, age, location, bio?, interests?, lookingFor?, personality?, conversationStyle? }",
  });
}
