// React components rendered inside dockview slots (panel content, empty watermark, tab-row
// corner actions).
import { useDi, useSettings } from '@mosetta/react';
import { DockComponent, DockScope, useDockChildren } from '@mosetta/ui/dock';
import { DI_CONTAINER_TOKEN } from '@mosetta/di';
import type { IDockviewHeaderActionsProps, IDockviewPanelProps, IWatermarkPanelProps } from 'dockview-react';
import { ReactElement, ReactNode, useState } from 'react';
import type { IDockSettings } from './dockCommon';
import { DockArrangementCodec } from './dockCodec';
import type { IPanelParams } from './dockGeometry';
import { PanelTabHandle, TabRowHandle } from './dockHandles';
import { DefaultDockLayout } from './dockLayoutController';

/** Resolves what fills a panel: a synthesized component reference or an authored dock child subtree. */
function usePanelContent(panelId: string, params: IPanelParams): ReactNode {
  const entries = useDockChildren();
  const { panels } = useSettings<IDockSettings>();
  if (params.reference) {
    return <DockComponent panelId={panelId}
                          reference={params.reference}
                          settings={params.settings} />;
  }
  const childId = params.child ?? panels.find((panel) => panel.id === panelId)?.child;
  return entries.find((entry) => DockArrangementCodec.localIdOf(entry.id) === childId)?.child ?? null;
}

/** Renders one dock panel's content wrapped in its own DI scope carrying its DockTab handle. */
export function PanelContent({ params, api }: IDockviewPanelProps<IPanelParams>): ReactElement {
  const content = usePanelContent(api.id, params);
  const di = useDi(DI_CONTAINER_TOKEN);
  const [handle] = useState(() => {
    const manager = DefaultDockLayout.fromContainer(di);
    return manager ? new PanelTabHandle(api, manager) : null;
  });
  return (
    <DockScope tab={handle}>
      <div className="dock-panel-body">{content}</div>
    </DockScope>
  );
}

/** Watermark displayed by dockview when the last tab closes so the empty child stays clickable. */
export function EmptyWatermark(_props: IWatermarkPanelProps): ReactElement {
  const entries = useDockChildren();
  const { emptyChild } = useSettings<IDockSettings>();
  const content = entries.find(
    (entry) => DockArrangementCodec.localIdOf(entry.id) === emptyChild,
  )?.child ?? null;
  return (
    <div className="dock-empty"
         data-test-id="dock-empty">
      {content}
    </div>
  );
}

/** Right-corner tab-row actions control, carrying a scoped DockTabRow for its own group. */
export function TabRowActions({ group }: IDockviewHeaderActionsProps): ReactElement {
  const entries = useDockChildren();
  const { tabActionsChild } = useSettings<IDockSettings>();
  const di = useDi(DI_CONTAINER_TOKEN);
  const [handle] = useState(() => {
    const manager = DefaultDockLayout.fromContainer(di);
    return manager ? new TabRowHandle(manager, group.id) : null;
  });
  const content = entries.find(
    (entry) => DockArrangementCodec.localIdOf(entry.id) === tabActionsChild,
  )?.child ?? null;
  return (
    <DockScope row={handle}>
      <div className="dock-tab-actions">{content}</div>
    </DockScope>
  );
}
