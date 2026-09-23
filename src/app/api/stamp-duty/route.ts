import { NextResponse } from 'next/server';
import { getStampDuty } from '@/lib/data-layer';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const states = await getStampDuty();

    const statesArray = Array.isArray(states) ? states : [states];

    const formattedStates = statesArray.map((s: any) => ({
      state: s.state,
      stampDutyMale: s.male,
      stampDutyFemale: s.female,
      registrationFee: s.registration_fee,
      registrationFeeCap: s.registration_fee_cap,
      last_updated: s.last_updated
    }));

    return NextResponse.json({ states: formattedStates });
  } catch (error) {
    console.error("API Error (stamp-duty):", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
