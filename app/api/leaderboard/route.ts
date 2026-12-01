import { NextResponse } from 'next/server';
import { getITBatchResults } from '@/lib/fetchResults';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const semesterParam = searchParams.get('semester');

    // Default to semester 1 if not provided or invalid
    const semester = semesterParam && !isNaN(parseInt(semesterParam))
      ? parseInt(semesterParam)
      : 1;

    if (semester !== 1 && semester !== 2 && semester !== 3) {
      return NextResponse.json(
        { error: 'Only Semester 1 and 2 are supported' },
        { status: 400 }
      );
    }

    const students = await getITBatchResults(semester);

    return NextResponse.json({ students });
  } catch (error) {
    console.error('Error in leaderboard API route:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leaderboard data' },
      { status: 500 }
    );
  }
}
