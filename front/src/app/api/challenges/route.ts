import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get("limit") || "50");
  const offset = parseInt(searchParams.get("offset") || "0");

  const challenges = await db.challenge.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: offset,
    include: {
      _count: { select: { checkIns: true } },
    },
  });

  return NextResponse.json(challenges);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }

  const body = await req.json();
  const { name, startDate, endDate } = body;

  if (!name || !startDate || !endDate) {
    return NextResponse.json({ error: "Champs requis manquants" }, { status: 400 });
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (end <= start) {
    return NextResponse.json({ error: "La date de fin doit être après le début" }, { status: 400 });
  }

  const count = await db.challenge.count({ where: { userId: session.user.id } });

  if (count >= 3) {
    return NextResponse.json(
      { error: "LIMIT_REACHED", message: "Vous avez déjà 3 challenges en cours" },
      { status: 403 }
    );
  }

  const challenge = await db.challenge.create({
    data: {
      name,
      startDate: start,
      endDate: end,
      userId: session.user.id,
    },
  });

  return NextResponse.json(challenge, { status: 201 });
}
