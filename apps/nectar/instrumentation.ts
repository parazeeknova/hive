export const register = async () => {
  if (
    process.env.NEXT_RUNTIME === "nodejs" &&
    process.env.NEXT_PUBLIC_WORKER !== "1"
  ) {
    const { startTelemetry } = await import("./lib/telemetry");
    startTelemetry();
  }
};

export const onRequestError = async (error: unknown) => {
  if (
    process.env.NEXT_RUNTIME === "nodejs" &&
    process.env.NEXT_PUBLIC_WORKER !== "1"
  ) {
    const { logger } = await import("./lib/logger");
    logger.error({ err: error }, "Nectar request failed");
  }
};
