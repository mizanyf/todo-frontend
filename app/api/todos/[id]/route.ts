import { NextRequest, NextResponse } from 'next/server';
import { getTaskById } from '@/lib/tasks';
import { ApiResponse } from '@/types/api-todos';

// Definisi tipe parameter dinamis
type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

// Endpoint GET: ambil detail task berdasarkan ID
export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;

  try {
    const task = await getTaskById(id);

    // Jika task tidak ditemukan → 404
    if (!task) {
      const notFoundPayload: ApiResponse = {
        success: false,
        message: `Task dengan ID ${id} tidak ditemukan di DummyJSON.`,
        timestamp: new Date().toISOString(),
      };
      return NextResponse.json(notFoundPayload, { status: 404 });
    }

    // Jika berhasil → 200
    const successPayload: ApiResponse = {
      success: true,
      message: `Detail Task ID ${id} berhasil diambil.`,
      data: task,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(successPayload, { status: 200 });
  } catch (error) {
    // Jika error server → 500
    return NextResponse.json(
      {
        success: false,
        message: `Gagal mengambil Task ID ${id}.`,
        error: (error as Error).message,
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
