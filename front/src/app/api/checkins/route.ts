import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }

  const body = await req.json();
  const { challengeId, date } = body;

  if (!challengeId || !date) {
    return NextResponse.json({ error: "Champs requis manquants" }, { status: 400 });
  }

  const challenge = await db.challenge.findFirst({
    where: { id: challengeId, userId: session.user.id },
  });

  if (!challenge) {
    return NextResponse.json({ error: "Challenge non trouvé" }, { status: 404 });
  }

  const targetDate = new Date(date);
  targetDate.setHours(0, 0, 0, 0);
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  if (targetDate > now) {
    return NextResponse.json({ error: "Jour futur non cochable" }, { status: 400 });
  }

  const checkIn = await db.checkIn.upsert({
    where: {
      challengeId_date: { challengeId, date: targetDate },
    },
    update: { checked: true },
    create: { challengeId, date: targetDate, checked: true },
  });

  return NextResponse.json(checkIn, { status: 201 });
}
