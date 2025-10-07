import { NextResponse } from 'next/server';

import { client } from '~/lib/makeswift';

export async function GET() {
  try {
    const pages = await client.getPages().toArray();

    return NextResponse.json({
      pages: pages.map((page) => ({
        id: page.id,
        path: page.path,
        title: page.title,
        canonicalUrl: page.canonicalUrl,
        createdAt: page.createdAt,
        updatedAt: page.updatedAt,
      })),
      total: pages.length,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch Makeswift pages' }, { status: 500 });
  }
}
