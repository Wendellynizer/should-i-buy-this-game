import { NextResponse } from "next/server";
import logger from "../../../lib/logger";

export async function POST(request) {
  try {
    const body = await request.json();
    const { level = "info", requestId, ...logData } = body;

    // Log the data using winston
    logger.log(level, "Request logged", {
      requestId,
      ...logData,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ success: true, requestId });
  } catch (error) {
    logger.error("Failed to log request", { error: error.message });
    return NextResponse.json(
      { error: "Failed to log request" },
      { status: 500 }
    );
  }
}