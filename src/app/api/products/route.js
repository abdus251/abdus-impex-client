import { NextResponse } from 'next/server'
// আপনার MongoDB বা ডাটাবেজ কানেকশন এখানে ইমপোর্ট করুন

export async function POST(request) {
  try {
    const body = await request.json()
    console.log('Received Product Data:', body)

    // এখানে ডাটাবেজে ডাটা সেভ করার কোড লিখবেন
    // const result = await db.collection('products').insertOne(body);

    return NextResponse.json(
      { message: 'Product added successfully!', data: body },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to add product' },
      { status: 500 },
    )
  }
}
