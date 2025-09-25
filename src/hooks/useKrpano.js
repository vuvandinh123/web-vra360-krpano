import { useState, useCallback } from "react";

export function useKrpano() {
    const [krpano, setKrpano] = useState(null);

    // gọi action của Krpano
    const call = useCallback(
        (action) => {
            if (krpano) krpano.call(action);
        },
        [krpano]
    );

    // lấy giá trị từ Krpano
    const get = useCallback(
        (path) => {
            if (krpano) return krpano.get(path);
            return null;
        },
        [krpano]
    );

    // set giá trị cho Krpano
    const setVal = useCallback(
        (path, value) => {
            if (krpano) krpano.set(path, value);
        },
        [krpano]
    );

    return { krpano, setKrpano, call, get, setVal };
}
