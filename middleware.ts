import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtDecode } from 'jwt-decode';

export async function middleware(req: NextRequest) {
    const token = req.cookies.get('auth_token')?.value;

    // nếu không có token mà vào trang cần bảo vệ → redirect
    if (!token && req.nextUrl.pathname.startsWith('/admin')) {
        return NextResponse.redirect(new URL('/sign-in', req.url));
    }

    // nếu có token và vào trang /sign-in → redirect ra ngoài
    if (token && req.nextUrl.pathname.startsWith('/sign-in')) {
        const decode = jwtDecode(token);

        if (decode?.role === 'admin') return NextResponse.redirect(new URL('/admin', req.url));
        return NextResponse.redirect(new URL('/', req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/sign-in', '/sign-up'], // các route áp dụng middleware
};
