import { useCallback, useMemo } from 'react';
import { useAppSelector, useAppDispatch } from '../../../core/hooks/useAppDispatch';
import { getGuaranteeActor, getValidTransitions } from '../../../machines';
import { sendTransitionThunk } from '../../../stores/guarantee.slice';
import type { GuaranteeEvent } from '../../../types/guarantee.types';

export function useGuaranteeActions() {
  const dispatch = useAppDispatch();
  const currentState = useAppSelector((state) => state.guarantee.currentState);
  const isLoading = useAppSelector((state) => state.guarantee.isLoading);

  const actor = useMemo(() => getGuaranteeActor(), []);

  const transitions = useMemo(() => getValidTransitions(currentState), [currentState]);

  const sendAction = useCallback(
    async (event: GuaranteeEvent) => {
      if (!actor.getSnapshot().can(event)) {
        console.warn(`[xState] Invalid transition: ${event.type} from ${currentState}`);
        return;
      }

      // 1. Dispatch async thunk (simulates API call)
      await dispatch(sendTransitionThunk(event)).unwrap();

      // 2. Send to xState machine (local state transition)
      actor.send(event);
    },
    [actor, currentState, dispatch]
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
