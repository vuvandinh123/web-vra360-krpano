import { useCallback } from "react";

export function useKrpanoHotspot({ krpano, call }) {
    // Thêm hotspot
    const addHotspot = useCallback(
        ({ name, ath = 0, atv = 0, url, onclick }) => {
            if (!krpano) return;
            call(
                `addhotspot(${name}); set(hotspot[${name}].url, ${url}); set(hotspot[${name}].ath, ${ath}); set(hotspot[${name}].atv, ${atv}); ${onclick ? `set(hotspot[${name}].onclick, ${onclick});` : ""
                }`
            );
        },
        [krpano, call]
    );

    // Xóa hotspot
    const removeHotspot = useCallback(
        (name) => {
            if (!krpano) return;
            call(`removehotspot(${name});`);
        },
        [krpano, call]
    );

    // Di chuyển hotspot
    const moveHotspot = useCallback(
        (name, ath, atv) => {
            if (!krpano) return;
            call(`set(hotspot[${name}].ath, ${ath}); set(hotspot[${name}].atv, ${atv});`);
        },
        [krpano, call]
    );

    return { addHotspot, removeHotspot, moveHotspot };
}
