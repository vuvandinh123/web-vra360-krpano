import { useCallback } from "react";

export function useKrpanoScene({ call, get }) {
    const loadScene = useCallback(
        (sceneName, blend = "null", blendTime = 0, flags = "") => {
            call(`loadscene(${sceneName}, ${blend}, ${blendTime}, ${flags})`);
        },
        [call]
    );

    const getCurrentScene = useCallback(() => {
        return get("xml.scene");
    }, [get]);

    return { loadScene, getCurrentScene };
}
