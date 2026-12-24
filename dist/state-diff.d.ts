/** Compressed messages of Home Assistant's `subscribe_entities` websocket command. */
export interface EntityDiff {
    '+'?: {
        s?: string;
        a?: Record<string, unknown>;
        c?: string | Record<string, unknown>;
        lc?: number;
        lu?: number;
    };
    '-'?: {
        a?: string[];
    };
}
export interface EntitiesMessage {
    a?: Record<string, unknown>;
    r?: string[];
    c?: Record<string, EntityDiff>;
}
/** Combine two consecutive diffs of one entity into a single equivalent diff. */
export declare function mergeDiff(first: EntityDiff, second: EntityDiff): EntityDiff;
//# sourceMappingURL=state-diff.d.ts.map