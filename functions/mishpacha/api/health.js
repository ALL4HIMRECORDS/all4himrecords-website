// Stone 2B: temporary, read-only database connectivity check.
// No applicant records, counts, or database errors are returned.
export async function onRequestGet({ env }) {
  const headers = {"Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow","X-Content-Type-Options":"nosniff"};
  try {
    const table = await env.MISHPACHA_DB.prepare("SELECT 1 AS ready FROM sqlite_master WHERE type = 'table' AND name = 'membership_requests'").first();
    if (table?.ready === 1) {
      return Response.json({connected:true, message:"Mishpacha test database connected."},{headers});
    }
  } catch (_) {
    // Deliberately do not expose infrastructure details.
  }
  return Response.json({connected:false, message:"Database connection not verified."},{status:503,headers});
}
