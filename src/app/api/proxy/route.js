import { NextResponse } from "next/server";

export const runtime = "edge";

const customSecretMappings = {};

function createSecretMap() {
    const secretMap = new Map();

    for (const [key, value] of Object.entries(customSecretMappings)) {
        secretMap.set(key, value);
    }

    return secretMap;
}

export async function GET(request) {
    return handleRequest(request);
}

export async function POST(request) {
    return handleRequest(request);
}

export async function PUT(request) {
    return handleRequest(request);
}

export async function PATCH(request) {
    return handleRequest(request);
}

export async function DELETE(request) {
    return handleRequest(request);
}

async function handleRequest(request) {
    let body;
    try {
        body = await request.json();
    } catch (error) {
        return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const wordMap = createSecretMap();
    if (wordMap.size > 0) {
        body = replaceMaskedWordsWithSecrets(body, wordMap);
    }

    const { protocol, origin, path, method, headers, body: b } = body;

    if (!protocol || !origin || !path || !method || !headers) {
        return NextResponse.json({ error: "Missing required fields in request body" }, { status: 400 });
    }

    const fetchHeaders = new Headers(headers);
    const requestBody = typeof b === "string" ? b : JSON.stringify(b);

    try {
        const url = `${protocol}://${origin}${path.startsWith("/") ? path : "/" + path}`;
        console.log('Proxy request to:', url);
        
        const response = await fetch(url, {
            method,
            ...(method !== 'GET' && method !== 'HEAD' && { body: requestBody }),
            headers: fetchHeaders,
        });

        if (!response.ok) {
            return NextResponse.json({ 
                error: `HTTP ${response.status}`, 
                details: response.statusText 
            }, { status: response.status });
        }

        const contentType = response.headers.get('content-type') || '';
        
        if (contentType.includes('application/json')) {
            const json = await response.json();
            return NextResponse.json(json);
        } else if (contentType.includes('text/')) {
            const text = await response.text();
            return NextResponse.json({ text, contentType });
        } else {
            // For other content types, try to parse as JSON first, then fallback
            try {
                const json = await response.json();
                return NextResponse.json(json);
            } catch {
                const text = await response.text();
                return NextResponse.json({ text, contentType });
            }
        }
    } catch (error) {
        console.error('Proxy error:', error);
        if (error instanceof Error) {
            return NextResponse.json({ error: "Failed to fetch external API", details: error.message }, { status: 500 });
        } else {
            return NextResponse.json({ error: "Failed to fetch external API", details: "Unknown error" }, { status: 500 });
        }
    }
}

function replaceMaskedWordsWithSecrets(obj, wordMap) {
    if (typeof obj === "string") {
        return replaceInString(obj, wordMap);
    } else if (Array.isArray(obj)) {
        return obj.map(item => replaceMaskedWordsWithSecrets(item, wordMap));
    } else if (typeof obj === "object" && obj !== null) {
        const newObj = {};
        for (const key in obj) {
            newObj[key] = replaceMaskedWordsWithSecrets(obj[key], wordMap);
        }
        return newObj;
    }
    return obj;
}

function replaceInString(str, wordMap) {
    for (const [word, replacement] of Array.from(wordMap.entries())) {
        const regex = new RegExp(`\\b${word}\\b`, "gi");
        str = str.replace(regex, replacement);
    }
    return str;
}