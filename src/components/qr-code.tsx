"use client"

import ReactQRCode from "react-qr-code";

// This is a wrapper component to ensure that react-qr-code,
// which uses client-side APIs, is only rendered on the client.
export function QRCode(props: React.ComponentProps<typeof ReactQRCode>) {
    return <ReactQRCode {...props} />;
}
