import React, { useEffect, useState } from 'react';

export const NORA_DID_TARGET_ID = 'nora-did-agent-container';
export const NORA_DID_SCRIPT_ID = 'nora-did-agent-script';
export const NORA_DID_SCRIPT_SRC = 'https://agent.d-id.com/v2/index.js';
export const NORA_DID_CLIENT_KEY = 'ck_bJb6Gtzknmd7OKX8Rr3UZ';
export const NORA_DID_AGENT_ID = 'v2_agt_w5-sOvj2';

type DidAgentInitResult = {
  destroy?: () => void;
};

type DidAgentModule = {
  init?: (options: Record<string, unknown>) => DidAgentInitResult | void;
};

declare global {
  interface Window {
    DID_AGENTS_API?: {
      functions?: Record<string, unknown>;
      events?: {
        on?: (event: string, callback: (payload: unknown) => void) => (() => void) | void;
        off?: (event: string, callback: (payload: unknown) => void) => void;
      };
    };
  }
}

let didModulePromise: Promise<DidAgentModule> | null = null;
let activeDestroy: (() => void) | null = null;
let mountGeneration = 0;

function prefersLightMode(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true;
  }
  return !window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function stopMediaIn(root: ParentNode | null) {
  if (!root) return;
  root.querySelectorAll('video, audio').forEach((node) => {
    const media = node as HTMLMediaElement;
    media.pause();
    const stream = media.srcObject;
    if (stream && typeof (stream as MediaStream).getTracks === 'function') {
      (stream as MediaStream).getTracks().forEach((track) => track.stop());
    }
    media.srcObject = null;
  });
}

function removeDidAgentDom() {
  stopMediaIn(document.getElementById(NORA_DID_TARGET_ID));
  document.querySelectorAll('.didagent_target').forEach((node) => {
    stopMediaIn(node);
    node.remove();
  });
  document.getElementById(NORA_DID_TARGET_ID)?.replaceChildren();
}

function removeDidAgentScript() {
  document.getElementById(NORA_DID_SCRIPT_ID)?.remove();
  document.querySelectorAll('script[data-name="did-agent"]').forEach((node) => node.remove());
}

function destroyActiveAgent() {
  try {
    activeDestroy?.();
  } catch {
    // D-ID cleanup should never block SPA navigation.
  }
  activeDestroy = null;
  removeDidAgentDom();
}

function waitForTarget(timeoutMs = 4000): Promise<HTMLElement> {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const tick = () => {
      const target = document.getElementById(NORA_DID_TARGET_ID);
      if (target) {
        resolve(target);
        return;
      }
      if (Date.now() - started >= timeoutMs) {
        reject(new Error('Nora D-ID container was not found'));
        return;
      }
      window.requestAnimationFrame(tick);
    };
    tick();
  });
}

function injectDidAgentScript(lightMode: boolean): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.getElementById(NORA_DID_SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.id = NORA_DID_SCRIPT_ID;
    script.type = 'module';
    script.src = NORA_DID_SCRIPT_SRC;
    script.setAttribute('data-mode', 'full');
    script.setAttribute('data-client-key', NORA_DID_CLIENT_KEY);
    script.setAttribute('data-agent-id', NORA_DID_AGENT_ID);
    script.setAttribute('data-name', 'did-agent');
    script.setAttribute('data-monitor', 'true');
    script.setAttribute('data-light-mode', lightMode ? 'true' : 'false');
    script.setAttribute('data-target-id', NORA_DID_TARGET_ID);
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load the D-ID agent script'));
    document.body.appendChild(script);
  });
}

function loadDidAgentModule(): Promise<DidAgentModule> {
  if (!didModulePromise) {
    didModulePromise = import(/* @vite-ignore */ NORA_DID_SCRIPT_SRC) as Promise<DidAgentModule>;
  }
  return didModulePromise;
}

function widgetHasVisibleUi(): boolean {
  const roots = [
    document.getElementById(NORA_DID_TARGET_ID),
    ...Array.from(document.querySelectorAll('.didagent_target')),
  ];
  return roots.some((root) => {
    if (!root) return false;
    const scope = root.shadowRoot ?? root;
    return Boolean(scope.querySelector('video, canvas, button, iframe, input, textarea'));
  });
}

async function waitForWidgetUi(generation: number, timeoutMs = 12000): Promise<void> {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (generation !== mountGeneration) return;
    if (widgetHasVisibleUi()) return;
    await new Promise((resolve) => window.setTimeout(resolve, 250));
  }
  throw new Error('D-ID agent UI did not render');
}

async function mountDidAgent(lightMode: boolean, generation: number): Promise<void> {
  await waitForTarget();
  if (generation !== mountGeneration) return;

  destroyActiveAgent();

  const alreadyEvaluated = Boolean(didModulePromise);
  if (!alreadyEvaluated) {
    // Insert the official script first so D-ID auto-init can read the data attributes.
    await injectDidAgentScript(lightMode);
    await loadDidAgentModule();
  } else {
    // ES modules evaluate once. Remount through the exported init() after SPA navigation.
    removeDidAgentScript();
    const mod = await loadDidAgentModule();
    if (generation !== mountGeneration) return;

    if (typeof mod.init !== 'function') {
      await injectDidAgentScript(lightMode);
    } else {
      const result = mod.init({
        mode: 'full',
        targetElement: NORA_DID_TARGET_ID,
        auth: { type: 'key', clientKey: NORA_DID_CLIENT_KEY },
        agentId: NORA_DID_AGENT_ID,
        monitor: true,
        lightMode,
      });
      if (result && typeof result.destroy === 'function') {
        activeDestroy = result.destroy;
      }
    }
  }

  await waitForWidgetUi(generation);
}

interface NoraDidAgentEmbedProps {
  language: 'sq' | 'en';
}

export const NoraDidAgentEmbed: React.FC<NoraDidAgentEmbedProps> = ({ language }) => {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [lightMode, setLightMode] = useState(prefersLightMode);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setLightMode(!media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const generation = ++mountGeneration;
    setStatus('loading');

    mountDidAgent(lightMode, generation)
      .then(() => {
        if (generation === mountGeneration) setStatus('ready');
      })
      .catch(() => {
        if (generation === mountGeneration) setStatus('error');
      });

    return () => {
      if (generation === mountGeneration) {
        mountGeneration += 1;
      }
      destroyActiveAgent();
      removeDidAgentScript();
    };
  }, [lightMode]);

  const loadingLabel = language === 'en' ? 'Loading Nora Live…' : 'Duke ngarkuar Norën Live…';
  const errorLabel = language === 'en'
    ? 'Nora Live could not be loaded on this domain. Open https://media.novaric.al/nora or try again shortly.'
    : 'Nora Live nuk u ngarkua në këtë domain. Hapni https://media.novaric.al/nora ose provoni sërish pas pak.';

  return (
    <div className="relative w-full">
      <div
        id={NORA_DID_TARGET_ID}
        className="w-full h-[560px] sm:h-[680px] rounded-xl overflow-hidden bg-slate-950 shadow-inner"
        aria-label={language === 'en' ? 'Talk to Nora Live' : 'Fol drejtpërdrejt me Norën'}
      />
      {status !== 'ready' && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-slate-950/80 px-4 text-center text-sm font-medium text-slate-100">
          {status === 'error' ? errorLabel : loadingLabel}
        </div>
      )}
    </div>
  );
};
