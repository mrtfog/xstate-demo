import { createActor, type ActorRefFrom } from 'xstate';
import { store } from '../../core/config/store.config';
import { guaranteeMachine } from './guarantee.machine';
import { stateChanged } from '../../stores/guarantee.slice';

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

    store.dispatch(
      stateChanged({
        state: stateValue,
        context,
      })
    );

    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSnapshot));
    } catch {
      // ignore quota errors
    }

    console.log('[xState] Transition:', {
      from: previousSnapshot.value,
      to: nextSnapshot.value,
      event: nextSnapshot.event,
      context: nextSnapshot.context,
    });

    previousSnapshot = nextSnapshot;
  });

  actorInstance.start();

  // Sync initial state to Redux
  const initial = actorInstance.getSnapshot();
  store.dispatch(
    stateChanged({
      state: String(initial.value),
      context: initial.context,
    })
  );

  return actorInstance;
}

export function resetGuaranteeActor(): void {
  if (actorInstance) {
    actorInstance.stop();
    actorInstance = null;
  }
  sessionStorage.removeItem(SESSION_KEY);
}
