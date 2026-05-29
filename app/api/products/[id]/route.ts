import { NextRequest, NextResponse } from 'next/server';
import { ProductRepository } from '@/lib/repositories/product';

export const revalidate = 0; // Disable caching - always fetch fresh

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const product = await ProductRepository.findById(id);
    
    if (product) {
      return NextResponse.json(
        {
          success: true,
          product,
        },
        {
          headers: {
            'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
          },
        }
      );
    } else {
      return NextResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
