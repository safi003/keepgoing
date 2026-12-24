import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }

  const challenge = await db.challenge.findFirst({
    where: { id, userId: session.user.id },
    include: {
      checkIns: {
        orderBy: { date: "asc" },
      },
    },
  });

  if (!challenge) {
    return NextResponse.json({ error: "Challenge non trouvé" }, { status: 404 });
  }

  return NextResponse.json(challenge);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }

  const body = await req.json();
  const { name } = body;

  const challenge = await db.challenge.update({
    where: { id, userId: session.user.id },
    data: { name },
  });

  return NextResponse.json(challenge);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }

  await db.challenge.delete({
    where: { id, userId: session.user.id },
  });

  return NextResponse.json({ ok: true });
}
