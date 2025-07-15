"use client";

import { TreeView, TreeDataItem } from "@/components/tree-view"
import {
  ResizablePanel,
  ResizableHandle,
  ResizablePanelGroup
} from "@/components/ui/resizable"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

const treeData: TreeDataItem[] = [
  {
    id: '1',
    name: 'Item 1',
    children: [
      {
        id: '2',
        name: 'Item 1.1',
        children: [
          {
            id: '3',
            name: 'Item 1.1.1',
          },
          {
            id: '4',
            name: 'Item 1.1.2',
          },
        ],
      },
      {
        id: '5',
        name: 'Item 1.2 (disabled)',
        disabled: true
      },
    ],
  },
  {
    id: '6',
    name: 'Item 2 (draggable)',
    draggable: true
  },
];

export default function FlashcardPage() {
  return (
    <ResizablePanelGroup
      autoSaveId="treeview-resizable-panel-group"
      direction="horizontal"
      className="flex flex-1 flex-row gap-4 p-4 pt-0"
    >
      <ResizablePanel minSize={15} maxSize={50} defaultSize={25} className="bg-[var(--sidebar)]/50 w-64 shrink-0 rounded-xl">
        <ContextMenu>
          <ContextMenuTrigger>
            <TreeView data={treeData} className="flex-1" />
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>Add</ContextMenuItem>
            <ContextMenuItem>Edit</ContextMenuItem>
            <ContextMenuItem>Remove</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </ResizablePanel>
      <ResizableHandle className="bg-[var(--border)] w-px shrink-0" />
      <ResizablePanel className="flex flex-1 flex-col gap-4">
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="bg-muted/50 aspect-video rounded-xl" />
            <div className="bg-muted/50 aspect-video rounded-xl" />
            <div className="bg-muted/50 aspect-video rounded-xl" />
          </div>
          <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-xl md:min-h-min">
            Flashcards
          </div>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}