/*
 * Copyright (c) Haulmont 2026. All Rights Reserved.
 * Use is subject to license terms.
 */

import {OverlayAttrs} from "diagram-js/lib/features/overlays/Overlays";
import {MigrationMappingBadgeData, MigrationMappingBadgeType} from "./types";

// the vaadin:magic icon, the same wand that marks a proposed target in the migration plan
const PROPOSED_ICON = '<svg class="element-badge-icon" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true">'
    + '<path d="M0 5h3v1h-3v-1z"/><path d="M5 0h1v3h-1v-3z"/><path d="M6 11h-1v-2.5l1 1z"/>'
    + '<path d="M11 6h-1.5l-1-1h2.5z"/><path d="M3.131 7.161l0.707 0.707-2.97 2.97-0.707-0.707 2.97-2.97z"/>'
    + '<path d="M10.131 0.161l0.707 0.707-2.97 2.97-0.707-0.707 2.97-2.97z"/>'
    + '<path d="M0.836 0.199l3.465 3.465-0.707 0.707-3.465-3.465 0.707-0.707z"/>'
    + '<path d="M6.1 4.1l-2.1 2 9.8 9.9 2.2-2.1-9.9-9.8zM6.1 5.5l2.4 2.5-0.6 0.6-2.5-2.5 0.7-0.6z"/>'
    + '</svg>';

/**
 * Creates an overlay with a short migration mapping badge shown at the top left corner of the element.
 *
 * @param data badge text, tooltip, type and the number of the palette color (1-10) that replaces the type color;
 * a proposed badge keeps its own look and takes the palette color for its tint, border and wand icon
 * @returns object containing the overlay's HTML element and positioning attributes
 */
export const createMigrationMappingBadgeOverlay = (data: MigrationMappingBadgeData): OverlayAttrs => {
    const proposed = data.badgeType === MigrationMappingBadgeType.PROPOSED;
    const typeClassName = `element-badge-${data.badgeType.toLowerCase()}`;
    const badge = document.createElement('div');
    badge.className = `element-badge-overlay ${typeClassName}`;
    if (data.colorNumber) {
        badge.classList.add(`element-badge-color-${data.colorNumber}`);
        if (!proposed) {
            badge.classList.add('element-badge-colored');
        }
    }
    badge.textContent = data.text;
    if (proposed) {
        badge.insertAdjacentHTML('beforeend', PROPOSED_ICON);
    }
    if (data.tooltipMessage) {
        badge.title = data.tooltipMessage;
    }

    return {
        html: badge,
        position: {
            top: -10,
            left: -10
        }
    }
};
