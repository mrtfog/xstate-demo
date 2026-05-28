import { createActor, type ActorRefFrom } from 'xstate';
import { guaranteeMachine } from './guarantee.machine';
import { useGuaranteeStore } from '../../stores';

const SESSION_KEY = 'finaer:guarantee';

let actorInstance: ActorRefFrom<typeof guaranteeMachine> | null = null;

export function getGuaranteeActor(): ActorRefFrom<typeof guaranteeMachine> {
  if (actorInstance) return actorInstance;

  const saved = sessionStorage.getItem(SESSION_KEY);
  const restored = saved ? JSON.parse(saved) : undefined;

  actorInstance = createActor(guaranteeMachine, restored ? { snapshot: restored } : undefined);

  let previousSnapshot = actorInstance.getSnapshot();

  actorInstance.subscribe((nextSnapshot) => {
    const stateValue = String(nextSnapshot.value);
    const context = nextSnapshot.context;

    useGuaranteeStore.getState().stateChanged({
      state: stateValue,
      context,
    });

    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSnapshot));
    } catch {
      // ignore quota errors
    }

    console.log('[xState] Transition:', {
      from: previousSnapshot.value,
      to: nextSnapshot.value,
      context: nextSnapshot.context,
    });

    previousSnapshot = nextSnapshot;
  });

  actorInstance.start();

  // Sync initial state to Zustand
  const initial = actorInstance.getSnapshot();
  useGuaranteeStore.getState().stateChanged({
    state: String(initial.value),
    context: initial.context,
  });

  return actorInstance;
}

export function resetGuaranteeActor(): void {
  if (actorInstance) {
    actorInstance.stop();
    actorInstance = null;
  }
  sessionStorage.removeItem(SESSION_KEY);
}

