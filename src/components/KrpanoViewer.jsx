import React, { useEffect, useRef } from "react";

export default function KrpanoViewer({
    tourPath = "/krpano",
    xmlFile = "tour.xml",
    swfFile = "tour.swf",
    onReady,
}) {
    const containerRef = useRef(null);

    useEffect(() => {
        const containerId = containerRef.current.id;

        // Nhúng Krpano vào div
        window.embedpano({
            swf: `${tourPath}/${swfFile}`,
            xml: `${tourPath}/${xmlFile}`,
            target: containerId,
            html5: "only",
            mobilescale: 1.0,
            passQueryParameters: true,
            onready: (krpano) => {
                if (onReady) onReady(krpano);
            },
        });

        return () => {
            if (window.removepano) {
                window.removepano(containerId);
            }
        };
    }, [tourPath, xmlFile, swfFile, onReady]);

    return (
        <div
            id="krpano-container"
            ref={containerRef}
            style={{ width: "100%", height: "100vh" }}
        />
    );
}
