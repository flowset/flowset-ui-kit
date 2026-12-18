/*
 * Copyright (c) Haulmont 2026. All Rights Reserved.
 * Use is subject to license terms.
 */

package io.flowset.uikit.component.bpmnviewer.event;

import com.vaadin.flow.component.ComponentEvent;
import com.vaadin.flow.component.DomEvent;
import io.flowset.uikit.component.bpmnviewer.BpmnViewer;

/**
 * Event that is fired if the empty area of the diagram is clicked on the {@link BpmnViewer}: the canvas itself or
 * a pool.
 * <b>Note: </b> fired only if the {@link BpmnViewer} is in the interactive mode.
 *
 * @see io.flowset.uikit.component.bpmnviewer.ViewerMode
 */
@DomEvent(CanvasClickEvent.EVENT_NAME)
public class CanvasClickEvent extends ComponentEvent<BpmnViewer> {
    public static final String EVENT_NAME = "bpmn-canvas-clicked";

    /**
     * Creates a new event using the given source and indicator whether the
     * event originated from the client side or the server side.
     *
     * @param source     the source component
     * @param fromClient <code>true</code> if the event originated from the client
     *                   side, <code>false</code> otherwise
     */
    public CanvasClickEvent(BpmnViewer source, boolean fromClient) {
        super(source, fromClient);
    }
}
