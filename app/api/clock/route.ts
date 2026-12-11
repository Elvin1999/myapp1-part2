export const dynamic = "force-dynamic";

export async function GET() {
  const time = new Date().toISOString();

  console.log("CLOCK API CALLED", time);

  return Response.json({
    time,
    requestId: crypto.randomUUID(),
  });
}
