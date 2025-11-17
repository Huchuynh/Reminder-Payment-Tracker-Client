const swrInfiniteStore: any = {};

export const swrInfinite = {
    set(key: string, mutate: any, data: any) {
        swrInfiniteStore[key] = { mutate, data };
    },

    mutate(key: string, updater?: (data: any) => any, revalidate: boolean = true) {
        const entry = swrInfiniteStore[key];
        if (!entry?.mutate) return;

        if (updater) {
            const newData = updater(entry.data);
            entry.data = newData;
            entry.mutate(() => newData, revalidate);
        } else {
            entry.mutate(undefined, revalidate);
        }
    },

    getData(key: string) {
        return swrInfiniteStore[key]?.data ?? null;
    },

    has(key: string) {
        return !!swrInfiniteStore[key];
    }
};
