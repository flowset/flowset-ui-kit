/*
 * Copyright (c) Haulmont 2026. All Rights Reserved.
 * Use is subject to license terms.
 */

import {ElementLike} from "diagram-js/lib/model/Types";

const getOwner = (element: ElementLike): ElementLike | undefined => element.host ?? element.parent;

const getOwnerPath = (element: ElementLike): ElementLike[] => {
    const path: ElementLike[] = [];
    let current: ElementLike | undefined = element;
    while (current) {
        path.unshift(current);
        current = getOwner(current);
    }
    return path;
};

const getCenter = (start?: number, size?: number): number => (start ?? 0) + (size ?? 0) / 2;

const comparePosition = (first: ElementLike, second: ElementLike): number => {
    const horizontal = getCenter(first.x, first.width) - getCenter(second.x, second.width);
    if (horizontal !== 0) {
        return horizontal;
    }
    return getCenter(first.y, first.height) - getCenter(second.y, second.height);
};

/**
 * Compares two diagram elements by the place they have on the diagram: from left to right, then from top
 * to bottom. A boundary event follows the activity it is attached to and the content of a subprocess follows
 * the subprocess.
 *
 * @param first the first element
 * @param second the second element
 * @returns a negative number if the first element goes before the second one, a positive number if after
 */
export const compareByDiagramPosition = (first: ElementLike, second: ElementLike): number => {
    const firstPath = getOwnerPath(first);
    const secondPath = getOwnerPath(second);
    const commonLength = Math.min(firstPath.length, secondPath.length);
    for (let i = 0; i < commonLength; i++) {
        if (firstPath[i] !== secondPath[i]) {
            return comparePosition(firstPath[i], secondPath[i]);
        }
    }
    return firstPath.length - secondPath.length;
};
