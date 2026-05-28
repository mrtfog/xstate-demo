import { useCallback, useMemo } from 'react';
import { useGuaranteeStore } from '../../../stores';
import { getGuaranteeActor, getValidTransitions } from '../../../machines';
import type { GuaranteeEvent } from '../../../types/guarantee.types';

export function useGuaranteeActions() {
  const currentState = useGuaranteeStore((state) => state.currentState);
  const isLoading = useGuaranteeStore((state) => state.isLoading);
  const sendTransition = useGuaranteeStore((state) => state.sendTransition);

  const actor = useMemo(() => getGuaranteeActor(), []);

  const transitions = useMemo(() => getValidTransitions(currentState), [currentState]);

  const sendAction = useCallback(
    async (event: GuaranteeEvent) => {
      if (!actor.getSnapshot().can(event)) {
        console.warn(`[xState] Invalid transition: ${event.type} from ${currentState}`);
        return;
      }

      // 1. Dispatch Zustand action (simulates API call)
      await sendTransition(event);

      // 2. Send to xState machine (local state transition)
      actor.send(event);
    },
    [actor, currentState, sendTransition]
  );


  const can = useCallback(
    (event: GuaranteeEvent) => {
      return actor.getSnapshot().can(event);
    },
    [actor]
  );

  return {
    currentState,
    isLoading,
    transitions,
    sendAction,
    can,
    actor,
  };
}
