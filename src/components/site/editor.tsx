import { useRouterState } from "@tanstack/react-router";
import {
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";

const KEY = "sfx-section-edits";

export type SectionRecord = {
  hidden?: boolean;
  scale?: number;
  html?: string;
};

type Store = Record<string, SectionRecord>;

type EditorValue = {
  editing: boolean;
  setEditing: (value: boolean) => void;
  store: Store;
  patch: (id: string, partial: Partial<SectionRecord> | null) => void;
  resetPage: (prefix: string) => void;
};

const EditorContext = createContext<EditorValue | null>(null);

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Store;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function clean(html: string) {
  return html.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");
}

export function EditorProvider({ children }: { children: ReactNode }) {
  const [editing, setEditing] = useState(false);
  const [store, setStore] = useState<Store>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setStore(load());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(store));
  }, [store, ready]);

  const patch = useCallback((id: string, partial: Partial<SectionRecord> | null) => {
    setStore((prev) => {
      if (partial === null) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: { ...prev[id], ...partial } };
    });
  }, []);

  const resetPage = useCallback((prefix: string) => {
    setStore((prev) => {
      const next: Store = {};
      for (const [id, value] of Object.entries(prev)) {
        if (!id.startsWith(prefix)) next[id] = value;
      }
      return next;
    });
  }, []);

  return (
    <EditorContext.Provider value={{ editing, setEditing, store, patch, resetPage }}>
      {children}
    </EditorContext.Provider>
  );
}

export function useEditor() {
  const value = useContext(EditorContext);
  if (!value) throw new Error("Editor is missing");
  return value;
}

const Body = memo(
  function Body({
    editing,
    html,
    onCommit,
    children,
  }: {
    editing: boolean;
    html?: string;
    onCommit: (html: string) => void;
    children: ReactNode;
  }) {
    const [node, setNode] = useState<HTMLDivElement | null>(null);

    useLayoutEffect(() => {
      if (!node || !html) return;
      if (node.innerHTML !== html) node.innerHTML = html;
    }, [node, html]);

    return (
      <div
        ref={setNode}
        contentEditable={editing}
        suppressContentEditableWarning
        onBlur={() => {
          if (!editing || !node) return;
          onCommit(clean(node.innerHTML));
        }}
      >
        {html ? null : children}
      </div>
    );
  },
  (prev, next) => prev.editing === next.editing && prev.html === next.html,
);

export function EditableSection({
  id,
  label,
  text = false,
  children,
}: {
  id: string;
  label: string;
  text?: boolean;
  children: ReactNode;
}) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const key = `${path}::${id}`;
  const { editing, store, patch } = useEditor();
  const record = store[key] ?? {};
  const scale = record.scale ?? 1;

  function keepClicksInEditMode(event: MouseEvent) {
    if (!editing) return;
    const target = event.target as HTMLElement;
    if (target.closest("[data-editor-chrome]")) return;
    if (target.closest("a")) event.preventDefault();
  }

  if (record.hidden && !editing) return null;

  if (record.hidden) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-3 md:px-6">
        <button
          type="button"
          data-editor-chrome
          className="rounded-full border border-line bg-card px-4 py-2 text-sm"
          onClick={() => patch(key, { hidden: false })}
        >
          Restore {label}
        </button>
      </div>
    );
  }

  return (
    <div
      className={editing ? "relative ring-1 ring-gold/50 ring-inset" : undefined}
      style={{ zoom: scale } as CSSProperties}
      onClickCapture={keepClicksInEditMode}
    >
      {editing ? (
        <div
          data-editor-chrome
          contentEditable={false}
          className="sticky top-16 z-30 flex flex-wrap items-center gap-3 bg-teal-deep px-4 py-2 text-card"
        >
          <span className="text-xs font-semibold uppercase text-gold-soft">{label}</span>
          <label className="flex items-center gap-2 text-xs">
            Size
            <input
              type="range"
              min={0.8}
              max={1.4}
              step={0.05}
              value={scale}
              aria-label={`Size of ${label}`}
              onChange={(event) => patch(key, { scale: Number(event.target.value) })}
            />
          </label>
          <button
            type="button"
            className="rounded-full bg-card px-3 py-1 text-xs font-medium text-ink"
            onClick={() => patch(key, { hidden: true })}
          >
            Delete
          </button>
        </div>
      ) : null}
      {text ? (
        <Body
          editing={editing}
          html={record.html}
          onCommit={(html) => patch(key, { html })}
        >
          {children}
        </Body>
      ) : (
        children
      )}
    </div>
  );
}

export function slugId(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
  return slug || "section";
}
