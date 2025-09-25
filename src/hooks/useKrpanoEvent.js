import { useEffect } from "react";

export function useKrpanoEvent(krpano, eventName, handler) {
    useEffect(() => {
        if (!krpano || !eventName || !handler) return;

        krpano.set(eventName, handler);

        return () => {
            if (krpano) krpano.set(eventName, null);
        };
    }, [krpano, eventName, handler]);
}
