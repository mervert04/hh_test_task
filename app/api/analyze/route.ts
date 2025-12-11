import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    return NextResponse.json(
      { 
        success: true, 
        message: 'Анализ выполнен',
        documentId: body.documentId 
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Ошибка при анализе' },
      { status: 500 }
    )
  }
}
