import { NextResponse } from 'next/server';
import architectsData from '@/data/architects.json';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get('city');
    const state = searchParams.get('state');

    let architects = architectsData.architects;

    if (city) {
      architects = architects.filter(
        (a) => a.city.toLowerCase() === city.toLowerCase()
      );
    }

    if (state) {
      architects = architects.filter(
        (a) => a.state.toLowerCase() === state.toLowerCase()
      );
    }

    return NextResponse.json({ architects });
  } catch (error) {
    console.error('Architects API error:', error);
    return NextResponse.json({ architects: [] }, { status: 500 });
  }
}
